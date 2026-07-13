import React, { createContext, useState, useContext, useEffect } from 'react';
import { processUserCommand } from '../utils/geminiApi';
import { supabase } from '../utils/supabaseClient';

const ProjectContext = createContext();

const FALLBACK_PRICING = {
  'Structural Steel Column (W10x33)': 12450.00,
  'Reinforced Concrete (Grade C30/37)': 8900.50,
  'Double-Glazed Curtain Wall': 18600.00,
  'Timber Ceiling Panels': 4200.00,
  'Insulation Foam Boards': 1950.25,
  'Standard Shingle Roof': 15000.00,
  'Premium Clay Tile Roof': 35000.00,
  'Standard Bricks': 180000.00,
  'Premium Tiles': 250000.00
};

export function ProjectProvider({ children }) {
  // --- Global State Variables ---
  const [chatHistory, setChatHistory] = useState([
    { id: 1, sender: 'ai', text: 'Hello! I am your AI Build Architect assistant. I can help analyze costs, design structural alterations, or simulate site options. What are we planning today?', timestamp: '07:00 PM' },
    { id: 2, sender: 'user', text: "Let's check the current layout's live cost.", timestamp: '07:01 PM' },
    { id: 3, sender: 'ai', text: 'Updated! Live cost estimation is active. Current projection is $46,100.75. Note that seismic reinforcement regulations are flagged.', timestamp: '07:02 PM' }
  ]);

  const [materials, setMaterials] = useState([
    { id: 1, name: 'Structural Steel Column (W10x33)', price: 12450.00, quantity: 12, unit: 'pcs' },
    { id: 2, name: 'Reinforced Concrete (Grade C30/37)', price: 8900.50, quantity: 75, unit: 'm³' },
    { id: 3, name: 'Double-Glazed Curtain Wall', price: 18600.00, quantity: 120, unit: 'm²' },
    { id: 4, name: 'Timber Ceiling Panels', price: 4200.00, quantity: 45, unit: 'm²' },
    { id: 5, name: 'Insulation Foam Boards', price: 1950.25, quantity: 80, unit: 'pcs' },
  ]);

  const [totalCost, setTotalCost] = useState(0);
  const [pricingDict, setPricingDict] = useState(FALLBACK_PRICING);

  const [modelState, setModelState] = useState({
    wallColor: '#cbd5e1',
    roofVisible: true,
    roofType: 'standard', // 'standard' or 'premium'
    topView: false,
    arMode: false,
  });

  const [budgetLimit, setBudgetLimit] = useState(100000); // $100,000 budget limit
  const [warnings, setWarnings] = useState([]);

  // Fetch dynamic pricing from Supabase table 'material_prices'
  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const { data, error } = await supabase
          .from('material_prices')
          .select('name, price');
        
        if (!error && data && data.length > 0) {
          const dict = { ...FALLBACK_PRICING };
          data.forEach((item) => {
            dict[item.name] = Number(item.price);
          });
          setPricingDict(dict);
        }
      } catch (err) {
        console.warn("Failed fetching from Supabase database table material_prices, falling back to static config.", err);
      }
    };
    fetchPricing();
  }, []);

  // --- Actions ---
  const calculateTotalCost = () => {
    const total = materials.reduce((acc, curr) => {
      const unitPrice = pricingDict[curr.name] !== undefined ? pricingDict[curr.name] : (curr.price || 0);
      return acc + unitPrice;
    }, 0);
    setTotalCost(total);
  };

  const validateCompliance = (state) => {
    const alerts = [];
    
    // Warning rules for UDA Compliance checks
    if (state.wallColor === '#EF4444' || state.wallColor === 'red') {
      alerts.push({
        id: 'uda-wall-color',
        message: 'Compliance Warning: High-intensity red wall coatings violate local neighborhood aesthetic guidelines in zone 4.',
      });
    }

    if (state.roofType === 'premium') {
      alerts.push({
        id: 'uda-roof-weight',
        message: 'Structural Alert: Premium clay tiles exceed standard truss load limits. Secondary roof reinforcement required.',
      });
    }

    if (state.topView) {
      alerts.push({
        id: 'uda-camera-mode',
        message: 'Inspection Mode: Orthographic top view active. Perimeter setbacks cannot be fully validated in 2D projection.',
      });
    }

    setWarnings(alerts);
  };

  // Run compliance validations whenever modelState changes
  useEffect(() => {
    validateCompliance(modelState);
  }, [modelState]);

  // Handle roofType changes and update materials list dynamically
  useEffect(() => {
    setMaterials((prev) => {
      const filtered = prev.filter(
        (m) => m.name !== 'Standard Shingle Roof' && m.name !== 'Premium Clay Tile Roof'
      );

      const roofName = modelState.roofType === 'premium' ? 'Premium Clay Tile Roof' : 'Standard Shingle Roof';
      return [
        ...filtered,
        {
          id: 99,
          name: roofName,
          price: pricingDict[roofName] || FALLBACK_PRICING[roofName],
          quantity: 1,
          unit: 'lot',
        },
      ];
    });
  }, [modelState.roofType, pricingDict]);

  // Recalculate total cost whenever materials, modelState or pricingDict change
  useEffect(() => {
    calculateTotalCost();
  }, [materials, modelState, pricingDict]);

  const addMaterial = (newMaterial) => {
    setMaterials((prev) => [...prev, { ...newMaterial, id: Date.now() }]);
  };

  const removeMaterial = (id) => {
    setMaterials((prev) => prev.filter((m) => m.id !== id));
  };

  const savePlanToSupabase = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    const userId = session?.user?.id || 'mock-user-id';

    const { error } = await supabase
      .from('saved_plans')
      .insert({
        user_id: userId,
        model_state: modelState,
        total_cost: totalCost,
        chat_history: chatHistory,
      });

    if (error) {
      console.error("Error inserting plan into Supabase database saved_plans table", error);
      throw error;
    }
  };

  const addChatMessage = (text, sender = 'user') => {
    const newMsg = {
      id: Date.now(),
      sender,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatHistory((prev) => {
      const updated = [...prev, newMsg];
      
      if (sender === 'user') {
        processUserCommand(text).then((res) => {
          const aiMsg = {
            id: Date.now() + 1,
            sender: 'ai',
            text: res.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };
          setChatHistory((current) => [...current, aiMsg]);

          // Handle color mutation triggers on wall from Gemini model response
          if (res.mutation && res.mutation.target === 'wall' && res.mutation.color) {
            setModelState((prevModel) => ({
              ...prevModel,
              wallColor: res.mutation.color,
            }));
          }
        }).catch((err) => {
          console.error("API error response simulation fallback", err);
        });
      }

      return updated;
    });
  };

  return (
    <ProjectContext.Provider
      value={{
        chatHistory,
        materials,
        totalCost,
        modelState,
        budgetLimit,
        warnings,
        setChatHistory,
        setMaterials,
        setTotalCost,
        setModelState,
        setBudgetLimit,
        addMaterial,
        removeMaterial,
        addChatMessage,
        savePlanToSupabase,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
}
