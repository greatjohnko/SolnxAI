
// Add React import to fix namespace errors for React.ReactNode
import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface BuildCard {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface AudiencePanel {
  title: string;
  description: string;
  cta: string;
  icon: React.ReactNode;
}

export interface UseCase {
  title: string;
  icon: React.ReactNode;
}