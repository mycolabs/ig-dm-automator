export interface Template {
  id: number;
  category: string;
  text: string;
}

export const templates: Template[] = [
  // Lead Generation Templates
  { id: 1, category: "Leads", text: "Hey {{name}}, thanks for reaching out! I'd love to help you with {{topic}}. Can you tell me more about what you're looking for?" },
  { id: 2, category: "Leads", text: "Hi {{name}}! Saw your comment about {{topic}}. I have something that might interest you. Mind if I share?" },
  { id: 3, category: "Leads", text: "Hey {{name}}! Thanks for the interest. I've got a quick question - what's your biggest challenge with {{topic}} right now?" },
  { id: 4, category: "Leads", text: "Hi {{name}}! I noticed you're interested in {{topic}}. Would you like a free resource that could help?" },
  { id: 5, category: "Leads", text: "Hey {{name}}! Quick question - are you currently using any tools for {{topic}}? I might have something better." },
  
  // Follow-up Templates
  { id: 6, category: "Follow-up", text: "Hey {{name}}! Just checking in - did you get a chance to check out {{resource}}? Let me know if you have questions!" },
  { id: 7, category: "Follow-up", text: "Hi {{name}}! Wanted to follow up on our conversation. Are you still interested in {{topic}}?" },
  { id: 8, category: "Follow-up", text: "Hey {{name}}! I know you're busy, but I wanted to make sure you saw my last message about {{topic}}. Still interested?" },
  { id: 9, category: "Follow-up", text: "Hi {{name}}! Quick follow-up - did {{solution}} work for you? I'd love to hear your feedback!" },
  { id: 10, category: "Follow-up", text: "Hey {{name}}! It's been a while. How are things going with {{topic}}? Need any help?" },
  
  // Sales Templates
  { id: 11, category: "Sales", text: "Hey {{name}}! I saw you're interested in {{product}}. I have a special offer that might interest you - want to hear more?" },
  { id: 12, category: "Sales", text: "Hi {{name}}! Thanks for your interest. I'm offering a limited-time discount on {{product}} - interested?" },
  { id: 13, category: "Sales", text: "Hey {{name}}! Quick question - would you be interested in a demo of {{product}}? It only takes 10 minutes." },
  { id: 14, category: "Sales", text: "Hi {{name}}! I noticed you checked out {{product}}. I can answer any questions you have - what would you like to know?" },
  { id: 15, category: "Sales", text: "Hey {{name}}! I have something that could help with {{problem}}. Want to see how it works?" },
  
  // Engagement Templates
  { id: 16, category: "Engagement", text: "Hey {{name}}! Loved your post about {{topic}}. I totally agree! What's your take on {{related_topic}}?" },
  { id: 17, category: "Engagement", text: "Hi {{name}}! Your content is amazing! I'd love to collaborate - are you open to partnerships?" },
  { id: 18, category: "Engagement", text: "Hey {{name}}! Thanks for the follow! I'd love to connect and see how we can help each other." },
  { id: 19, category: "Engagement", text: "Hi {{name}}! I really enjoyed your story about {{topic}}. Do you have more content like that?" },
  { id: 20, category: "Engagement", text: "Hey {{name}}! Your insights on {{topic}} are spot on. Mind if I share this with my audience?" },
  
  // Support Templates
  { id: 21, category: "Support", text: "Hey {{name}}! I saw you had a question about {{topic}}. Here's a quick answer: {{answer}}. Need more help?" },
  { id: 22, category: "Support", text: "Hi {{name}}! Thanks for reaching out. I've got you covered! Here's what you need to know: {{info}}." },
  { id: 23, category: "Support", text: "Hey {{name}}! I can help with {{issue}}. Let me walk you through it step by step." },
  { id: 24, category: "Support", text: "Hi {{name}}! I understand your concern about {{topic}}. Here's how we can fix it: {{solution}}." },
  { id: 25, category: "Support", text: "Hey {{name}}! No worries about {{issue}}. I've got a solution that should work perfectly for you." },
  
  // Thank You Templates
  { id: 26, category: "Thank You", text: "Hey {{name}}! Thank you so much for {{action}}! It means a lot. Let me know if you need anything else!" },
  { id: 27, category: "Thank You", text: "Hi {{name}}! Just wanted to say thanks for being awesome! Your support is everything." },
  { id: 28, category: "Thank You", text: "Hey {{name}}! Thank you for {{action}}! I really appreciate it. How can I help you in return?" },
  { id: 29, category: "Thank You", text: "Hi {{name}}! Thanks a million for {{action}}! You're the best. Let's stay connected!" },
  { id: 30, category: "Thank You", text: "Hey {{name}}! I can't thank you enough for {{action}}! It made my day. Let me know if you need anything!" },
  
  // Event Invitation Templates
  { id: 31, category: "Events", text: "Hey {{name}}! I'm hosting an event about {{topic}} and thought you'd be interested. Want to join?" },
  { id: 32, category: "Events", text: "Hi {{name}}! Quick invite - I'm doing a live session on {{topic}} this week. Interested?" },
  { id: 33, category: "Events", text: "Hey {{name}}! I'm organizing a workshop on {{topic}} and you'd be perfect for it. Want in?" },
  { id: 34, category: "Events", text: "Hi {{name}}! I have an exclusive event coming up about {{topic}}. Would you like an invite?" },
  { id: 35, category: "Events", text: "Hey {{name}}! I'm launching something big related to {{topic}} and wanted you to be the first to know!" },
  
  // Content Sharing Templates
  { id: 36, category: "Content", text: "Hey {{name}}! I just published something about {{topic}} that I think you'd love. Want me to send it?" },
  { id: 37, category: "Content", text: "Hi {{name}}! I created a free guide on {{topic}} that could help you. Interested?" },
  { id: 38, category: "Content", text: "Hey {{name}}! I have a resource about {{topic}} that's perfect for you. Should I share it?" },
  { id: 39, category: "Content", text: "Hi {{name}}! I just released new content on {{topic}} and thought of you. Want to check it out?" },
  { id: 40, category: "Content", text: "Hey {{name}}! I've got exclusive content about {{topic}} that I think you'd find valuable. Want access?" },
  
  // Networking Templates
  { id: 41, category: "Networking", text: "Hey {{name}}! I'd love to connect and see how we can help each other grow. Open to a quick chat?" },
  { id: 42, category: "Networking", text: "Hi {{name}}! I'm building a community around {{topic}} and you'd be a great fit. Interested?" },
  { id: 43, category: "Networking", text: "Hey {{name}}! I think we have similar interests. Would you be open to collaborating?" },
  { id: 44, category: "Networking", text: "Hi {{name}}! I'm looking to connect with people in {{industry}}. Mind if we chat?" },
  { id: 45, category: "Networking", text: "Hey {{name}}! I'd love to learn more about what you do. Can we connect?" },
  
  // Feedback Templates
  { id: 46, category: "Feedback", text: "Hey {{name}}! I'd love your honest feedback on {{product/service}}. Can you spare 2 minutes?" },
  { id: 47, category: "Feedback", text: "Hi {{name}}! Quick question - how was your experience with {{product/service}}? I'd love to hear!" },
  { id: 48, category: "Feedback", text: "Hey {{name}}! I'm always looking to improve. What's one thing you'd change about {{product/service}}?" },
  { id: 49, category: "Feedback", text: "Hi {{name}}! Your opinion matters! Can you share your thoughts on {{topic}}?" },
  { id: 50, category: "Feedback", text: "Hey {{name}}! I value your input. What do you think about {{product/service}}? Any suggestions?" }
];

