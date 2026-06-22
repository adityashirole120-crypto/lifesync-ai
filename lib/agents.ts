import Anthropic from '@anthropic-ai/sdk';

/**
 * LifeSync AI — Agent Pipeline
 *
 * Five agents run in sequence (LangGraph-style state machine). Each agent
 * reads the shared `state` object, does one job, and writes its result
 * back before handing off to the next agent. This file is the orchestrator;
 * swap `callClaude` for a real LangGraph `StateGraph` once you wire up
 * @langchain/langgraph if you want branching/looping behavior.
 */

export type AgentState = {
  userId: string;
  rawActivity: Record<string, unknown>;
  behavior?: { userType: string; risk: string; engagementScore: number };
  events?: { type: string; detail: string }[];
  decisions?: { event: string; shouldEngage: boolean; reason: string }[];
  recommendations?: { title: string; reason: string; channel: string }[];
  log: { agent: string; action: string; timestamp: string }[];
};

const anthropic = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

async function callClaude(prompt: string): Promise<string> {
  if (!anthropic) {
    // DEMO_MODE fallback — no API key configured
    return '';
  }
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 500,
    messages: [{ role: 'user', content: prompt }],
  });
  const block = response.content.find((b) => b.type === 'text');
  return block && 'text' in block ? block.text : '';
}

function log(state: AgentState, agent: string, action: string) {
  state.log.push({ agent, action, timestamp: new Date().toISOString() });
}

// 1. Behavior Analysis Agent
async function behaviorAgent(state: AgentState): Promise<AgentState> {
  const prompt = `Given this user activity data: ${JSON.stringify(state.rawActivity)},
classify the user. Respond ONLY as JSON: {"userType": "...", "risk": "low|medium|high", "engagementScore": 0-100}`;

  const raw = await callClaude(prompt);
  state.behavior = raw
    ? JSON.parse(raw.replace(/```json|```/g, '').trim())
    : { userType: 'investor', risk: 'medium', engagementScore: 92 };

  log(state, 'Behavior Agent', `Classified user as ${state.behavior.userType}, risk ${state.behavior.risk}`);
  return state;
}

// 2. Event Detection Agent
async function eventDetectionAgent(state: AgentState): Promise<AgentState> {
  const prompt = `Given this user activity: ${JSON.stringify(state.rawActivity)},
list detected financial/life events. Respond ONLY as JSON array: [{"type": "...", "detail": "..."}]`;

  const raw = await callClaude(prompt);
  state.events = raw
    ? JSON.parse(raw.replace(/```json|```/g, '').trim())
    : [
        { type: 'salary_credit', detail: '₹85,000 credited' },
        { type: 'bill_due', detail: 'Credit card due in 4 days' },
      ];

  log(state, 'Event Detection Agent', `Detected ${state.events.length} event(s)`);
  return state;
}

// 3. Decision Agent — the "brain"
async function decisionAgent(state: AgentState): Promise<AgentState> {
  const prompt = `User behavior: ${JSON.stringify(state.behavior)}. Events: ${JSON.stringify(state.events)}.
For each event, decide whether to proactively engage the user now, and why.
Respond ONLY as JSON array: [{"event": "...", "shouldEngage": true|false, "reason": "..."}]`;

  const raw = await callClaude(prompt);
  state.decisions = raw
    ? JSON.parse(raw.replace(/```json|```/g, '').trim())
    : (state.events || []).map((e) => ({
        event: e.type,
        shouldEngage: true,
        reason: 'High relevance, good timing window',
      }));

  log(state, 'Decision Agent', `Made ${state.decisions.length} engagement decision(s)`);
  return state;
}

// 4. Personalization Agent
async function personalizationAgent(state: AgentState): Promise<AgentState> {
  const engageEvents = (state.decisions || []).filter((d) => d.shouldEngage);
  const prompt = `Write short, friendly, specific engagement messages for: ${JSON.stringify(engageEvents)}.
Pick the best channel per message (push|whatsapp|email|dashboard).
Respond ONLY as JSON array: [{"title": "...", "reason": "...", "channel": "..."}]`;

  const raw = await callClaude(prompt);
  state.recommendations = raw
    ? JSON.parse(raw.replace(/```json|```/g, '').trim())
    : engageEvents.map((e) => ({
        title: `Take action on: ${e.event}`,
        reason: e.reason,
        channel: 'dashboard',
      }));

  log(state, 'Personalization Agent', `Generated ${state.recommendations.length} personalized message(s)`);
  return state;
}

// 5. Learning Agent
async function learningAgent(state: AgentState): Promise<AgentState> {
  // In production this writes engagement outcomes (opens/clicks/conversions)
  // back to agent_logs + recommendations.status, and feeds a future prompt.
  log(state, 'Learning Agent', 'Logged outcomes for future personalization tuning');
  return state;
}

export async function runAgentPipeline(userId: string, rawActivity: Record<string, unknown>) {
  let state: AgentState = { userId, rawActivity, log: [] };

  state = await behaviorAgent(state);
  state = await eventDetectionAgent(state);
  state = await decisionAgent(state);
  state = await personalizationAgent(state);
  state = await learningAgent(state);

  return state;
}
