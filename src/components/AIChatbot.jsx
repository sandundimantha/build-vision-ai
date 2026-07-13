import React, { useRef, useEffect, useState } from 'react';
import { useProject } from '../context/ProjectContext';
import { processUserCommand } from '../utils/geminiApi';

export default function AIChatbot({
  inputText,
  setInputText,
  onMicClick,
  isRecording,
}) {
  const { chatHistory, setChatHistory, setModelState } = useProject();
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isLoading]);

  const handleMicToggle = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser. Please use Google Chrome.");
      return;
    }

    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    } else {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        onMicClick(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
      };

      recognition.onerror = (event) => {
        console.error("Speech Recognition Error:", event.error);
        onMicClick(false);
      };

      recognition.onend = () => {
        onMicClick(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const textToSend = inputText.trim();
    if (!textToSend) return;

    // Create user message object
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Update chat history locally first
    setChatHistory((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await processUserCommand(textToSend);
      
      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      // Add AI reply to chatHistory
      setChatHistory((prev) => [...prev, aiMsg]);

      // Apply mutation to modelState
      if (response.mutation) {
        if (response.mutation.target === 'wall' && response.mutation.color) {
          setModelState((prevModel) => ({
            ...prevModel,
            wallColor: response.mutation.color,
          }));
        } else if (response.mutation.target === 'roof' && response.mutation.type) {
          setModelState((prevModel) => ({
            ...prevModel,
            roofType: response.mutation.type,
          }));
        }
      }

    } catch (err) {
      console.error("Failed to generate AI response in Chatbot", err);
    } finally {
      setIsLoading(false);
    }
  };




  return (
    <aside className="w-80 min-w-[320px] bg-white border-l border-gray-200 flex flex-col justify-between h-[calc(100vh-73px)] shadow-sm">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-200 bg-white flex items-center justify-between z-10">
        <div className="flex items-center space-x-2.5">
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-gray-800">AI Architect Assistant</h2>
            <div className="flex items-center space-x-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages / Scrollable middle area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
        {chatHistory.map((msg) => {
          const isAI = msg.sender === 'ai';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isAI ? 'items-start' : 'items-end'}`}
            >
              {/* Message Bubble */}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed shadow-sm ${
                  isAI
                    ? 'bg-gray-100 text-gray-800 border border-gray-200 rounded-tl-none'
                    : 'bg-[#1E3A8A] text-white rounded-tr-none'
                }`}
              >
                {msg.text}
              </div>
              {/* Timestamp */}
              <span className="text-[9px] text-gray-400 mt-1 px-1 font-mono">
                {msg.timestamp}
              </span>
            </div>
          );
        })}
        {isLoading && (



          <div className="flex flex-col items-start">
            <div className="bg-gray-100 text-gray-400 rounded-2xl rounded-tl-none px-4 py-2.5 text-xs shadow-sm flex items-center space-x-1">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>


      {/* Input Form Area with focus rings */}
      <div className="p-4 bg-white border-t border-gray-200">
        <form onSubmit={handleSubmit} className="flex items-center space-x-2">
          {/* Text Input */}
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask AI Architect..."
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/35 focus:border-[#1E3A8A] focus:bg-white transition-all duration-200"
          />

          {/* Voice Command Mic Button - Circular, glowing Coral Red */}
          <button
            type="button"
            onClick={handleMicToggle}
            className={`w-9 h-9 rounded-full cursor-pointer transition-all duration-200 shadow-lg shadow-red-500/10 flex items-center justify-center shrink-0 ${
              isRecording
                ? 'bg-red-700 text-white animate-pulse ring-4 ring-red-200'
                : 'bg-[#EF4444] hover:bg-red-600 text-white hover:shadow-red-500/25 active:scale-90'
            }`}
            title={isRecording ? 'Listening...' : 'Voice Command'}
          >
            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isRecording ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H10a1 1 0 01-1-1v-4z" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              )}
            </svg>
          </button>

          {/* Send Button */}
          <button
            type="submit"
            className="p-2.5 bg-[#1E3A8A] hover:bg-[#172E6B] text-white rounded-xl cursor-pointer transition-all duration-200 shadow-md shrink-0 active:scale-95"
          >
            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </form>
      </div>
    </aside>
  );
}
