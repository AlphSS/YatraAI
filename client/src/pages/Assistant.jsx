import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, Loader } from 'lucide-react';
import { chatWithAssistant } from '../services/aiService';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const suggestedPrompts = [
  'What should I pack for a 3-day beach trip?',
  'Best vegetarian restaurants in Goa?',
  'Is it safe to travel solo in Ladakh?',
  'Suggest hidden spots near Jaipur',
  'How can I travel on a tight budget in India?',
];

const Assistant = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hello ${user?.name?.split(' ')[0] || 'Traveler'}! I am your 24/7 Yatra AI Travel Companion. Ask me anything regarding itineraries, packing advice, hidden gems, or local safety guidelines.`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const text = (textToSend || input).trim();
    if (!text || loading) return;

    setInput('');
    const newMessages = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await chatWithAssistant({ message: text, messages: newMessages });
      setMessages([...newMessages, { role: 'assistant', content: res.data.response }]);
    } catch (err) {
      toast.error('AI response failed. Please retry.');
      setMessages([...newMessages, { role: 'assistant', content: 'Unable to process your question at this moment. Please check your network or try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-primary-600 to-secondary-500 rounded-2xl flex items-center justify-center text-white shadow-md">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-black text-gray-900 leading-tight">Yatra AI Assistant</h1>
            <p className="text-xs text-gray-500">Powered by Google Gemini 1.5 Travel Model</p>
          </div>
        </div>
      </div>

      {/* Suggested prompts */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {suggestedPrompts.map((p, i) => (
          <button
            key={i}
            onClick={() => handleSend(p)}
            className="text-xs bg-white border border-gray-200 hover:border-primary-300 text-gray-700 px-3 py-1.5 rounded-full whitespace-nowrap shadow-sm transition-colors"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Messages Container */}
      <div className="flex-1 card p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-3xl p-4 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
              m.role === 'user'
                ? 'bg-primary-600 text-white rounded-tr-none'
                : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
            }`}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-3xl p-3 flex items-center gap-2 text-xs text-gray-500 shadow-sm">
              <Loader className="w-4 h-4 text-primary-600 animate-spin" />
              <span>Gemini AI is analyzing travel data...</span>
            </div>
          </div>
        )}
        <div ref={chatBottomRef} />
      </div>

      {/* Input Box */}
      <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
        <input
          type="text"
          placeholder="Ask anything about destinations, flights, stays, food..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="input-field text-sm py-3"
        />
        <button type="submit" disabled={!input.trim() || loading} className="btn-primary px-6 font-bold flex items-center gap-2">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default Assistant;
