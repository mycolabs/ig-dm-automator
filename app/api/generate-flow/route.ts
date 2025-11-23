import { NextRequest, NextResponse } from 'next/server';

interface GenerateFlowRequest {
  trigger: string;
  condition: string;
  action: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateFlowRequest = await request.json();
    const { trigger, condition, action } = body;

    if (!trigger || !condition || !action) {
      return NextResponse.json(
        { error: 'Missing required fields: trigger, condition, action' },
        { status: 400 }
      );
    }

    // Placeholder AI generation (mock response for MVP)
    // In production, replace with actual OpenAI/Groq/Gemini API call
    const generatedMessage = generateMockMessage(trigger, condition, action);

    return NextResponse.json({
      template: generatedMessage,
    });
  } catch (error) {
    console.error('Error generating flow:', error);
    return NextResponse.json(
      { error: 'Failed to generate flow template' },
      { status: 500 }
    );
  }
}

function generateMockMessage(trigger: string, condition: string, action: string): string {
  // Simple template-based generation for MVP
  const templates = [
    `Hey! I noticed ${trigger}. ${condition ? `Since ${condition}, ` : ''}I thought you might be interested in ${action}. Want to learn more?`,
    `Hi there! ${trigger} caught my attention. ${condition ? `Given that ${condition}, ` : ''}I have something that could help with ${action}. Interested?`,
    `Hey! Quick message - ${trigger}. ${condition ? `Because ${condition}, ` : ''}I'd love to share ${action} with you. Sound good?`,
    `Hi! I saw ${trigger} and thought of you. ${condition ? `Since ${condition}, ` : ''}I think ${action} could be perfect for you. Want details?`,
    `Hey! ${trigger} - that's awesome! ${condition ? `Given ${condition}, ` : ''}I have ${action} that might interest you. Let me know if you want to hear more!`
  ];

  // Randomly select a template
  const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
  
  return randomTemplate;
}

