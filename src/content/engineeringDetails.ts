// Detail shown on the Engineering Services page, one block per area.
export const PRODUCT = [
  { title: 'Concept Development & Advanced Engineering', desc: 'Model theme development, criteria definition, feasibility studies, architecture layouts, and packaging design.' },
  { title: 'Re-engineering & Reverse Engineering', desc: 'Scanning, rebuilding old designs, comparing with others and redesigning parts to work better and last longer.' },
  { title: 'Detail Engineering', desc: 'Production-ready parametric 3D assemblies across plastics, sheet metal, castings, and machined components.' },
  { title: 'CAD', desc: 'Multi-CAD modelling, surfacing, assembly management across CATIA, NX, Creo, and SolidWorks.' },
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


// The Engineering page is about CAD work only. (The enquiry form keeps the full service list in engineering.ts.)
export const CAD_CAPABILITIES = [
  { title: 'CAD design and modelling', items: ['CAD modelling and detailing', 'Packaging in plastics and sheet metal', 'DFM, DFX and FMEA studies', 'Design automation'] },
  { title: 'CAE analysis and validation', items: ['Linear and non-linear structural analysis', 'Thermal and electromechanical coupled analysis', 'CFD, multi-body dynamics and kinematics', 'Lightweighting and performance optimization'] },
  { title: 'CAD / CAM for manufacturing', items: ['Tool and mold design', 'NC and CNC programming', 'Virtual manufacturing and facility layout', 'Prototyping and manufacturing support'] },
  { title: 'Routing and system design', items: ['Harness layout design', 'Mechanical and electrical routing', 'Plumbing and tubing', 'System integration and validation'] },
  { title: 'CAD data and PLM', items: ['PLM implementation, integration and operations', 'PLM enhancement and maintenance', 'CAD application development'] },
] as const

export const CAD_SERVICES = [
  { title: '3D part modelling', desc: 'Parametric solid models that are clean and easy to edit.' },
  { title: 'Surface modelling', desc: 'Smooth surfaces for trims, body panels and styled parts.' },
  { title: '2D drafting and detailing', desc: 'Manufacturing drawings with views, sections, dimensions and notes.' },
  { title: 'Assembly modelling', desc: 'Full product assemblies with joints, clearance and interference checks.' },
  { title: 'Reverse engineering', desc: 'CAD models rebuilt from scan data, samples or old drawings.' },
  { title: 'GD&T and MBD', desc: 'Tolerances and product information added to drawings and 3D models.' },
  { title: 'Sheet metal and flat patterns', desc: 'Bends, reliefs and developed blanks ready for cutting.' },
  { title: 'CAD checking', desc: 'Model, drawing and standards review before release.' },
  { title: 'Design automation', desc: 'Templates and scripts that cut repeated CAD work.' },
] as const

export const DELIVERABLES = [
  { title: '3D CAD models', desc: 'Native files for CATIA, NX, Creo or SolidWorks.' },
  { title: 'Neutral files', desc: 'STEP and IGES files that open in other CAD systems.' },
  { title: 'Production drawings', desc: '2D drawings with GD&T, ready for the shop floor.' },
  { title: 'Parts lists', desc: 'Bill of Materials and part data for purchase and planning.' },
  { title: 'Exploded views', desc: 'Assembly graphics for manuals and service.' },
  { title: 'Technical manuals', desc: 'Part manuals and publications made from your CAD data.' },
] as const
