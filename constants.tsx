
import React from 'react';
import { 
  Zap, 
  Cpu, 
  Settings, 
  Network, 
  Building2, 
  Rocket, 
  Palette, 
  Users,
  MessageSquare,
  TrendingUp,
  Search,
  Activity,
  Layers,
  Layout
} from 'lucide-react';
import { NavItem, BuildCard, AudiencePanel, UseCase } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Developers', href: '#developers' },
  { label: 'Company', href: '#company' },
  { label: 'Resources', href: '#resources' },
];

export const BUILD_CARDS: BuildCard[] = [
  {
    id: 1,
    title: 'AI Automation',
    description: 'We replace manual processes with adaptive AI workflows that eliminate repetitive tasks.',
    icon: <Zap className="w-6 h-6 text-solnx-cyan" />,
  },
  {
    id: 2,
    title: 'Agentic AI Systems',
    description: 'Autonomous AI workers that reason, plan, and collaborate to achieve complex goals.',
    icon: <Cpu className="w-6 h-6 text-solnx-purple" />,
  },
  {
    id: 3,
    title: 'Custom AI Tools',
    description: 'Tailored AI systems and dashboards engineered specifically for your unique business logic.',
    icon: <Settings className="w-6 h-6 text-solnx-blue" />,
  },
  {
    id: 4,
    title: 'AI Infrastructure',
    description: 'The foundation of multi-agent architectures, vector DBs, and orchestration layers.',
    icon: <Network className="w-6 h-6 text-solnx-cyan" />,
  },
];

export const AUDIENCE_PANELS: AudiencePanel[] = [
  {
    title: 'For Businesses',
    description: 'Automate operations, improve decisions, and scale faster with enterprise-grade AI.',
    cta: 'Explore Business Solutions',
    icon: <Building2 className="w-6 h-6" />,
  },
  {
    title: 'For Startups',
    description: 'Launch AI-native products and infrastructure from day one.',
    cta: 'Build With Solnx',
    icon: <Rocket className="w-6 h-6" />,
  },
  {
    title: 'For Creators',
    description: 'Automate content, research, and monetization strategies.',
    cta: 'See Creator Tools',
    icon: <Palette className="w-6 h-6" />,
  },
  {
    title: 'For Teams',
    description: 'Build internal AI copilots that actually work and enhance productivity.',
    cta: 'View Workflows',
    icon: <Users className="w-6 h-6" />,
  },
];

export const USE_CASES: UseCase[] = [
  { title: 'AI Support Agents', icon: <MessageSquare className="w-5 h-5" /> },
  { title: 'Sales Automation', icon: <TrendingUp className="w-5 h-5" /> },
  { title: 'Research Bots', icon: <Search className="w-5 h-5" /> },
  { title: 'Ops Monitoring', icon: <Activity className="w-5 h-5" /> },
  { title: 'Creator Workflows', icon: <Layers className="w-5 h-5" /> },
  { title: 'AI Dashboards', icon: <Layout className="w-5 h-5" /> },
];

export const SolnxLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00A4FF" />
        <stop offset="100%" stopColor="#9B51E0" />
      </linearGradient>
    </defs>
    <path 
      d="M30 20C30 20 70 20 70 40C70 60 30 60 30 80C30 100 70 100 70 100" 
      stroke="url(#logoGradient)" 
      strokeWidth="12" 
      strokeLinecap="round"
    />
    <circle cx="70" cy="20" r="4" fill="#00A4FF" className="animate-pulse">
      <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
    </circle>
  </svg>
);
