import React, { useState } from 'react';
import Header from '../components/Header';
import CostSidebar from '../components/CostSidebar';
import ModelViewerPlaceholder from '../components/ModelViewerPlaceholder';
import AIChatbot from '../components/AIChatbot';

export default function MainWorkspace() {
  // --- Dynamic Mock Data (Variables & State) ---
  const [materials, setMaterials] = useState([
    { id: 1, name: 'Structural Steel Column (W10x33)', price: 12450.00, quantity: 12, unit: 'pcs' },
    { id: 2, name: 'Reinforced Concrete (Grade C30/37)', price: 8900.50, quantity: 75, unit: 'm³' },
    { id: 3, name: 'Double-Glazed Curtain Wall', price: 18600.00, quantity: 120, unit: 'm²' },
    { id: 4, name: 'Timber Ceiling Panels', price: 4200.00, quantity: 45, unit: 'm²' },
    { id: 5, name: 'Insulation Foam Boards', price: 1950.25, quantity: 80, unit: 'pcs' },
  ]);

  const [udaAlert, setUdaAlert] = useState({
    message: 'Seismic coefficient threshold exceeded in zone 4. Structural integrity requires increasing reinforcement steel ratio.'
  });

  const [floatingControls] = useState([
    {
      id: 'topView',
      label: 'Top View',
      icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>'
    },
    {
      id: 'hideRoof',
      label: 'Hide Roof',
      icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>'
    },
    {
      id: 'arMode',
      label: 'AR Mode',
      icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0a8 8 0 11-16 0 8 8 0 0116 0z"/></svg>'
    }
  ]);

  const [activeControls, setActiveControls] = useState({
    topView: false,
    hideRoof: false,
    arMode: false,
  });

  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: 'Hello! I am your AI Build Architect assistant. I can help analyze costs, design structural alterations, or simulate site options. What are we planning today?', timestamp: '07:00 PM' },
    { id: 2, sender: 'user', text: "Let's check the current layout's live cost.", timestamp: '07:01 PM' },
    { id: 3, sender: 'ai', text: 'Updated! Live cost estimation is active. Current projection is $46,100.75. Note that seismic reinforcement regulations are flagged.', timestamp: '07:02 PM' }
  ]);

  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [toast, setToast] = useState(null);

  // --- Handlers & Actions ---
  const handleControlToggle = (controlId) => {
    setActiveControls((prev) => ({
      ...prev,
      [controlId]: !prev[controlId],
    }));
  };

  const handleSendMessage = (text) => {
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);

    // Simple auto response simulator
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        sender: 'ai',
        text: `Processing: "${text}". I am recalculating parameters. Let me know if you want to alter materials or update layout constraints.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const handleMicClick = () => {
    setIsRecording((prev) => !prev);
    if (!isRecording) {
      showToast('Listening for voice commands...', 'info');
    } else {
      showToast('Voice processing completed', 'success');
      // Simulate input voice text
      setInputText('Optimize steel components for seismic activity');
    }
  };

  const handleSavePlan = () => {
    showToast('Plan saved successfully!', 'success');
  };

  const handleUndo = () => {
    showToast('Undo action triggered', 'info');
  };

  const handleRedo = () => {
    showToast('Redo action triggered', 'info');
  };

  // Helper to show modern toasts
  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Total cost calculation dynamically
  const totalCost = materials.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans select-none overflow-hidden relative">
      {/* Header */}
      <Header
        onSavePlan={handleSavePlan}
        onUndo={handleUndo}
        onRedo={handleRedo}
      />

      {/* Main Workspace Grid Container */}
      <main className="flex flex-1 overflow-hidden">
        {/* Cost Sidebar (Left - w-1/4) */}
        <CostSidebar
          materials={materials}
          totalCost={totalCost}
          udaAlert={udaAlert}
        />

        {/* 3D Model Viewer Placeholder (Center) */}
        <ModelViewerPlaceholder
          controls={floatingControls}
          activeControls={activeControls}
          onControlToggle={handleControlToggle}
        />

        {/* AI Chatbot Sidebar (Right - w-80) */}
        <AIChatbot
          messages={messages}
          inputText={inputText}
          setInputText={setInputText}
          onSendMessage={handleSendMessage}
          onMicClick={handleMicClick}
          isRecording={isRecording}
        />
      </main>

      {/* Modern Feedback Toast Notification */}
      {toast && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div
            className={`px-5 py-3 rounded-xl shadow-xl border flex items-center space-x-2 text-xs font-semibold ${
              toast.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : toast.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-blue-50 border-blue-200 text-blue-800'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                toast.type === 'success'
                  ? 'bg-emerald-500'
                  : toast.type === 'error'
                  ? 'bg-red-500'
                  : 'bg-blue-500'
              }`}
            />
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
