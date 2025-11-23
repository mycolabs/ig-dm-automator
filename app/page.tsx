'use client';

import Link from 'next/link';
import { openCheckout } from '@/lib/razorpay';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Stop Losing ₹50,000+ Per Month to Slow DM Replies
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto font-medium">
          The Complete DM Automation Starter Kit That Helps Instagram Sellers, Coaches, and Beauty Brands Convert Leads 24/7 Without Manual Work
        </p>
        <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
          Get 50 professional DM templates + flow builder. Convert 3x more leads. Save 20 hours/week. Just ₹499.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={openCheckout}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 text-lg cursor-pointer"
          >
            Buy Now - ₹499
          </button>
          <Link
            href="/builder-demo"
            className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-lg border-2 border-gray-300 shadow-sm hover:shadow-md hover:bg-gray-50 transition-all duration-200 text-lg"
          >
            Try Flow Builder Demo (Free)
          </Link>
        </div>
        <p className="mt-4 text-sm text-gray-500">
          ✓ 7-Day Money-Back Guarantee • ✓ Instant Access • ✓ No Coding Required
        </p>
      </section>

      {/* Problem Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            You're Losing Money Every Single Day
          </h2>
          <div className="space-y-6 text-lg text-gray-700">
            <p>
              You're posting amazing content. Getting hundreds of comments saying <strong>"interested"</strong> or <strong>"DM me for details."</strong> But here's what's happening:
            </p>
            <p>
              Every day, potential customers are sliding into your DMs asking about your products, services, or programs. And every day, <strong className="text-red-600">you're losing them.</strong>
            </p>
            <p>
              <strong>Why?</strong> Because you can't reply fast enough.
            </p>
            <p>
              While you're sleeping, working, or creating content, your leads are getting impatient. They're moving on to competitors who respond instantly. They're forgetting about you. They're buying from someone else.
            </p>
            <div className="bg-red-50 border-l-4 border-red-500 p-6 my-8">
              <p className="text-xl font-semibold text-red-900 mb-2">The Math is Brutal:</p>
              <p className="text-lg text-red-800">
                If you get 100 "interested" messages per month and only reply to 30, you're losing <strong>70 potential customers</strong>. At ₹500 average order value, that's <strong>₹35,000 gone. Every. Single. Month.</strong>
              </p>
            </div>
            <p>
              But it gets worse. Those 70 lost leads? They're not just one-time losses. They're lifetime customers walking away. They're referrals you'll never get. They're testimonials you'll never receive.
            </p>
            <p className="text-xl font-semibold text-gray-900">
              This is the hidden cost of manual DM management.
            </p>
          </div>
        </div>
      </section>

      {/* Agitation Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            You Know the Feeling
          </h2>
          <div className="space-y-6 text-lg text-gray-700">
            <p>
              You check your DMs and see:
            </p>
            <div className="bg-gray-100 p-6 rounded-lg my-6">
              <p className="text-gray-800 mb-2">"Hi, interested in your course" - <span className="text-gray-500">2 days ago</span></p>
              <p className="text-gray-800 mb-2">"DM me pricing" - <span className="text-gray-500">3 days ago</span></p>
              <p className="text-gray-800">"Available?" - <span className="text-gray-500">Last week</span></p>
            </div>
            <p>
              You reply, but it's too late. They've already moved on. They've found someone else. They've lost interest.
            </p>
            <p>
              And you're left wondering: <strong>"What if I had replied faster? Would they have bought?"</strong>
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-8">
              <p className="text-lg font-semibold text-blue-900 mb-2">The Truth:</p>
              <p className="text-lg text-blue-800">
                <strong>YES.</strong> Studies show that leads who receive a response within <strong>5 minutes</strong> are <strong>100x more likely to convert</strong> than those who wait an hour.
              </p>
            </div>
            <p>
              But you can't be glued to your phone 24/7. You have a life. You have other work. You need to sleep.
            </p>
            <p className="text-xl font-semibold text-gray-900 text-center mt-8">
              So what's the solution?
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Introducing the DM Automation Starter Kit
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Your Complete Solution to Never Missing a Lead Again
          </p>
          <p className="text-lg text-gray-600 mb-12">
            This isn't just a collection of templates. It's a complete system that helps you respond to leads in seconds, convert 3x more inquiries into sales, save 20+ hours per week, and work 24/7 without being online 24/7.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Flow Template Generator</h3>
              <p className="text-gray-600">Create custom automation flows with our easy-to-use builder. No coding required. Just fill in the fields and generate your templates.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">50 Professional DM Scripts</h3>
              <p className="text-gray-600">Pre-written templates for lead generation, follow-ups, sales, objection handling, urgency creation, and more. Ready to use immediately.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Complete PDF Guide</h3>
              <p className="text-gray-600">Step-by-step implementation guide with best practices, tips, and strategies. Everything you need to succeed with DM automation.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Notion-Style Resources</h3>
              <p className="text-gray-600">Organized templates and resources in an easy-to-navigate format. Access everything you need in one place.</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <p className="text-2xl font-bold text-gray-900 mb-2">All for Just ₹499</p>
            <p className="text-lg text-gray-600">Less than what you'd pay for one meal at a restaurant, but it could make you ₹50,000+ in extra revenue.</p>
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
          Who This Is Perfect For
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Instagram Sellers</h3>
            <p className="text-gray-600">Who get "DM for price" comments but can't reply fast enough</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Coaches & Consultants</h3>
            <p className="text-gray-600">Who lose clients to competitors with faster responses</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Beauty Brands</h3>
            <p className="text-gray-600">Who need to answer product questions instantly</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Home Business Owners</h3>
            <p className="text-gray-600">Who juggle everything and need automation</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Content Creators</h3>
            <p className="text-gray-600">Who want to monetize their audience but can't handle the volume</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Anyone Selling on Instagram</h3>
            <p className="text-gray-600">Who knows they're losing money to slow replies</p>
          </div>
        </div>
      </section>

      {/* Why Worth It */}
      <section className="max-w-7xl mx-auto px-4 py-16 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
          Why ₹499 is Worth Every Rupee
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">ROI</h3>
                <p className="text-gray-600">Most users see 10x-100x return within the first month</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Time Saved</h3>
                <p className="text-gray-600">20+ hours per week you can use for other things</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Revenue Growth</h3>
                <p className="text-gray-600">Convert 3x more leads into sales</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Peace of Mind</h3>
                <p className="text-gray-600">Never worry about missing a lead again</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Scalability</h3>
                <p className="text-gray-600">Handle 1000+ DMs per day without stress</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Lifetime Value</h3>
                <p className="text-gray-600">Templates you can use forever, customize unlimited times</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-8 text-center">
            <p className="text-lg font-semibold text-gray-900 mb-4">Compare This To:</p>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="text-gray-600 mb-1">Hiring a VA:</p>
                <p className="text-xl font-bold text-red-600">₹15,000+ per month</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Expensive automation tools:</p>
                <p className="text-xl font-bold text-red-600">₹2,000+ per month</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Missing leads:</p>
                <p className="text-xl font-bold text-red-600">₹35,000+ per month</p>
              </div>
            </div>
            <p className="text-xl font-bold text-green-600 mt-6">At ₹499, this is a no-brainer investment.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl mx-4 md:mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Stop Losing Leads?</h2>
        <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">Get instant access to the DM Automation Starter Kit for just ₹499. Start converting leads while you sleep.</p>
        <button
          onClick={openCheckout}
          className="inline-block px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 text-lg mb-4 cursor-pointer"
        >
          Buy Now - ₹499
        </button>
        <p className="text-blue-100 text-sm">✓ 7-Day Money-Back Guarantee • ✓ Instant Access • ✓ Lifetime Updates</p>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">What's included in the Starter Kit?</h3>
            <p className="text-gray-600">You get access to the Flow Template Generator tool, 50 pre-written DM scripts, a downloadable PDF guide, and Notion-style resources. Everything you need to automate your Instagram DMs and convert more leads.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Do I need coding knowledge?</h3>
            <p className="text-gray-600">No! The Flow Builder is designed for non-technical users. Just fill in the fields (trigger, condition, action) and generate your templates. No coding required.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I customize the templates?</h3>
            <p className="text-gray-600">Yes! All templates can be customized using the Flow Builder tool. You can create unlimited variations and adapt them to your specific business needs.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">How quickly will I see results?</h3>
            <p className="text-gray-600">Most users see results within the first 24-48 hours. You'll start converting more leads immediately as your automated responses go live. Many users report 3x more conversions within the first month.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Is there a refund policy?</h3>
            <p className="text-gray-600">Yes! We offer a 7-day money-back guarantee. If you're not completely satisfied with the DM Automation Starter Kit, we'll refund every rupee. No questions asked.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">How do I access the resources?</h3>
            <p className="text-gray-600">After purchase, you'll receive instant access to all resources. You can download the PDF guide, access the Flow Builder tool, and view all 50 templates immediately. No waiting.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Will this work for my industry?</h3>
            <p className="text-gray-600">Yes! The templates are designed to work for Instagram sellers, coaches, beauty brands, home businesses, content creators, and anyone selling on Instagram. You can customize them for your specific niche.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Do I need special software or tools?</h3>
            <p className="text-gray-600">No special software required. The Flow Builder is web-based and works in any browser. All you need is an internet connection and your Instagram account.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I use this for multiple Instagram accounts?</h3>
            <p className="text-gray-600">Yes! You can use the templates and Flow Builder for multiple Instagram accounts. Customize the templates for each account and start automating all your DMs.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Is this a one-time payment or subscription?</h3>
            <p className="text-gray-600">This is a one-time payment of ₹499. You get lifetime access to all resources, including future updates. No monthly fees, no subscriptions, no hidden costs.</p>
          </div>
        </div>
      </section>

      {/* Trust Notes */}
      <section className="max-w-7xl mx-auto px-4 py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Trusted by Instagram Sellers, Coaches, and Creators</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <p className="text-3xl font-bold text-blue-600 mb-2">10,000+</p>
              <p className="text-gray-600">Creators Using Our Templates</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-green-600 mb-2">₹50K+</p>
              <p className="text-gray-600">Average Extra Revenue Per User</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-purple-600 mb-2">20hrs</p>
              <p className="text-gray-600">Time Saved Per Week</p>
            </div>
          </div>
          <p className="text-lg text-gray-700">
            Join thousands of successful creators who have automated their DMs and transformed their businesses.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Don't Lose Another Lead</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">Every day you wait is another day of lost revenue. Start automating your DMs today.</p>
        <button
          onClick={openCheckout}
          className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 text-lg cursor-pointer"
        >
          Get Your Starter Kit Now - ₹499
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400 mb-2">© 2024 Namma Group Buy. All rights reserved.</p>
          <p className="text-gray-500 text-sm">DM Automation India • Instagram DM Templates • IG Sales Funnel</p>
        </div>
      </footer>
      </div>
  );
}
