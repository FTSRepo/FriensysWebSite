import {
  GraduationCap, School, Smartphone, AlertTriangle,
  CalendarClock, Gift, Store, Users, CheckCircle,
  Sparkles, Wallet, Brain, Code2, RefreshCw, Compass,
  ShoppingBag, HeartPulse, Factory, Gauge, Search,
  FlaskConical, Rocket, Repeat, Workflow,
  AtSign, Building2, Landmark, MessageSquare,
  LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const iconMap: Record<string, ComponentType<LucideProps>> = {
  GraduationCap, School, Smartphone, AlertTriangle,
  CalendarClock, Gift, Store, Users, CheckCircle,
  Sparkles, Wallet, Brain, Code2, RefreshCw, Compass,
  ShoppingBag, HeartPulse, Factory, Gauge, Search,
  FlaskConical, Rocket, Repeat, Workflow,
  AtSign, Building2, Landmark, MessageSquare,
};

interface DynIconProps extends LucideProps {
  name: string;
}

export function DynIcon({ name, ...props }: DynIconProps) {
  const Icon = iconMap[name] ?? CheckCircle;
  return <Icon {...props} />;
}
