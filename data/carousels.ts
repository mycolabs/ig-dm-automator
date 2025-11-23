export interface CarouselSlide {
  slideNumber: number;
  title: string;
  content: string;
}

export interface Carousel {
  id: number;
  topic: string;
  slides: CarouselSlide[];
  cta: string;
}

export const carousels: Carousel[] = [
  {
    id: 1,
    topic: 'The Hidden Cost of Slow DM Replies',
    slides: [
      {
        slideNumber: 1,
        title: 'The Hook',
        content: 'Are you losing ₹50,000+ per month and don\'t even know it?'
      },
      {
        slideNumber: 2,
        title: 'The Pain',
        content: 'Every unanswered DM is money walking away. 100 "interested" messages per month. Only reply to 30. Lose 70 leads. ₹35,000 gone. Every month.'
      },
      {
        slideNumber: 3,
        title: 'Why It Happens',
        content: 'You can\'t be online 24/7. You sleep. You work. You create content. Meanwhile, leads get impatient and move on to competitors who respond instantly.'
      },
      {
        slideNumber: 4,
        title: 'The Solution',
        content: 'DM Automation Starter Kit: 50 professional templates + flow builder that respond instantly, 24/7, without you being online.'
      },
      {
        slideNumber: 5,
        title: 'Before vs After',
        content: 'BEFORE: Manual replies, missed leads, ₹35K lost/month\n\nAFTER: Automated responses, 3x conversions, ₹50K+ extra revenue/month'
      },
      {
        slideNumber: 6,
        title: 'CTA',
        content: 'Stop the leak. Get your Starter Kit for ₹499. Link in bio!'
      }
    ],
    cta: 'Get your Starter Kit - ₹499'
  },
  {
    id: 2,
    topic: 'From 2% to 25% Conversion Rate',
    slides: [
      {
        slideNumber: 1,
        title: 'The Hook',
        content: 'I went from converting 2% to 25% of my DMs. Here\'s how...'
      },
      {
        slideNumber: 2,
        title: 'The Pain',
        content: 'Before: 100 DMs = 2 sales. 98% of leads lost. Hours wasted on tire-kickers. Revenue stuck.'
      },
      {
        slideNumber: 3,
        title: 'Why It Happens',
        content: 'Manual replies are slow. No qualification process. No follow-up system. Leads fall through cracks.'
      },
      {
        slideNumber: 4,
        title: 'The Solution',
        content: 'Professional DM templates that qualify leads, create urgency, and follow up automatically. The DM Automation Starter Kit.'
      },
      {
        slideNumber: 5,
        title: 'Before vs After',
        content: 'BEFORE: 2% conversion, manual work, lost leads\n\nAFTER: 25% conversion, automated, never miss a lead'
      },
      {
        slideNumber: 6,
        title: 'CTA',
        content: 'Get the same templates I use. Starter Kit - ₹499. Link in bio!'
      }
    ],
    cta: 'Get conversion templates - ₹499'
  },
  {
    id: 3,
    topic: 'Save 20 Hours Per Week',
    slides: [
      {
        slideNumber: 1,
        title: 'The Hook',
        content: 'What would you do with 20 extra hours per week?'
      },
      {
        slideNumber: 2,
        title: 'The Pain',
        content: 'Spending 4 hours daily on manual DM replies. That\'s 28 hours per week. Time you could use for creating content, serving customers, or just... living.'
      },
      {
        slideNumber: 3,
        title: 'Why It Happens',
        content: 'Every DM needs a personal touch, right? Wrong. 80% of DMs are the same questions. Same answers. Same time waste.'
      },
      {
        slideNumber: 4,
        title: 'The Solution',
        content: 'DM Automation Starter Kit handles 80% of inquiries automatically. You only step in for qualified leads. Get 20 hours back per week.'
      },
      {
        slideNumber: 5,
        title: 'Before vs After',
        content: 'BEFORE: 28 hours/week on DMs, exhausted, no time for growth\n\nAFTER: 8 hours/week, focused on high-value work, business growing'
      },
      {
        slideNumber: 6,
        title: 'CTA',
        content: 'Get your time back. Starter Kit - ₹499. Link in bio!'
      }
    ],
    cta: 'Get your time back - ₹499'
  },
  {
    id: 4,
    topic: 'Work 24/7 Without Being Online',
    slides: [
      {
        slideNumber: 1,
        title: 'The Hook',
        content: 'Your business never sleeps. But you do. Here\'s how to fix that...'
      },
      {
        slideNumber: 2,
        title: 'The Pain',
        content: 'Leads come in at 2 AM. You\'re sleeping. They\'re gone by morning. Competitors respond instantly. You lose. Again.'
      },
      {
        slideNumber: 3,
        title: 'Why It Happens',
        content: 'You can\'t be online 24/7. You have a life. But your business needs to work around the clock to compete.'
      },
      {
        slideNumber: 4,
        title: 'The Solution',
        content: 'DM Automation Starter Kit responds instantly, 24/7, even while you sleep. Never miss a lead again.'
      },
      {
        slideNumber: 5,
        title: 'Before vs After',
        content: 'BEFORE: Miss leads at night, lose to competitors, revenue drops\n\nAFTER: 24/7 responses, capture every lead, revenue grows'
      },
      {
        slideNumber: 6,
        title: 'CTA',
        content: 'Make your business work 24/7. Starter Kit - ₹499. Link in bio!'
      }
    ],
    cta: 'Work 24/7 - ₹499'
  },
  {
    id: 5,
    topic: 'Instagram Sellers: Stop Losing Sales',
    slides: [
      {
        slideNumber: 1,
        title: 'The Hook',
        content: 'Instagram sellers: You\'re losing ₹35,000+ per month. Here\'s why...'
      },
      {
        slideNumber: 2,
        title: 'The Pain',
        content: 'You post products. Get "DM for price" comments. But by the time you send prices, they\'ve lost interest. They\'ve bought from someone else.'
      },
      {
        slideNumber: 3,
        title: 'Why It Happens',
        content: 'Manual price sending is slow. No urgency. No follow-up. Leads get cold and move on.'
      },
      {
        slideNumber: 4,
        title: 'The Solution',
        content: 'Automated DM templates send prices instantly, create urgency, and follow up automatically. The DM Automation Starter Kit.'
      },
      {
        slideNumber: 5,
        title: 'Before vs After',
        content: 'BEFORE: Slow replies, lost sales, frustrated customers\n\nAFTER: Instant prices, urgent CTAs, 3x more sales'
      },
      {
        slideNumber: 6,
        title: 'CTA',
        content: 'Stop losing sales. Get your Starter Kit - ₹499. Link in bio!'
      }
    ],
    cta: 'Get seller templates - ₹499'
  },
  {
    id: 6,
    topic: 'Coaches: Convert More Clients',
    slides: [
      {
        slideNumber: 1,
        title: 'The Hook',
        content: 'Coaches: Stop losing clients to competitors with faster replies...'
      },
      {
        slideNumber: 2,
        title: 'The Pain',
        content: 'Potential clients ask about your program. You reply hours later. They\'ve already signed up with another coach who responded instantly.'
      },
      {
        slideNumber: 3,
        title: 'Why It Happens',
        content: 'You\'re busy coaching. You can\'t reply instantly. But clients expect instant responses in 2025.'
      },
      {
        slideNumber: 4,
        title: 'The Solution',
        content: 'DM Automation Starter Kit qualifies leads, answers FAQs, and books consultations automatically. You focus on coaching, not admin.'
      },
      {
        slideNumber: 5,
        title: 'Before vs After',
        content: 'BEFORE: Lose 3-4 clients/week, manual qualification, admin overload\n\nAFTER: Convert 80% of inquiries, automated qualification, focus on coaching'
      },
      {
        slideNumber: 6,
        title: 'CTA',
        content: 'Convert more clients. Starter Kit - ₹499. Link in bio!'
      }
    ],
    cta: 'Get coaching templates - ₹499'
  },
  {
    id: 7,
    topic: 'Beauty Brands: Answer Instantly',
    slides: [
      {
        slideNumber: 1,
        title: 'The Hook',
        content: 'Beauty brands: Your customers want instant answers. Give them that...'
      },
      {
        slideNumber: 2,
        title: 'The Pain',
        content: 'Customers ask about shades, ingredients, availability. You reply late. They buy from competitors who answered instantly.'
      },
      {
        slideNumber: 3,
        title: 'Why It Happens',
        content: 'Too many product questions. Can\'t answer fast enough. Lose sales to faster competitors.'
      },
      {
        slideNumber: 4,
        title: 'The Solution',
        content: 'DM Automation Starter Kit has beauty-specific templates that answer FAQs instantly, guide to purchase, and create urgency.'
      },
      {
        slideNumber: 5,
        title: 'Before vs After',
        content: 'BEFORE: Slow answers, lost sales, frustrated customers\n\nAFTER: Instant answers, more sales, happy customers'
      },
      {
        slideNumber: 6,
        title: 'CTA',
        content: 'Get beauty templates. Starter Kit - ₹499. Link in bio!'
      }
    ],
    cta: 'Get beauty templates - ₹499'
  },
  {
    id: 8,
    topic: 'The ₹499 Investment That Made ₹50,000+',
    slides: [
      {
        slideNumber: 1,
        title: 'The Hook',
        content: 'I spent ₹499. Made ₹50,000+ in one month. Here\'s how...'
      },
      {
        slideNumber: 2,
        title: 'The Pain',
        content: 'Losing 70 leads per month. ₹35,000 in lost revenue. Every. Single. Month. Something had to change.'
      },
      {
        slideNumber: 3,
        title: 'Why It Happens',
        content: 'Manual DM management doesn\'t scale. You can\'t reply fast enough. Leads slip away.'
      },
      {
        slideNumber: 4,
        title: 'The Solution',
        content: 'DM Automation Starter Kit: 50 templates + flow builder. Converted 100 extra leads in first month. ₹50,000 in revenue.'
      },
      {
        slideNumber: 5,
        title: 'Before vs After',
        content: 'BEFORE: ₹499 investment, ₹35K lost/month\n\nAFTER: ₹499 investment, ₹50K+ extra revenue/month'
      },
      {
        slideNumber: 6,
        title: 'CTA',
        content: 'Get the same ROI. Starter Kit - ₹499. Link in bio!'
      }
    ],
    cta: 'Get the same ROI - ₹499'
  },
  {
    id: 9,
    topic: 'Scale Without Hiring a Team',
    slides: [
      {
        slideNumber: 1,
        title: 'The Hook',
        content: 'How to handle 1000+ DMs per day without hiring a team...'
      },
      {
        slideNumber: 2,
        title: 'The Pain',
        content: 'Business growing. DMs exploding. Can\'t keep up. Thinking about hiring VA. But that\'s ₹15,000+ per month.'
      },
      {
        slideNumber: 3,
        title: 'Why It Happens',
        content: 'Manual DM management doesn\'t scale. More followers = more DMs = more overwhelm = need to hire.'
      },
      {
        slideNumber: 4,
        title: 'The Solution',
        content: 'DM Automation Starter Kit handles 1000+ DMs daily. No hiring needed. Just ₹499 one-time.'
      },
      {
        slideNumber: 5,
        title: 'Before vs After',
        content: 'BEFORE: Overwhelmed, need to hire, ₹15K/month cost\n\nAFTER: Automated, scalable, ₹499 one-time'
      },
      {
        slideNumber: 6,
        title: 'CTA',
        content: 'Scale effortlessly. Starter Kit - ₹499. Link in bio!'
      }
    ],
    cta: 'Scale your business - ₹499'
  },
  {
    id: 10,
    topic: 'Never Miss a Lead Again',
    slides: [
      {
        slideNumber: 1,
        title: 'The Hook',
        content: 'The system that ensures you never miss a lead again...'
      },
      {
        slideNumber: 2,
        title: 'The Pain',
        content: 'Leads come in. You\'re busy. You forget. You miss them. They buy from competitors. Revenue lost.'
      },
      {
        slideNumber: 3,
        title: 'Why It Happens',
        content: 'Human memory is fallible. You can\'t remember every DM. Important leads slip through cracks.'
      },
      {
        slideNumber: 4,
        title: 'The Solution',
        content: 'DM Automation Starter Kit never forgets. Responds to every lead. Follows up automatically. Qualifies and converts.'
      },
      {
        slideNumber: 5,
        title: 'Before vs After',
        content: 'BEFORE: Miss leads, forget follow-ups, lose revenue\n\nAFTER: Never miss, always follow up, capture every lead'
      },
      {
        slideNumber: 6,
        title: 'CTA',
        content: 'Never miss a lead. Starter Kit - ₹499. Link in bio!'
      }
    ],
    cta: 'Never miss a lead - ₹499'
  }
];

