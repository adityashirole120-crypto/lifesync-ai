// Seed/mock data used when DEMO_MODE=true (no Supabase connection needed to demo)

export const mockUser = {
  id: 'demo-user-1',
  name: 'Rohit Sharma',
  email: 'rohit@example.com',
  risk_profile: 'medium',
  engagement_score: 96,
};

export type MockEvent = {
  id: string;
  event_type: string;
  label: string;
  detail: string;
  icon: 'salary' | 'card' | 'travel' | 'birthday' | 'rent' | 'wedding';
  time: string;
};

export const mockEvents: MockEvent[] = [
  {
    id: 'evt-1',
    event_type: 'salary_credit',
    label: 'Salary Received',
    detail: '₹85,000 credited to savings account',
    icon: 'salary',
    time: '09:02 AM',
  },
  {
    id: 'evt-2',
    event_type: 'bill_due',
    label: 'Credit Card Due',
    detail: '₹12,450 due on the 25th',
    icon: 'card',
    time: '09:05 AM',
  },
  {
    id: 'evt-3',
    event_type: 'travel_booked',
    label: 'Travel Detected',
    detail: 'Flight booked: Mumbai → Goa, Aug 14',
    icon: 'travel',
    time: '09:11 AM',
  },
  {
    id: 'evt-4',
    event_type: 'birthday',
    label: 'Birthday Approaching',
    detail: 'In 6 days',
    icon: 'birthday',
    time: '09:14 AM',
  },
  {
  id: 'evt-5',
  event_type: 'wedding',
  label: 'Wedding Spending Detected',
  detail: 'High-value jewellery transactions observed',
  icon: 'wedding',
  time: '09:18 AM'
},
{
  id: 'evt-6',
  event_type: 'home_search',
  label: 'Home Purchase Intent',
  detail: 'Repeated visits to real estate websites detected',
  icon: 'rent',
  time: '09:25 AM',
},
];

export type MockRecommendation = {
  id: string;
  title: string;
  reason: string;
  confidence: number;
  priority: 'High' | 'Medium' | 'Low';
  cta: string;
  channel: 'dashboard' | 'email' | 'whatsapp' | 'push';
};

export const mockRecommendations: MockRecommendation[] = [
  {
    id: 'rec-1',
    title: 'Start a SIP with this month\'s surplus',
    reason: 'Salary credited and discretionary spend is low this cycle',
    confidence: 94,
    priority: 'High',
    cta: 'Set up SIP',
    channel: 'push',
  },
  {
    id: 'rec-2',
    title: 'Pay your credit card before the due date',
    reason: 'Bill due in 4 days — avoid late fee and interest',
     confidence: 98,
      priority: 'High',
    cta: 'Pay now',
    channel: 'whatsapp',
  },
  {
    id: 'rec-3',
    title: 'Add travel insurance to your Goa trip',
    reason: 'Flight booking detected, no insurance on file',
     confidence: 91,
      priority: 'Medium',
    cta: 'Get covered',
    channel: 'email',
  },
  {
    id: 'rec-4',
    title: 'A small treat for your birthday week',
    reason: 'Birthday in 6 days — curated partner offers ready',
     confidence: 87,
      priority: 'Low',
    cta: 'View offers',
    channel: 'dashboard',
  },
  {
  id: 'rec-5',
  title: 'Pre-approved Personal Loan',
  reason: 'Upcoming wedding expenses detected',
   confidence: 83,
    priority: 'High',
  cta: 'View Offer',
  channel: 'whatsapp'
},
{
  id: 'rec-6',
  title: 'Pre-qualified Home Loan',
  reason: 'Home purchase intent detected',
   confidence: 81,
    priority: 'Medium',
  cta: 'Check Eligibility',
  channel: 'dashboard',
},
];

// The exact agent pipeline run, used to drive the live timeline animation
export const mockAgentRun = [
  { agent: 'Behavior Agent', action: 'Detected salary pattern and spending behavior-> engagment score 96' },
  { agent: 'Event Detection Agent', action: 'Life events detected: Salary, Credit Card Due, Travel, Birthday, Wedding' },
  { agent: 'Decision Agent', action: 'Prioritized 4 engagement opportunities, ranked by urgency & relevance' },
  { agent: 'Personalization Agent', action: 'Generated 4 tailored recommendations across push, WhatsApp, email, dashboard' },
  { agent: 'Learning Agent', action: 'Logged outcomes — will tune timing for next cycle' },
];
