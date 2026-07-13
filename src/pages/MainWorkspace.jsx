import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import Header from '../components/Header';
import CostSidebar from '../components/CostSidebar';
import ModelViewerPlaceholder from '../components/ModelViewerPlaceholder';
import AIChatbot from '../components/AIChatbot';
import { useProject } from '../context/ProjectContext';

export default function MainWorkspace() {
  // --- Global State consumed from ProjectContext ---
  const {
    chatHistory,
    addChatMessage,
    setModelState,
    savePlanToSupabase,
    totalCost,
    materials,
    warnings,
  } = useProject();

  // --- Local states for viewport controls & UI feedbacks ---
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

  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [toast, setToast] = useState(null);

  // --- Handlers & Actions ---
  const handleControlToggle = (controlId) => {
    setActiveControls((prev) => ({
      ...prev,
      [controlId]: !prev[controlId],
    }));

    if (controlId === 'hideRoof') {
      setModelState((prev) => ({
        ...prev,
        roofVisible: !prev.roofVisible,
      }));
    }

    if (controlId === 'topView') {
      setModelState((prev) => ({
        ...prev,
        topView: !prev.topView,
      }));
    }

    if (controlId === 'arMode') {
      setModelState((prev) => ({
        ...prev,
        arMode: !prev.arMode,
      }));
    }
  };

  const handleMicClick = () => {
    setIsRecording((prev) => !prev);
    if (!isRecording) {
      showToast('Listening for voice commands...', 'info');
    } else {
      showToast('Voice processing completed', 'success');
      setInputText('Optimize steel components for seismic activity');
    }
  };

  const handleSavePlan = async () => {
    try {
      await savePlanToSupabase();
      showToast('Plan saved successfully to database!', 'success');
    } catch (err) {
      showToast('Failed to save plan: database connection issue.', 'error');
    }
  };

  const handleExportBOQ = () => {
    try {
      showToast('Generating BOQ PDF...', 'info');
      const doc = new jsPDF();

      // Header Banner
      doc.setFillColor(30, 58, 138); // Deep Blue (#1E3A8A)
      doc.rect(0, 0, 210, 40, 'F');

      // Title Text
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.text('BILL OF QUANTITIES (BOQ)', 15, 25);
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('AI Build Architect - Generated Estimate Report', 15, 33);

      // Section: Summary
      doc.setTextColor(33, 41, 54);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text('Project Cost Summary', 15, 55);

      doc.setDrawColor(226, 232, 240);
      doc.line(15, 58, 195, 58);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.text(`Total Estimated Budget: $${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 15, 66);
      doc.text(`Date of Generation: ${new Date().toLocaleDateString()}`, 15, 72);

      // Section: Materials Table Header
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text('Material Breakdown & Costs', 15, 88);
      doc.line(15, 91, 195, 91);

      // Table Draw
      let startY = 100;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text('Material Name', 15, startY);
      doc.text('Quantity', 120, startY);
      doc.text('Price (USD)', 160, startY);
      doc.line(15, startY + 2, 195, startY + 2);

      startY += 8;
      doc.setFont('helvetica', 'normal');
      materials.forEach((item) => {
        if (startY > 270) {
          doc.addPage();
          startY = 20;
        }
        doc.text(item.name, 15, startY);
        doc.text(`${item.quantity} ${item.unit}`, 120, startY);
        doc.text(`$${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 160, startY);
        startY += 8;
      });

      // Section: Warnings / Compliance (if any)
      if (warnings && warnings.length > 0) {
        if (startY > 230) {
          doc.addPage();
          startY = 20;
        }
        startY += 10;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(14);
        doc.setTextColor(185, 28, 28); // Coral Red / Dark Red
        doc.text('UDA Compliance & Structural Alerts', 15, startY);
        doc.setDrawColor(254, 202, 202);
        doc.line(15, startY + 3, 195, startY + 3);

        startY += 10;
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        warnings.forEach((warn) => {
          doc.text(`* ${warn.message}`, 15, startY, { maxWidth: 180 });
          startY += 12;
        });
      }

      // Save document
      doc.save(`BOQ_Report_${Date.now()}.pdf`);
      showToast('PDF downloaded successfully!', 'success');
    } catch (e) {
      console.error(e);
      showToast('Failed to export BOQ report.', 'error');
    }
  };

  const handleUndo = () => {
    showToast('Undo action triggered', 'info');
  };

  const handleRedo = () => {
    showToast('Redo action triggered', 'info');
  };

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden relative">

      {/* Header */}
      <Header
        onSavePlan={handleSavePlan}
        onExportBOQ={handleExportBOQ}
        onUndo={handleUndo}
        onRedo={handleRedo}
      />

      {/* Main Workspace Grid Container */}
      <main className="flex flex-1 overflow-hidden">
        {/* Cost Sidebar (Left - w-1/4) */}
        <CostSidebar />

        {/* 3D Model Viewer Placeholder (Center) */}
        <ModelViewerPlaceholder
          controls={floatingControls}
          activeControls={activeControls}
          onControlToggle={handleControlToggle}
        />

        {/* AI Chatbot Sidebar (Right - w-80) */}
        <AIChatbot
          inputText={inputText}
          setInputText={setInputText}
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
