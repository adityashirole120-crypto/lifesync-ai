import { NextRequest, NextResponse } from 'next/server';
import { runAgentPipeline } from '@/lib/agents';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, activity } = body;

    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 });
    }

    const result = await runAgentPipeline(userId, activity || {});
    return NextResponse.json(result);
  } catch (err) {
    console.error('Agent pipeline error:', err);
    return NextResponse.json({ error: 'Agent pipeline failed' }, { status: 500 });
  }
}
