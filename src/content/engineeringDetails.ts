// Detail shown on the Engineering Services page, one block per area.
export const PRODUCT = [
  { title: 'Concept Development & Advanced Engineering', desc: 'Model theme development, criteria definition, feasibility studies, architecture layouts, and packaging design.' },
  { title: 'Re-engineering & Reverse Engineering', desc: 'Scanning, rebuilding old designs, comparing with others and redesigning parts to work better and last longer.' },
  { title: 'Detail Engineering', desc: 'Production-ready parametric 3D assemblies across plastics, sheet metal, castings, and machined components.' },
  { title: 'CAD', desc: 'Multi-CAD modelling, surfacing, assembly management, and platform conversion across CATIA, NX, Creo, and SolidWorks.' },
  { title: 'CAE Analysis', desc: 'Linear and non-linear structural FEA, thermal coupled analysis, CFD, multi-body dynamics, and fatigue validation.' },
  { title: 'Value Engineering / Value Analysis', desc: 'Planned cost cutting, better material use, lighter parts and easier manufacturing (VAVE).' },
  { title: 'Drawing Creation', desc: 'Production drawings, BOMs, exploded views, engineering graphics, and part data management.' },
  { title: 'Dimensional Management', desc: 'GD&T specification, tolerance stack-up analysis, datum strategy, and launch-readiness quality control.' },
] as const

export const DISCIPLINES = [
  { title: 'Castings and Forgings', desc: 'Draft angles, fillets, core design, and machining allowances for cast/forged components.' },
  { title: 'Mechanical Structures', desc: 'Weldments, chassis frames, booms, brackets, and load-bearing assemblies.' },
  { title: 'Electrical Schematics', desc: 'Control circuits, power distribution diagrams, and cross-referenced schematics.' },
  { title: 'Assemblies', desc: 'Top-down parametric assemblies, kinematic joints, BOMs, and clearance studies.' },
  { title: 'Sheetmetal', desc: 'Enclosures, cab panels, brackets, bend tables, and laser/punch flat patterns.' },
  { title: 'Electrical Harnesses', desc: '3D routing, connector selection, splice tables, and formboard drawings.' },
  { title: 'Tooling', desc: 'Jigs, fixtures, gauges, press tools, and production-floor support tooling.' },
  { title: 'Hydraulics', desc: 'Manifold routing, cylinders, valves, rigid tubes, flexible hoses, and integration.' },
  { title: 'Plastics', desc: 'Interior/exterior trims, snap-fits, ribs, bosses, and DFM wall-thickness checks.' },
] as const

export const DESIGN_ITEMS = [
  'Concept development',
  'Component layout',
  '3D modeling',
  '2D drafting',
  'Model Based Definition (MBD)',
  'Bill of Materials (BOM)',
  'Tolerance analysis',
] as const

export const CHECKING_ITEMS = [
  'Engineering design checking',
  'Drafting review',
  'Assembly check',
  'Interference validation',
  'GD&T verification',
  'Drafting checking',
  '3D model checking',
  'Product view validation',
] as const

export const CONVERSION = [
  {
    title: 'Engineering Data Conversions',
    desc: 'Turn old 2D drawings, scans, PDFs and common file types into editable 3D models and linked drawings.',
    items: ['2D-to-3D parametric rebuild', 'Paper / TIFF / PDF digitization', 'Associative BOM & drawing updates'],
  },
  {
    title: 'Legacy Migration',
    desc: 'Move full assemblies and old CAD libraries from one CAD/PLM software to another without losing the design logic.',
    items: ['Cross-CAD platform migration', 'Design history and rules are kept', 'Ready to load into PLM'],
  },
  {
    title: 'Data Clean-up',
    desc: 'Fix duplicates, broken links, missing details and shape errors so your team works from one clean set of files.',
    items: ['Geometry healing & standardization', 'Layer, title-block & BOM cleanup', 'Duplicate & revision deduplication'],
  },
] as const

export const SOURCES = ['2D Paper / PDF / TIFF', 'AutoCAD DWG / DXF', 'Legacy IGES / STEP', 'CATIA V4', 'Older CAD Versions'] as const
export const TARGETS = ['CATIA V5 / 3DEXPERIENCE', 'Siemens NX', 'PTC Creo', 'SolidWorks', 'Teamcenter PLM'] as const

export const WORKFLOW = [
  { label: 'Stage 01', title: 'Audit & Indexing', summary: 'List old drawings, part counts, CAD versions, size limits and target standards.' },
  { label: 'Stage 02', title: 'Parametric Rebuild', summary: 'Rebuild clean, editable 3D models that keep the design logic.' },
  { label: 'Stage 03', title: 'Validation & QA', summary: 'Compare, check weight and size, review GD&T and find parts that clash.' },
  { label: 'Stage 04', title: 'Clean Delivery', summary: 'Give you checked CAD models, 2D drawings, STEP files and parts list data.' },
] as const
