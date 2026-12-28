import {
  Bot,
  Brain,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  HeartPulse,
  Landmark,
  Layers,
  Lightbulb,
  Network,
  Palette,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sprout,
  Truck,
} from '@lucide/vue'

const iconMap = {
  Brain,
  Code2,
  Smartphone,
  Bot,
  Cloud,
  Database,
  ShieldCheck,
  Palette,
  RefreshCw,
  CheckCircle2,
  HeartPulse,
  Sprout,
  Truck,
  Landmark,
  Lightbulb,
  Layers,
  Rocket,
  BrainCircuit,
  Network,
}

export function getIconComponent(name) {
  return iconMap[name] || Code2
}
