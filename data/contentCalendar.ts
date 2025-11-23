export interface ContentPost {
  day: number;
  type: 'reel' | 'carousel' | 'single' | 'educational' | 'meme' | 'testimonial';
  topic: string;
  caption: string;
  cta: string;
  hashtags: string[];
}

export const contentCalendar: ContentPost[] = [
  {
    day: 1,
    type: 'reel',
    topic: 'DM Automation Introduction',
    caption: `Are you still replying to DMs manually? 😱

Every day, you're losing potential customers because you can't reply fast enough. While you're sleeping, your competitors are closing deals.

But what if I told you there's a way to automate your Instagram DMs and never miss a lead again?

The DM Automation Starter Kit has 50 ready-to-use templates that respond instantly. Get it now for just ₹499!`,
    cta: 'Link in bio to get your Starter Kit!',
    hashtags: ['#DMAutomation', '#InstagramMarketing', '#DM Templates', '#BusinessGrowth', '#SocialMediaMarketing']
  },
  {
    day: 2,
    type: 'carousel',
    topic: 'Before vs After Automation',
    caption: `Swipe to see the transformation 👉

Slide 1: Spending 3 hours daily on manual DMs
Slide 2: Missing leads at night and weekends
Slide 3: Losing customers to faster competitors
Slide 4: Automated responses in seconds
Slide 5: Leads handled 24/7
Slide 6: 10x more conversions

All thanks to the right templates and flow builder. Get your DM Automation Starter Kit for ₹499!`,
    cta: 'Swipe to see how → Link in bio',
    hashtags: ['#BeforeAfter', '#DMAutomation', '#BusinessTransformation', '#InstagramGrowth', '#SocialMediaTips']
  },
  {
    day: 3,
    type: 'educational',
    topic: 'Why Fast DM Replies Matter',
    caption: `📊 The Numbers Don't Lie:

Leads who receive a response within 5 minutes = 100x more likely to convert

Leads who wait 1 hour = 60% less likely to buy

Leads who wait 24 hours = 90% less likely to convert

Your competitors respond in seconds. You respond in hours.

Change that today with the DM Automation Starter Kit - ₹499

Link in bio!`,
    cta: 'Get your automation kit → Link in bio',
    hashtags: ['#MarketingStats', '#LeadConversion', '#DMAutomation', '#BusinessTips', '#InstagramMarketing']
  },
  {
    day: 4,
    type: 'meme',
    topic: 'Manual DM Struggles Meme',
    caption: `When you check your DMs and see:

"Hi, interested" - 3 days ago
"DM me pricing" - 2 days ago  
"Available?" - Yesterday

You: *sweating* 😅

Meanwhile, your competitors are closing deals with instant replies.

Stop the struggle. Get automated DM templates for ₹499!

Link in bio!`,
    cta: 'Get your Starter Kit →',
    hashtags: ['#Relatable', '#BusinessMeme', '#DMAutomation', '#InstagramStruggles', '#SmallBusiness']
  },
  {
    day: 5,
    type: 'testimonial',
    topic: 'Customer Success Story',
    caption: `⭐ REAL RESULT ⭐

"I went from 5 sales per week to 25 sales per week after using the DM Automation Starter Kit. Best ₹499 I ever spent!" 

- Priya, Instagram Seller

The templates actually work. Get yours today for ₹499!

Link in bio!`,
    cta: 'Get the same results → Link in bio',
    hashtags: ['#Testimonial', '#SuccessStory', '#DMAutomation', '#BusinessGrowth', '#InstagramSeller']
  },
  {
    day: 6,
    type: 'reel',
    topic: 'Time Saving',
    caption: `I saved 20 hours per week with DM automation ⏰

I used to spend 4 hours every day replying to DMs. Now? My automation handles 80% of inquiries, and I only step in for qualified leads.

That's 20 hours per week I can use to create content, serve customers, or just... breathe.

Want your time back? DM Automation Starter Kit - ₹499

Link in bio!`,
    cta: 'Get your time back →',
    hashtags: ['#TimeManagement', '#Productivity', '#DMAutomation', '#BusinessTips', '#WorkLifeBalance']
  },
  {
    day: 7,
    type: 'single',
    topic: 'ROI Calculator',
    caption: `💰 The Math:

100 "interested" messages per month
Only reply to 30 = Lose 70 leads
70 leads × ₹500 average = ₹35,000 LOST

Every. Single. Month.

The DM Automation Starter Kit costs ₹499.

ROI = 70x

Get yours today! Link in bio!`,
    cta: 'Calculate your ROI →',
    hashtags: ['#ROI', '#BusinessMath', '#DMAutomation', '#Investment', '#BusinessGrowth']
  },
  {
    day: 8,
    type: 'carousel',
    topic: "What's Inside the Kit",
    caption: `Swipe to see what's inside 👉

Slide 1: Flow Template Generator
Slide 2: 50 Professional DM Scripts
Slide 3: Complete PDF Guide
Slide 4: Notion-Style Resources
Slide 5: Step-by-Step Implementation
Slide 6: Lifetime Updates

All for just ₹499!

Link in bio!`,
    cta: "See what's inside →",
    hashtags: ['#WhatsInside', '#DMAutomation', '#StarterKit', '#InstagramTools', '#BusinessResources']
  },
  {
    day: 9,
    type: 'educational',
    topic: 'Lead Qualification Templates',
    caption: `🎯 Not all DMs are equal.

Some are just browsing. Others are ready to buy.

Automated qualification templates ask the right questions to identify hot leads, so you focus your time on closing sales, not chatting with tire-kickers.

Get these templates in the Starter Kit - ₹499

Link in bio!`,
    cta: 'Get qualification templates →',
    hashtags: ['#LeadQualification', '#SalesTips', '#DMAutomation', '#BusinessStrategy', '#InstagramMarketing']
  },
  {
    day: 10,
    type: 'meme',
    topic: '24/7 Availability',
    caption: `Your business at 2 AM:

You: 😴 Sleeping
Your automation: 💬 Converting leads
Your competitors: 😭 Missing opportunities

Make your business work 24/7. Get the Starter Kit for ₹499!

Link in bio!`,
    cta: 'Work 24/7 →',
    hashtags: ['#BusinessMeme', '#DMAutomation', '#24/7', '#InstagramBusiness', '#Automation']
  },
  {
    day: 11,
    type: 'reel',
    topic: 'Beauty Brands',
    caption: `Beauty brand owners, this is for you 💄

Your customers want instant answers about shades, ingredients, and availability. If you don't reply fast, they buy from someone else.

With automated DM templates, you can answer FAQs instantly and guide them to purchase.

Get beauty-specific DM templates in the Starter Kit - ₹499!

Link in bio!`,
    cta: 'Get beauty templates →',
    hashtags: ['#BeautyBrand', '#BeautyBusiness', '#DMAutomation', '#InstagramBeauty', '#BeautyMarketing']
  },
  {
    day: 12,
    type: 'testimonial',
    topic: 'Coaching Success',
    caption: `⭐ COACH TESTIMONIAL ⭐

"I was losing 3-4 potential clients per week because I couldn't reply fast enough. After getting the DM Automation Starter Kit, I now convert 80% of inquiries. Game changer!" 

- Rahul, Business Coach

Get the same results - ₹499

Link in bio!`,
    cta: 'Get coaching templates →',
    hashtags: ['#Coaching', '#Testimonial', '#DMAutomation', '#BusinessCoach', '#SuccessStory']
  },
  {
    day: 13,
    type: 'carousel',
    topic: 'Common DM Mistakes',
    caption: `Swipe to avoid these mistakes 👉

Slide 1: Replying with just "Hi"
Slide 2: Taking hours to respond
Slide 3: Not asking qualifying questions
Slide 4: Giving up after one message
Slide 5: Not creating urgency
Slide 6: The solution: Professional templates

Get templates that convert - ₹499

Link in bio!`,
    cta: 'Avoid these mistakes →',
    hashtags: ['#DM Mistakes', '#BusinessTips', '#DMAutomation', '#InstagramMarketing', '#SalesTips']
  },
  {
    day: 14,
    type: 'educational',
    topic: 'Follow-up Sequences',
    caption: `📧 The 3-Message Follow-Up That Converts 40%

Most people send one DM and give up. But what if you had a 3-message follow-up sequence that nurtures leads over 3 days?

That's what's inside the Starter Kit. Templates that follow up automatically and convert cold leads.

Get the follow-up templates - ₹499

Link in bio!`,
    cta: 'Get follow-up templates →',
    hashtags: ['#FollowUp', '#EmailMarketing', '#DMAutomation', '#SalesSequence', '#BusinessGrowth']
  },
  {
    day: 15,
    type: 'single',
    topic: 'Scalability',
    caption: `🚀 How I Handle 1000+ DMs Per Day

When I hit 10K followers, my DMs exploded. I couldn't keep up manually.

That's when I discovered DM automation. Now I handle 1000+ messages daily without breaking a sweat.

The templates do the heavy lifting.

Scale your business effortlessly. DM Automation Starter Kit - ₹499!

Link in bio!`,
    cta: 'Scale your business →',
    hashtags: ['#Scalability', '#BusinessGrowth', '#DMAutomation', '#InstagramGrowth', '#Automation']
  },
  {
    day: 16,
    type: 'meme',
    topic: 'Manual DM Hell',
    caption: `When someone says "DM me" and you have 247 unread messages:

You: 😰

Your automation: 😎

Stop the manual DM hell. Get automated templates for ₹499!

Link in bio!`,
    cta: 'End the struggle →',
    hashtags: ['#Relatable', '#BusinessMeme', '#DMAutomation', '#InstagramStruggles', '#SmallBusiness']
  },
  {
    day: 17,
    type: 'reel',
    topic: 'Urgency Creation',
    caption: `⚡ How to Create Urgency in DMs

The best DM templates don't just inform - they create urgency.

Limited stock alerts. Flash sale announcements. Early bird pricing.

These templates turn browsers into buyers by making them act NOW.

Get urgency-creating templates. DM Automation Starter Kit - ₹499!

Link in bio!`,
    cta: 'Get urgency templates →',
    hashtags: ['#Urgency', '#SalesTips', '#DMAutomation', '#MarketingStrategy', '#InstagramMarketing']
  },
  {
    day: 18,
    type: 'carousel',
    topic: 'Objection Handling',
    caption: `Swipe to handle objections like a pro 👉

Slide 1: "Too expensive" → Reframe as value
Slide 2: "I'll think about it" → Create urgency
Slide 3: "Not sure" → Address concerns
Slide 4: "Maybe later" → Offer incentive
Slide 5: "Comparing options" → Show uniqueness
Slide 6: Get all objection templates - ₹499

Link in bio!`,
    cta: 'Master objection handling →',
    hashtags: ['#ObjectionHandling', '#SalesTips', '#DMAutomation', '#SalesTraining', '#BusinessTips']
  },
  {
    day: 19,
    type: 'testimonial',
    topic: 'Home Business Owner',
    caption: `⭐ HOME BUSINESS TESTIMONIAL ⭐

"As a home business owner juggling everything, I was drowning in DMs. The Starter Kit gave me my life back. I can focus on creating products while automation handles leads. Worth every rupee!" 

- Sneha, Home Business Owner

Get your time back - ₹499

Link in bio!`,
    cta: 'Get your time back →',
    hashtags: ['#HomeBusiness', '#Testimonial', '#DMAutomation', '#SmallBusiness', '#WorkFromHome']
  },
  {
    day: 20,
    type: 'educational',
    topic: 'Professional DM Structure',
    caption: `📝 The Perfect DM Structure:

1. Acknowledge their interest
2. Provide value immediately
3. Ask a qualifying question
4. Create urgency
5. Clear CTA

Most people skip steps 2-4. That's why they don't convert.

Get 50 templates with perfect structure - ₹499

Link in bio!`,
    cta: 'Get perfect templates →',
    hashtags: ['#DM Structure', '#SalesTips', '#DMAutomation', '#BusinessStrategy', '#InstagramMarketing']
  },
  {
    day: 21,
    type: 'reel',
    topic: 'Getting Started',
    caption: `Start automating your DMs in 10 minutes 🚀

You don't need tech skills. You don't need to code.

Just copy the templates, customize them for your business, and set up automation.

The Starter Kit includes everything - 50 templates, flow builder, and step-by-step guide.

Get started today. DM Automation Starter Kit - ₹499

Link in bio!`,
    cta: 'Get started today →',
    hashtags: ['#GettingStarted', '#DMAutomation', '#BeginnerFriendly', '#InstagramTools', '#BusinessTips']
  },
  {
    day: 22,
    type: 'single',
    topic: 'Money-Back Guarantee',
    caption: `🛡️ 7-Day Money-Back Guarantee

Not satisfied? We'll refund every rupee. No questions asked.

But here's the thing - most people see results in the first 24 hours.

They convert more leads. They save time. They make more money.

Get your Starter Kit risk-free - ₹499

Link in bio!`,
    cta: 'Try risk-free →',
    hashtags: ['#MoneyBackGuarantee', '#RiskFree', '#DMAutomation', '#Trust', '#BusinessInvestment']
  },
  {
    day: 23,
    type: 'carousel',
    topic: 'Who This Is For',
    caption: `Swipe to see if this is for you 👉

Slide 1: Instagram Sellers
Slide 2: Coaches & Consultants
Slide 3: Beauty Brands
Slide 4: Home Business Owners
Slide 5: Content Creators
Slide 6: Anyone selling on IG

Get your Starter Kit - ₹499

Link in bio!`,
    cta: "See if it's for you →",
    hashtags: ['#WhoIsThisFor', '#DMAutomation', '#TargetAudience', '#BusinessTypes', '#InstagramBusiness']
  },
  {
    day: 24,
    type: 'meme',
    topic: 'Competitor Comparison',
    caption: `Your competitors:

✅ Respond in seconds
✅ Work 24/7
✅ Never miss a lead
✅ Convert 3x more

You:

❌ Reply in hours
❌ Sleep at night
❌ Miss opportunities
❌ Lose customers

Change that today. Starter Kit - ₹499

Link in bio!`,
    cta: 'Level the playing field →',
    hashtags: ['#Competition', '#BusinessMeme', '#DMAutomation', '#BusinessGrowth', '#InstagramMarketing']
  },
  {
    day: 25,
    type: 'testimonial',
    topic: 'Revenue Growth',
    caption: `⭐ REVENUE GROWTH TESTIMONIAL ⭐

"I spent ₹499 on the Starter Kit. Within one month, I converted 100 extra leads that I would have missed. At ₹500 per sale, that's ₹50,000 in revenue. Best investment ever!" 

- Vikram, Instagram Seller

Get the same ROI - ₹499

Link in bio!`,
    cta: 'Get the same ROI →',
    hashtags: ['#RevenueGrowth', '#ROI', '#Testimonial', '#DMAutomation', '#BusinessSuccess']
  },
  {
    day: 26,
    type: 'educational',
    topic: 'DM Best Practices',
    caption: `✨ DM Best Practices:

✅ Respond within 5 minutes
✅ Personalize with their name
✅ Provide value immediately
✅ Ask qualifying questions
✅ Create urgency
✅ Follow up automatically

Get 50 templates that follow all best practices - ₹499

Link in bio!`,
    cta: 'Get best practice templates →',
    hashtags: ['#BestPractices', '#DM Tips', '#DMAutomation', '#BusinessTips', '#InstagramMarketing']
  },
  {
    day: 27,
    type: 'reel',
    topic: 'No Coding Required',
    caption: `No coding skills? No problem! 💻

The Flow Builder is designed for non-technical users.

Just fill in:
- Trigger (what starts the automation)
- Condition (when to respond)
- Action (what to send)

And you're done. It's that simple.

Get your Starter Kit - ₹499

Link in bio!`,
    cta: 'No coding needed →',
    hashtags: ['#NoCoding', '#BeginnerFriendly', '#DMAutomation', '#EasyToUse', '#BusinessTools']
  },
  {
    day: 28,
    type: 'single',
    topic: 'Limited Time Offer',
    caption: `⏰ Limited Time: Get Started Today

The Starter Kit is normally ₹999, but for a limited time, it's just ₹499.

That's 50% off!

Why? Because we want to help as many creators as possible automate their DMs and grow their business.

Get yours before the price goes back up!

Link in bio!`,
    cta: 'Get 50% off →',
    hashtags: ['#LimitedTime', '#Sale', '#DMAutomation', '#SpecialOffer', '#BusinessDeal']
  },
  {
    day: 29,
    type: 'carousel',
    topic: 'Success Metrics',
    caption: `Swipe to see the results 👉

Slide 1: 3x more conversions
Slide 2: 20 hours saved per week
Slide 3: 24/7 availability
Slide 4: 10x scalability
Slide 5: ₹50K+ extra revenue
Slide 6: Get these results - ₹499

Link in bio!`,
    cta: 'Get these results →',
    hashtags: ['#SuccessMetrics', '#Results', '#DMAutomation', '#BusinessGrowth', '#ROI']
  },
  {
    day: 30,
    type: 'reel',
    topic: 'Final CTA',
    caption: `Ready to stop losing leads? 🚀

You've seen the results. You've read the testimonials. You know what's possible.

The question is: Are you ready to take action?

Get your DM Automation Starter Kit for ₹499 and start converting leads while you sleep.

Link in bio to get started NOW!`,
    cta: 'Get started NOW →',
    hashtags: ['#FinalCTA', '#TakeAction', '#DMAutomation', '#BusinessGrowth', '#GetStarted']
  }
];

