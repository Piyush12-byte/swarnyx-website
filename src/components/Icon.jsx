import {
  Users, Building2, UserSearch, HardHat, Truck, FileCheck2, Wrench, Warehouse, Factory, Building,
  ShoppingBag, ShieldCheck, Gauge, BadgeCheck, SlidersHorizontal, Network, Handshake, Package,
  Forklift, ClipboardList, Monitor, Circle,
} from 'lucide-react'

const map = {
  Users, Building2, UserSearch, HardHat, Truck, FileCheck2, Wrench, Warehouse, Factory, Building,
  ShoppingBag, ShieldCheck, Gauge, BadgeCheck, SlidersHorizontal, Network, Handshake, Package,
  Forklift, ClipboardList, Monitor,
}

/** Renders a lucide icon by name (names used in src/data/content.js). */
export default function Icon({ name, ...props }) {
  const C = map[name] || Circle
  return <C aria-hidden="true" strokeWidth={1.6} {...props} />
}
