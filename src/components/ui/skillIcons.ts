import {
  Activity, Anchor, AppWindow, Armchair, Atom, BadgeCheck, Blocks, Bot, Box, Braces, Cable, Calculator, Car, ChartColumn, CircuitBoard,
  ClipboardList, Cloud, CloudCog, Coffee, Cog, Cpu, Database, Factory, Fan, FileCode, FlaskConical, Fuel, Gauge, HardDrive, Hash,
  HeartPulse, Layers, Leaf, Monitor, Network, Package, Palette, PenTool, Plane, Radio, Ruler, Server, Shapes, ShieldCheck, ShoppingCart,
  Smartphone, Store, TabletSmartphone, Terminal, TestTube, Waypoints, Workflow, Wrench, Zap, type LucideIcon,
} from 'lucide-react'

const BLUE = '#0057b8', SKY = '#0ea5e9', TEAL = '#0f9f8f', GREEN = '#2e9e44', AMBER = '#e98a00', RED = '#e0393e', PINK = '#d6337c', VIOLET = '#7048e8'

/** Icon and colour for each skill, keyed by its short name. */
export const SKILL_ICONS: Record<string, [LucideIcon, string]> = {
  Harness: [Cable, AMBER], '2D Harn.': [PenTool, VIOLET], 'Ext / Int': [Car, BLUE], Trims: [Armchair, PINK], Design: [Ruler, TEAL], BIW: [Box, RED],
  Mfg: [Factory, BLUE], NPD: [FlaskConical, GREEN], Tooling: [Wrench, AMBER], Medical: [HeartPulse, RED], Schematic: [Waypoints, SKY], XC: [Cable, VIOLET],
  'CAD API': [Braces, TEAL], CAE: [Activity, PINK], PM: [ClipboardList, BLUE], Safety: [ShieldCheck, GREEN], Aero: [Plane, SKY], Sourcing: [ShoppingCart, AMBER],
  Semicon: [Cpu, VIOLET], Offshore: [Anchor, BLUE], 'Oil & Gas': [Fuel, RED], Creo: [Shapes, GREEN], Engine: [Fan, TEAL], Stress: [Gauge, PINK],

  Android: [Smartphone, GREEN], SAP: [Blocks, BLUE], Java: [Coffee, RED], 'Full stack': [Layers, VIOLET], GUI: [Monitor, SKY], Python: [Terminal, BLUE],
  Selenium: [TestTube, GREEN], React: [Atom, SKY], AWS: [Cloud, AMBER], '.NET': [Hash, VIOLET], VMware: [Server, TEAL], Mobile: [Bot, GREEN],
  Azure: [CloudCog, BLUE], QT: [AppWindow, GREEN], Device: [TabletSmartphone, PINK], NetApp: [HardDrive, BLUE], 'UI/UX': [Palette, PINK], WAS: [Network, TEAL],
  POS: [Store, AMBER], Pega: [Workflow, BLUE], Spring: [Leaf, GREEN], 'Java AWS': [Coffee, AMBER], Cloud: [Cloud, SKY], Cameo: [Blocks, RED],
  Terraform: [Blocks, VIOLET], BI: [ChartColumn, TEAL], Teradata: [Database, AMBER],

  'Emb. Test': [Cpu, TEAL], 'C / C++': [FileCode, BLUE], 'V&V': [BadgeCheck, GREEN], MBD: [Shapes, VIOLET], FuSa: [ShieldCheck, RED], MATLAB: [Calculator, AMBER],
  System: [Network, SKY], Package: [Package, PINK], Unit: [TestTube, VIOLET], Power: [Zap, AMBER], PCB: [CircuitBoard, GREEN], Analog: [Activity, BLUE],
  'Auto Test': [Bot, TEAL], Hardware: [HardDrive, RED], Firmware: [Cpu, BLUE], ECU: [Cog, AMBER], 'SIL / MIL': [Monitor, VIOLET], HIL: [Gauge, GREEN],
  'EE Arch': [Waypoints, PINK], AUTOSAR: [Car, TEAL], Vehicle: [Car, RED], 'FW Valid.': [Radio, SKY],
}

export const skillIcon = (short: string): [LucideIcon, string] => SKILL_ICONS[short] ?? [Cog, BLUE]
