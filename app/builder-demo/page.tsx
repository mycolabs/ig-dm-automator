'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

type DemoFlow = {
  trigger: string;
  reply: string;
};

export default function BuilderDemoPage() {
  const [trigger, setTrigger] = useState<string>('');
  const [reply, setReply] = useState<string>('');
  const [savedFlow, setSavedFlow] = useState<DemoFlow | null>(null);
  const [message, setMessage] = useState<string>('');

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('demo-flow');
      if (stored) {
        try {
          const parsed: DemoFlow = JSON.parse(stored);
          if (parsed.trigger && parsed.reply) {
            setTrigger(parsed.trigger);
            setReply(parsed.reply);
            setSavedFlow(parsed);
          }
        } catch (error) {
          // Invalid JSON, ignore
        }
      }
    }
  }, []);

  const handleSave = () => {
    if (!trigger.trim() || !reply.trim()) {
      setMessage('Please fill in both fields');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    const flow: DemoFlow = { trigger: trigger.trim(), reply: reply.trim() };
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('demo-flow', JSON.stringify(flow));
      setSavedFlow(flow);
      setMessage('Demo flow saved locally ✅');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleReset = () => {
    setTrigger('');
    setReply('');
    setSavedFlow(null);
    
    if (typeof window !== 'undefined') {
      localStorage.removeItem('demo-flow');
      setMessage('Demo flow reset.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleUpgrade = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            DM Flow Builder Demo
          </h1>
          <p className="text-lg text-gray-600">
            Test how your automated Instagram DM flows will look before you buy.
          </p>
        </div>

        {/* Flow Form */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Create Your Demo Flow</h2>
          
          <div className="space-y-6">
            {/* Trigger Input */}
            <div>
              <label htmlFor="trigger" className="block text-sm font-medium text-gray-700 mb-2">
                Trigger Phrase
              </label>
              <input
                id="trigger"
                type="text"
                value={trigger}
                onChange={(e) => setTrigger(e.target.value)}
                placeholder="e.g., user comments or DMs 'START'"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
              <p className="mt-1 text-xs text-gray-500">
                The word or phrase that will trigger your automated reply
              </p>
            </div>

            {/* Reply Textarea */}
            <div>
              <label htmlFor="reply" className="block text-sm font-medium text-gray-700 mb-2">
                Auto-Reply Message
              </label>
              <textarea
                id="reply"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="e.g., Hey! Thanks for reaching out. I'd love to help you..."
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
              />
              <p className="mt-1 text-xs text-gray-500">
                The message that will be sent automatically when the trigger is detected
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button
              onClick={handleSave}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg shadow-sm hover:shadow-md hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
            >
              Save Demo Flow
            </button>
            <button
              onClick={handleReset}
              className="flex-1 px-6 py-3 bg-white text-gray-700 font-semibold rounded-lg border-2 border-gray-300 shadow-sm hover:bg-gray-50 hover:shadow-md transition-all duration-200"
            >
              Reset Demo Flow
            </button>
          </div>

          {/* Success/Error Message */}
          {message && (
            <div className={`mt-4 p-3 rounded-lg text-sm ${
              message.includes('✅') || message.includes('reset')
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              {message}
            </div>
          )}
        </div>

        {/* Preview Area */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Flow Preview</h2>
          
          {savedFlow || (trigger.trim() && reply.trim()) ? (
            <div className="space-y-4">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
                <p className="text-sm font-medium text-blue-900 mb-1">When user sends:</p>
                <p className="text-lg font-semibold text-blue-700">
                  "{savedFlow?.trigger || trigger}"
                </p>
              </div>
              
              <div className="flex items-center justify-center">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
              
              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-lg">
                <p className="text-sm font-medium text-green-900 mb-1">Bot replies with:</p>
                <p className="text-base text-green-700 whitespace-pre-wrap">
                  {savedFlow?.reply || reply}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p>No demo flow saved yet.</p>
              <p className="text-sm mt-1">Fill in the form above and click "Save Demo Flow" to see your preview.</p>
            </div>
          )}
        </div>

        {/* Upgrade Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl border border-blue-600 shadow-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Want Unlimited Flows, Templates, and Plug-and-Play Scripts?</h2>
          <p className="text-blue-100 mb-6">
            Upgrade to the full DM Automation Starter Kit and get access to 50 professional templates, 
            advanced flow builder, and complete automation tools.
          </p>
          <button
            onClick={handleUpgrade}
            className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Upgrade to Full Starter Kit – ₹499
          </button>
        </div>

        {/* Back to Home Link */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

