import React from 'react';
import {
  BrainCircuit,
  Code2,
  CloudCog,
  Smartphone,
  Layers,
  ShieldCheck,
} from 'lucide-react';

const ICON_MAP = {
  BrainCircuit,
  Code2,
  CloudCog,
  Smartphone,
  Layers,
  ShieldCheck,
};

export function ServiceIcon({ name, className = 'w-6 h-6' }) {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent className={className} />;
}
