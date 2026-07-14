// StadiumOS AI — Mock data engine
// Generates realistic data for the FIFA World Cup 2026 stadium operations platform.

const GATE_NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'U', 'V'];
const STADIUM_SECTIONS = ['North Stand', 'South Stand', 'East Stand', 'West Stand', 'Premium Box', 'VIP Lounge'];
const FOOD_STALL_NAMES = [
  'Taco Cantina', 'Burger Lab', 'Sushi Express', 'Pizza Forge', 'Coffee Corner',
  'Ice Cream Parlor', 'Healthy Bowl', 'Hot Dog Stand', 'BBQ Pit', 'Smoothie Bar',
  'Noodle House', 'Steak Grill', 'Vegan Vibes', 'Donut Den', 'Wing Shack',
  'Salad Station', 'Taco Loco', 'Brew House', 'Deli Counter', 'Juice Junction',
  'Fries Factory', 'Wrap & Roll', 'Bakery Bliss', 'Tea Garden', 'Pita Place',
  'Ramen Republic', 'Bao Bun Bar', 'Crepe Cart', 'Churros Co.', 'Nachos Nook',
  'Grill Garden', 'Pasta Point', 'Kebab Kingdom', 'Dumpling Den', 'Coffee Collective',
  'Smoothie Sphere', 'Cookie Co.', 'Pastry Palace', 'Hot Chocolate Hub', 'Froyo Factory',
];

const NAMES = [
  'James Carter', 'Maria Garcia', 'Wei Chen', 'Aisha Khan', 'Lucas Silva', 'Noah Schmidt',
  'Yuki Tanaka', 'Omar Hassan', 'Sofia Rossi', 'Liam O\'Brien', 'Priya Patel', 'Erik Lund',
  'Chloe Dubois', 'Mateo Cruz', 'Hans Weber', 'Layla Ahmed', 'Ravi Sharma', 'Ingrid Olsen',
  'Diego Fernandez', 'Anya Volkov', 'Kofi Mensah', 'Sara Cohen', 'Jin Park', 'Nadia Haddad',
];

const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧', native: 'English' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸', native: 'Español' },
  { code: 'fr', name: 'French', flag: '🇫🇷', native: 'Français' },
  { code: 'de', name: 'German', flag: '🇩🇪', native: 'Deutsch' },
  { code: 'pt', name: 'Portuguese', flag: '🇧🇷', native: 'Português' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦', native: 'العربية' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳', native: '中文' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵', native: '日本語' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷', native: '한국어' },
  { code: 'it', name: 'Italian', flag: '🇮🇹', native: 'Italiano' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺', native: 'Русский' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳', native: 'हिन्दी' },
];

const INCIDENT_TYPES = ['medical', 'security', 'fire', 'lost-child', 'crowd-surge', 'faint', 'theft', 'fight'];
const INCIDENT_LABELS = {
  'medical': 'Medical Emergency',
  'security': 'Security Incident',
  'fire': 'Fire Alert',
  'lost-child': 'Lost Child',
  'crowd-surge': 'Crowd Surge',
  'faint': 'Fan Fainted',
  'theft': 'Theft Report',
  'fight': 'Altercation',
};
const INCIDENT_SEVERITY = ['critical', 'high', 'medium', 'low'];

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randFloat(min, max, decimals = 1) { return parseFloat((Math.random() * (max - min) + min).toFixed(decimals)); }

export const STADIUM_INFO = {
  name: 'MetLife Stadium',
  city: 'New York / New Jersey',
  capacity: 82500,
  coords: [40.8135, -74.0743],
  match: 'USA vs Mexico — Round of 16',
  matchTime: '20:00 EST',
  date: 'July 4, 2026',
};

// ---- Gates ----
export const gates = GATE_NAMES.map((name, i) => {
  const density = randInt(35, 98);
  const queue = randInt(2, 28);
  let risk = 'low';
  if (density > 85 || queue > 20) risk = 'high';
  else if (density > 65 || queue > 12) risk = 'medium';
  return {
    id: `gate-${name.toLowerCase()}`,
    name: `Gate ${name}`,
    density,
    queue,
    risk,
    status: density > 95 ? 'closed' : rand(['open', 'open', 'open', 'restricted']),
    volunteers: randInt(3, 12),
    flow: randInt(120, 850),
    lat: 40.8135 + (Math.random() - 0.5) * 0.004,
    lng: -74.0743 + (Math.random() - 0.5) * 0.004,
  };
});

// ---- Volunteers ----
export const volunteers = Array.from({ length: 150 }, (_, i) => {
  const status = rand(['available', 'available', 'available', 'busy', 'on-break', 'deployed']);
  return {
    id: `vol-${String(i + 1).padStart(4, '0')}`,
    name: rand(NAMES),
    zone: rand(STADIUM_SECTIONS),
    gate: `Gate ${rand(GATE_NAMES)}`,
    status,
    tasksCompleted: randInt(3, 28),
    rating: randFloat(3.8, 5.0),
    avatar: `https://i.pravatar.cc/80?img=${randInt(1, 70)}`,
    phone: `+1-${randInt(200, 999)}-${randInt(100, 999)}-${randInt(1000, 9999)}`,
    shift: rand(['Morning', 'Evening', 'Night']),
    language: rand(LANGUAGES).name,
    lat: 40.8135 + (Math.random() - 0.5) * 0.006,
    lng: -74.0743 + (Math.random() - 0.5) * 0.006,
  };
});

// ---- Security Staff ----
export const securityStaff = Array.from({ length: 25 }, (_, i) => ({
  id: `sec-${String(i + 1).padStart(3, '0')}`,
  name: rand(NAMES),
  rank: rand(['Officer', 'Sergeant', 'Lieutenant', 'Captain']),
  zone: rand(STADIUM_SECTIONS),
  status: rand(['patrolling', 'patrolling', 'stationed', 'responding']),
  avatar: `https://i.pravatar.cc/80?img=${randInt(1, 70)}`,
}));

// ---- Medical Teams ----
export const medicalTeams = Array.from({ length: 5 }, (_, i) => ({
  id: `med-${String(i + 1).padStart(2, '0')}`,
  name: `Medical Team ${i + 1}`,
  lead: `Dr. ${rand(NAMES)}`,
  location: rand(STADIUM_SECTIONS),
  status: rand(['available', 'available', 'responding', 'on-scene']),
  crew: randInt(3, 5),
  responseTime: randInt(45, 180),
  lat: 40.8135 + (Math.random() - 0.5) * 0.005,
  lng: -74.0743 + (Math.random() - 0.5) * 0.005,
}));

// ---- Food Stalls ----
export const foodStalls = Array.from({ length: 40 }, (_, i) => {
  const inventory = randInt(15, 100);
  return {
    id: `food-${String(i + 1).padStart(2, '0')}`,
    name: FOOD_STALL_NAMES[i] || `Stall ${i + 1}`,
    section: rand(STADIUM_SECTIONS),
    inventory,
    queue: randInt(0, 35),
    sales: randInt(800, 9500),
    status: inventory < 25 ? 'low-stock' : rand(['open', 'open', 'open', 'closed']),
    rating: randFloat(3.5, 5.0),
  };
});

// ---- Incidents ----
export const incidents = Array.from({ length: 24 }, (_, i) => {
  const type = rand(INCIDENT_TYPES);
  const severity = rand(INCIDENT_SEVERITY);
  const minutesAgo = randInt(1, 180);
  return {
    id: `inc-${String(i + 1).padStart(4, '0')}`,
    type,
    label: INCIDENT_LABELS[type],
    severity,
    location: `${rand(STADIUM_SECTIONS)} — ${rand(GATE_NAMES)}`,
    gate: `Gate ${rand(GATE_NAMES)}`,
    status: rand(['active', 'active', 'resolved', 'investigating']),
    time: new Date(Date.now() - minutesAgo * 60000).toISOString(),
    reportedBy: rand(NAMES),
    description: rand([
      'Fan reported chest pain near concession stand.',
      'Two individuals involved in verbal altercation.',
      'Child separated from parents in crowd.',
      'Minor smoke detected near electrical panel.',
      'Sudden crowd pressure increase detected by sensors.',
      'Fan collapsed due to heat exhaustion.',
      'Pickpocketing reported at gate entrance.',
      'Intoxicated fan causing disturbance.',
    ]),
    assignedTeam: randInt(0, 5) > 2 ? `Medical Team ${randInt(1, 5)}` : null,
    responseTime: randInt(60, 240),
  };
}).sort((a, b) => new Date(b.time) - new Date(a.time));

// ---- KPIs ----
export const kpis = {
  totalFans: 78420,
  currentAttendance: 64890,
  crowdDensity: 78,
  emergencyAlerts: incidents.filter((i) => i.status === 'active').length,
  avgQueueTime: 12,
  volunteerAvailability: Math.round(
    (volunteers.filter((v) => v.status === 'available').length / volunteers.length) * 100
  ),
};

// ---- Upcoming Matches ----
export const upcomingMatches = [
  { id: 1, home: 'USA', away: 'Mexico', stage: 'Round of 16', date: 'Jul 4, 2026', time: '20:00', venue: 'MetLife Stadium', attendance: 82500, status: 'live' },
  { id: 2, home: 'Brazil', away: 'Argentina', stage: 'Quarter Final', date: 'Jul 6, 2026', time: '17:00', venue: 'MetLife Stadium', attendance: 0, status: 'upcoming' },
  { id: 3, home: 'France', away: 'Germany', stage: 'Quarter Final', date: 'Jul 7, 2026', time: '20:00', venue: 'AT&T Stadium', attendance: 0, status: 'upcoming' },
  { id: 4, home: 'England', away: 'Spain', stage: 'Semi Final', date: 'Jul 10, 2026', time: '20:00', venue: 'MetLife Stadium', attendance: 0, status: 'upcoming' },
];

// ---- Weather ----
export const weather = {
  temp: 24,
  condition: 'Partly Cloudy',
  humidity: 58,
  wind: 12,
  uvIndex: 6,
  forecast: [
    { hour: '18:00', temp: 24, icon: 'cloud' },
    { hour: '19:00', temp: 23, icon: 'cloud' },
    { hour: '20:00', temp: 22, icon: 'rain' },
    { hour: '21:00', temp: 21, icon: 'rain' },
    { hour: '22:00', temp: 20, icon: 'cloud' },
  ],
};

// ---- AI Recommendations ----
export const aiRecommendations = [
  {
    id: 'rec-1',
    priority: 'high',
    title: 'Open Gate D to relieve Gate B congestion',
    description: 'Gate B density at 94% with 24-min queue. Redirecting 600 arrivals to Gate D reduces queue to 8 min.',
    impact: 'High',
    action: 'Open Gate D + Deploy 6 volunteers',
    confidence: 92,
  },
  {
    id: 'rec-2',
    priority: 'medium',
    title: 'Deploy medical team to Section 214',
    description: 'Heat exhaustion risk elevated in South Stand. Pre-position Medical Team 3 for faster response.',
    impact: 'Medium',
    action: 'Reassign Medical Team 3',
    confidence: 85,
  },
  {
    id: 'rec-3',
    priority: 'low',
    title: 'Restock Burger Lab — inventory at 18%',
    description: 'Burger Lab projected to sell out in 22 minutes at current rate. Dispatch restock crew.',
    impact: 'Low',
    action: 'Dispatch restock crew',
    confidence: 97,
  },
  {
    id: 'rec-4',
    priority: 'high',
    title: 'Activate translation AI at Gate A',
    description: '32% of Gate A arrivals are Spanish-speaking. Enabling live translation reduces processing time.',
    impact: 'Medium',
    action: 'Enable translation module',
    confidence: 88,
  },
];

// ---- Notifications ----
export const notifications = Array.from({ length: 12 }, (_, i) => ({
  id: `ntf-${i + 1}`,
  title: rand([
    'Crowd density threshold exceeded',
    'Medical team dispatched',
    'Gate B queue growing',
    'Lost child reunited with family',
    'Weather alert: incoming rain',
    'Volunteer check-in complete',
    'Food stall inventory low',
    'Security incident resolved',
    'Parking lot 78% full',
    'AI recommendation generated',
    'Translation session started',
    'Emergency drill scheduled',
  ]),
  category: rand(['crowd', 'medical', 'security', 'operations', 'ai', 'weather']),
  time: `${randInt(1, 59)}m ago`,
  read: i > 3,
  priority: rand(['high', 'medium', 'low']),
}));

// ---- Analytics time series ----
export const attendanceData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, '0')}:00`,
  fans: randInt(5000, 65000),
  predicted: randInt(6000, 68000),
}));

export const crowdFlowData = GATE_NAMES.slice(0, 10).map((g) => ({
  gate: `Gate ${g}`,
  inflow: randInt(100, 900),
  outflow: randInt(50, 400),
}));

export const volunteerEfficiencyData = Array.from({ length: 12 }, (_, i) => ({
  week: `W${i + 1}`,
  tasks: randInt(120, 380),
  satisfaction: randFloat(82, 98),
}));

export const responseTimeData = Array.from({ length: 8 }, (_, i) => ({
  month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'][i],
  medical: randInt(90, 180),
  security: randInt(60, 140),
}));

export const gatePerformanceData = GATE_NAMES.slice(0, 12).map((g) => ({
  gate: `Gate ${g}`,
  throughput: randInt(200, 950),
  queue: randInt(2, 25),
  satisfaction: randFloat(70, 98),
}));

export const foodSalesData = FOOD_STALL_NAMES.slice(0, 8).map((name, i) => ({
  name: name.length > 12 ? name.slice(0, 12) : name,
  sales: randInt(1200, 9500),
  target: 8000,
}));

// ---- Navigation POIs ----
export const navigationPOIs = [
  { id: 'poi-1', name: 'Section 112 — Seat A23', category: 'seat', x: 35, y: 45 },
  { id: 'poi-2', name: 'Food Court North', category: 'food', x: 50, y: 25 },
  { id: 'poi-3', name: 'Restroom Block C', category: 'washroom', x: 65, y: 50 },
  { id: 'poi-4', name: 'Parking Lot A', category: 'parking', x: 15, y: 80 },
  { id: 'poi-5', name: 'Medical Room 1', category: 'medical', x: 80, y: 35 },
  { id: 'poi-6', name: 'Emergency Exit B', category: 'exit', x: 90, y: 60 },
  { id: 'poi-7', name: 'VIP Lounge', category: 'vip', x: 50, y: 15 },
  { id: 'poi-8', name: 'Merchandise Store', category: 'shop', x: 70, y: 70 },
  { id: 'poi-9', name: 'ATM Machine', category: 'atm', x: 25, y: 60 },
  { id: 'poi-10', name: 'Information Desk', category: 'info', x: 45, y: 55 },
];

// ---- Volunteer tasks ----
export const volunteerTasks = [
  { id: 'task-1', title: 'Guide lost child to info desk', priority: 'high', status: 'in-progress', location: 'Section 112', deadline: '5 min' },
  { id: 'task-2', title: 'Assist wheelchair fan to seat', priority: 'medium', status: 'pending', location: 'Gate B', deadline: '15 min' },
  { id: 'task-3', title: 'Restock Burger Lab supplies', priority: 'low', status: 'pending', location: 'Food Court North', deadline: '30 min' },
  { id: 'task-4', title: 'Translate for Spanish-speaking fan', priority: 'medium', status: 'in-progress', location: 'Gate A', deadline: '10 min' },
  { id: 'task-5', title: 'Direct crowd to Gate D', priority: 'high', status: 'pending', location: 'Gate B', deadline: '8 min' },
  { id: 'task-6', title: 'Report broken handrail', priority: 'low', status: 'completed', location: 'Stairwell 4', deadline: '—' },
];

export const lostAndFound = [
  { id: 'lf-1', item: 'Blue backpack', status: 'found', location: 'Section 112', time: '12m ago' },
  { id: 'lf-2', item: 'iPhone 15 Pro', status: 'found', location: 'Food Court', time: '34m ago' },
  { id: 'lf-3', item: "Child's jacket", status: 'claimed', location: 'Gate A', time: '1h ago' },
  { id: 'lf-4', item: 'Sunglasses', status: 'found', location: 'VIP Lounge', time: '2h ago' },
  { id: 'lf-5', item: 'Wallet', status: 'claimed', location: 'Section 205', time: '3h ago' },
];

// ---- Operations data ----
export const operationsData = {
  parking: { occupied: 11800, total: 15000, lots: [
    { name: 'Lot A', occupied: 820, total: 1000 },
    { name: 'Lot B', occupied: 1450, total: 1500 },
    { name: 'Lot C', occupied: 680, total: 800 },
    { name: 'Lot D', occupied: 950, total: 1200 },
  ]},
  cleaning: [
    { zone: 'North Stand', status: 'in-progress', crew: 8, lastCleaned: '1h ago' },
    { zone: 'South Stand', status: 'pending', crew: 0, lastCleaned: '2h ago' },
    { zone: 'East Stand', status: 'complete', crew: 0, lastCleaned: '15m ago' },
    { zone: 'West Stand', status: 'in-progress', crew: 6, lastCleaned: '45m ago' },
  ],
};

// ---- Emergency evacuation routes ----
export const evacuationRoutes = [
  { id: 'route-1', name: 'Route Alpha', gate: 'Gate A', distance: '180m', time: '3 min', crowd: 'low', accessible: true },
  { id: 'route-2', name: 'Route Bravo', gate: 'Gate D', distance: '240m', time: '4 min', crowd: 'medium', accessible: true },
  { id: 'route-3', name: 'Route Charlie', gate: 'Gate H', distance: '320m', time: '5 min', crowd: 'high', accessible: false },
  { id: 'route-4', name: 'Route Delta', gate: 'Gate K', distance: '200m', time: '3 min', crowd: 'low', accessible: true },
];

export const emergencyAnnouncements = [
  { id: 'ann-1', text: 'Attention all fans: please proceed to the nearest exit calmly. This is a drill.', type: 'drill', active: false, time: '2h ago' },
  { id: 'ann-2', text: 'Lost child found at Information Desk. Parents please report to Section 110.', type: 'info', active: true, time: '8m ago' },
  { id: 'ann-3', text: 'Weather alert: light rain expected. Covered areas available in all stands.', type: 'weather', active: true, time: '20m ago' },
];

export const translations = LANGUAGES;

export { LANGUAGES, INCIDENT_TYPES, INCIDENT_LABELS, INCIDENT_SEVERITY, GATE_NAMES, STADIUM_SECTIONS };
