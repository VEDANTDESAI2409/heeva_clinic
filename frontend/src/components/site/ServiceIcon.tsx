'use client';
import {
  Stethoscope, Activity, ShieldCheck, HeartPulse, ClipboardCheck, BedDouble,
  Microscope, HeartHandshake, BookOpen, FlaskConical, Eye, Sprout, Infinity,
  type LucideIcon,
} from 'lucide-react';

const MAP: Record<string, LucideIcon> = {
  Stethoscope, Activity, ShieldCheck, HeartPulse, ClipboardCheck, BedDouble,
  Microscope, HeartHandshake, BookOpen, FlaskConical, Eye, Sprout, Infinity,
};

export default function ServiceIcon({ name, className }: { name?: string; className?: string }) {
  const Icon = MAP[name || ''] || Stethoscope;
  return <Icon className={className} aria-hidden />;
}
