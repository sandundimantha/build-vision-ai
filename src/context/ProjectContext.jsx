import React, { createContext, useState, useContext, useEffect } from 'react';
import { processUserCommand } from '../utils/geminiApi';

const ProjectContext = createContext();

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

  const [modelState, setModelState] = useState({
    wallColor: '#cbd5e1',
    roofVisible: true,
    topView: false,
    arMode: false,
  });

  const [budgetLimit, setBudgetLimit] = useState(100000); // $100,000 budget limit
  
  const [udaAlert, setUdaAlert] = useState({
    message: 'Seismic coefficient threshold exceeded in zone 4. Structural integrity requires increasing reinforcement steel ratio.'
  });

  // --- Sync totalCost whenever materials change ---
  useEffect(() => {
    const calculated = materials.reduce((acc, curr) => acc + curr.price, 0);
    setTotalCost(calculated);
  }, [materials]);

  // --- Actions ---
  const addMaterial = (newMaterial) => {
    setMaterials((prev) => [...prev, { ...newMaterial, id: Date.now() }]);
  };

  const removeMaterial = (id) => {
    setMaterials((prev) => prev.filter((m) => m.id !== id));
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
        udaAlert,
        setChatHistory,
        setMaterials,
        setTotalCost,
        setModelState,
        setBudgetLimit,
        addMaterial,
        removeMaterial,
        addChatMessage,
        setUdaAlert,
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
