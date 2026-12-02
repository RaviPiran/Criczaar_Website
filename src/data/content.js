import {
  Users, Radio, Shield, Gavel, UserPlus, MonitorPlay, Trophy, CalendarDays,
} from 'lucide-react';

/* ───────────────────────── Navigation ───────────────────────── */
export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'features', label: 'Features' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'live-auction', label: 'Live Demo' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

/* ─────────── Contact details: leave empty until you have real ones ───────────
   Empty values render as clearly-marked placeholders. Fill in to go live.      */
export const CONTACT = {
  email: 'Criczaarofficial@gmail.com',
  phone: '0781415356',
  location: 'Jaffna, Sri Lanka',
  socials: [
    { name: 'Facebook', url: '' },
    { name: 'Instagram', url: '' },
    { name: 'YouTube', url: '' },
    { name: 'WhatsApp', url: '' },
  ],
};

/* ───────────────────────── Features (all backed by the existing app) ───────── */
export const FEATURES = [
  { id: 'live', icon: Radio, title: 'Real-Time Live Auction', size: 'lg', accent: 'gold',
    desc: 'Bids, timers, pauses, and hammer calls sync across every screen in real time.' },
  { id: 'bidding', icon: Gavel, title: 'Intelligent Bidding System', size: 'md', accent: 'volt',
    desc: 'Custom base prices, increments, purse guards, and bid bonus tiers.' },
  { id: 'players', icon: Users, title: 'Smart Player Management', size: 'sm', accent: 'volt',
    desc: 'Manage player profiles, photos, styles, and base prices—or export a PDF logbook.' },
  { id: 'teams', icon: Shield, title: 'Team Management', size: 'sm', accent: 'gold',
    desc: 'Up to 10 teams with custom branding, purses, squad caps, and private bidding links.' },
  { id: 'register', icon: UserPlus, title: 'Player Registration', size: 'sm', accent: 'volt',
    desc: 'One shareable link for player sign-ups with one-click pool approval.' },
  { id: 'display', icon: MonitorPlay, title: 'Live Auction Display', size: 'sm', accent: 'gold',
    desc: 'Hall projector view and public spectator feed with live bids and team purses.' },
  { id: 'results', icon: Trophy, title: 'Auction Results', size: 'sm', accent: 'volt',
    desc: 'Instant final squads, top sellers, unsold lists, and downloadable squad cards.' },
  { id: 'tournament', icon: CalendarDays, title: 'Tournament Management', size: 'sm', accent: 'gold',
    desc: 'Run multiple auctions, schedule rounds, track retentions, and re-auction unsold lots.' },
];

/* ───────────────────────── How it works ───────────────────────── */
export const STEPS = [
  { title: 'Create Your Tournament',
    desc: 'Set your tournament name, logo, base price, increment, timer, and bonus tiers once.',
    points: ['Name & logo', 'Shareable room code', 'Custom bid bonus tiers'] },
  { title: 'Register Players',
    desc: 'Add players directly or share a sign-up link and approve entries in one click.',
    points: ['Self-registration with photo', 'One-click approve or reject', 'Batting & bowling styles'] },
  { title: 'Organize Your Auction',
    desc: 'Configure team purses, spin the wheel for mystery lots, and open live bidding.',
    points: ['Spin wheel mystery lots', 'Private team bidding links', 'Pause, resume & second round'] },
  { title: 'Build Your Winning Teams',
    desc: 'Review final squads, top sellers, and share downloadable squad cards instantly.',
    points: ['Squads & top sellers', 'Downloadable squad cards', 'Printable PDF logbook'] },
];

/* ───────────────────────── Counters (facts from the product) ───────────────── */
export const STATS = [
  { value: 10, suffix: '', label: 'teams per auction' },
  { value: 30, suffix: 's', label: 'default bid timer' },
  { value: 11, suffix: '', label: 'default squad slots' },
  { value: 4, suffix: '', label: 'live synced screens' },
];

/* ───────────────────────── Pricing ────────────────────────────────────────── */
export const PRICING_NOTE = '';
export const PLANS = [
  { id: 'starter', name: 'Starter', tag: 'Entry package',
    blurb: 'For small cricket clubs and single auctions',
    originalPrice: 'Rs. 9,900', price: 'Rs. 7,920', offer: '20% OFF', unit: 'per tournament', featured: false,
    items: [
      { t: '1 tournament auction' },
      { t: 'Up to 6 teams' },
      { t: 'Up to 100 players' },
      { t: 'Live player auction and bidding' },
      { t: 'Player and team management' },
      { t: 'Public live spectator page' },
      { t: 'Auction results and squad cards' },
      { t: 'Standard support' },
    ] },
  { id: 'professional', name: 'Professional', tag: 'Recommended · Most popular',
    blurb: 'For leagues and professional tournament organisers',
    originalPrice: 'Rs. 12,900', price: 'Rs. 10,320', offer: '20% OFF', unit: 'per tournament', featured: true,
    items: [
      { t: '1 tournament auction' },
      { t: 'Up to 10 teams' },
      { t: 'Up to 300 players' },
      { t: 'Everything in Starter' },
      { t: 'Private team bidding links and access codes' },
      { t: 'Projector display screen' },
      { t: 'Online player registration requests' },
      { t: 'Player approval management' },
      { t: 'Player retention and second auction round' },
      { t: 'Player logbook PDF' },
      { t: 'Team squad posters' },
      { t: 'Priority event-day support' },
    ] },
  { id: 'enterprise', name: 'Enterprise', tag: 'Custom solution',
    blurb: 'For cricket associations and large tournament organisers',
    originalPrice: 'Rs. 20,900', price: 'From Rs. 16,720', offer: '20% OFF', unit: 'custom package', featured: false,
    items: [
      { t: 'Multiple tournament management' },
      { t: 'Custom team and auction configurations' },
      { t: 'Advanced event setup' },
      { t: 'Custom branding options' },
      { t: 'Dedicated onboarding and training' },
      { t: 'Priority technical support' },
      { t: 'Custom feature requirements' },
      { t: 'Dedicated event assistance' },
    ] },
];

/* ───────────────────────── Request form options ───────────────────────── */
export const SERVICES = [
  'Auction setup and configuration',
  'Live auction hosting support',
  'Projector / big-screen display',
  'Player registration link',
  'Team bidding links',
  'Results and squad cards',
  'Player logbook (PDF)',
  'Training and onboarding',
];

/* ───────────────────────── Demonstration auction data (fictional) ──────────── */
export const DEMO_TEAMS = [
  { id: 't1', name: 'Harbour Hawks', short: 'HH', color: '#4D8DFF' },
  { id: 't2', name: 'Royal Strikers', short: 'RS', color: '#F5A623' },
  { id: 't3', name: 'Northern Titans', short: 'NT', color: '#38D39F' },
  { id: 't4', name: 'Gale Force XI', short: 'GF', color: '#B58CFF' },
];
export const DEMO_PURSE = 30;
export const DEMO_PLAYERS = [
  { name: 'Kavin Dias', role: 'All-rounder', bat: 'Right-hand Bat', bowl: 'Right-arm Medium', club: 'Harbour CC', base: 2.0, worth: 9 },
  { name: 'Rohan Varma', role: 'Batsman', bat: 'Left-hand Bat', bowl: 'N/A', club: 'Lakeside CC', base: 1.5, worth: 7 },
  { name: 'Imran Sheikh', role: 'Bowler', bat: 'Right-hand Bat', bowl: 'Right-arm Fast', club: 'Northgate CC', base: 1.5, worth: 8 },
  { name: 'Dilan Fernando', role: 'Wicket-keeper', bat: 'Right-hand Bat', bowl: 'N/A', club: 'Coastal CC', base: 1.0, worth: 5.5 },
  { name: 'Arjun Nair', role: 'Bowler', bat: 'Left-hand Bat', bowl: 'Left-arm Orthodox', club: 'Hillview CC', base: 1.0, worth: 0 },
];
