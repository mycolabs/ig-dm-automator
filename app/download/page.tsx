'use client';

import Link from 'next/link';
import { templates } from '@/data/templates';

export default function DownloadPage() {
  const categories = Array.from(new Set(templates.map(t => t.category)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">DM Automation Starter Kit</h1>
          <p className="text-gray-600">Download your resources and explore all templates</p>
        </div>

        {/* Download Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Download Resources</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Complete Starter Kit PDF</h3>
                  <p className="text-sm text-gray-600">Includes all templates, guides, and best practices</p>
                </div>
              </div>
              <a
                href="#"
                className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  alert('PDF download link will be available after purchase');
                }}
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>

        {/* Templates by Category */}
        <div className="space-y-8">
          {categories.map((category) => {
            const categoryTemplates = templates.filter(t => t.category === category);
            return (
              <div key={category} className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{category} Templates</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {categoryTemplates.map((template) => (
                    <div
                      key={template.id}
                      className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
                          #{template.id}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 whitespace-pre-wrap">{template.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Notion-Style Content Section */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Start Guide</h2>
          <div className="prose max-w-none">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Getting Started</h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>Purchase the Starter Kit to get access to all resources</li>
                  <li>Download the PDF guide for detailed instructions</li>
                  <li>Use the Flow Builder to create your first automation template</li>
                  <li>Copy and customize templates from the library</li>
                  <li>Save your flows to your dashboard for easy access</li>
                </ol>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Best Practices</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Always personalize templates with the recipient's name</li>
                  <li>Keep messages concise and value-focused</li>
                  <li>Test your flows before deploying them</li>
                  <li>Monitor engagement rates and adjust accordingly</li>
                  <li>Respect Instagram's rate limits and guidelines</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Template Variables</h3>
                <p className="text-gray-700 mb-2">
                  Use these variables in your templates for personalization:
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li><code className="bg-gray-100 px-1 py-0.5 rounded">{"{{name}}"}</code> - Recipient's name</li>
                  <li><code className="bg-gray-100 px-1 py-0.5 rounded">{"{{topic}}"}</code> - Conversation topic</li>
                  <li><code className="bg-gray-100 px-1 py-0.5 rounded">{"{{product}}"}</code> - Product/service name</li>
                  <li><code className="bg-gray-100 px-1 py-0.5 rounded">{"{{resource}}"}</code> - Resource link</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Builder */}
        <div className="mt-8 text-center">
          <Link
            href="/builder-demo"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go to Flow Builder Demo
          </Link>
        </div>
      </div>
    </div>
  );
}

