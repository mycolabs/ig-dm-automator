'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function BuilderPage() {
  const [trigger, setTrigger] = useState('');
  const [condition, setCondition] = useState('');
  const [action, setAction] = useState('');
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!trigger || !condition || !action) {
      setToast('Please fill in all fields');
      setTimeout(() => setToast(null), 3000);
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-flow', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ trigger, condition, action }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate template');
      }

      const data = await response.json();
      setGeneratedMessage(data.template);
    } catch (error) {
      console.error('Error generating flow:', error);
      setToast('Failed to generate template. Please try again.');
      setTimeout(() => setToast(null), 3000);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    if (!generatedMessage) return;

    try {
      await navigator.clipboard.writeText(generatedMessage);
      setToast('Copied to clipboard!');
      setTimeout(() => setToast(null), 3000);
    } catch (error) {
      console.error('Failed to copy:', error);
      setToast('Failed to copy. Please try again.');
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleSave = async () => {
    if (!generatedMessage) {
      setToast('Please generate a message first');
      setTimeout(() => setToast(null), 3000);
      return;
    }

    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('flows_mvp')
        .insert({
          trigger,
          condition,
          action,
          message: generatedMessage,
        });

      if (error) throw error;

      setToast('Saved to dashboard!');
      setTimeout(() => setToast(null), 3000);
      
      // Reset form
      setTrigger('');
      setCondition('');
      setAction('');
      setGeneratedMessage(null);
    } catch (error) {
      console.error('Error saving flow:', error);
      setToast('Failed to save. Please try again.');
      setTimeout(() => setToast(null), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Flow Template Generator</h1>
          <p className="text-gray-600">Create automated DM scripts for your Instagram automation</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
          {/* Trigger Field */}
          <div>
            <label htmlFor="trigger" className="block text-sm font-medium text-gray-700 mb-2">
              Trigger
            </label>
            <textarea
              id="trigger"
              value={trigger}
              onChange={(e) => setTrigger(e.target.value)}
              placeholder="e.g., Someone comments 'interested' on your post"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
              rows={3}
            />
          </div>

          {/* Condition Field */}
          <div>
            <label htmlFor="condition" className="block text-sm font-medium text-gray-700 mb-2">
              Condition
            </label>
            <textarea
              id="condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              placeholder="e.g., They have more than 1000 followers"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
              rows={3}
            />
          </div>

          {/* Action Field */}
          <div>
            <label htmlFor="action" className="block text-sm font-medium text-gray-700 mb-2">
              Action
            </label>
            <textarea
              id="action"
              value={action}
              onChange={(e) => setAction(e.target.value)}
              placeholder="e.g., Send them a DM with product details"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
              rows={3}
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg shadow-sm hover:shadow-md hover:from-blue-700 hover:to-blue-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? 'Generating...' : 'Generate Template'}
          </button>

          {/* Generated Message */}
          {generatedMessage && (
            <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">Generated Template</h3>
                <div className="flex gap-2">
                  <button
                    onClick={handleCopy}
                    className="px-4 py-2 bg-white text-gray-700 font-medium rounded-lg border border-gray-300 shadow-sm hover:bg-gray-50 transition-all duration-200"
                  >
                    Copy
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg shadow-sm hover:bg-green-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                  {generatedMessage}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 right-4 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  );
}

