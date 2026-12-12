export const PROJECT_CATEGORIES = [
  'All Projects',
  'Architecture',
  'Interior',
  'Exterior',
  '3D Modeling',
  'Environment',
];

/**
 * Portfolio Projects Registry
 *
 * Replace each slot with Piyush Gawade's actual artwork renders and confirmed details.
 * Drop image files into `frontend/public/renders/` and set `coverImage`, `finalRenders`,
 * and `breakdownImages` paths (e.g. '/renders/residential-exterior-01.jpg').
 * Leave `software` empty (`[]`) unless the exact tools used for that piece are confirmed.
 */
export const PROJECTS = [
  {
    id: 'architecture-showcase-slot',
    title: 'Architectural Visualization — Project 01',
    category: 'Architecture',
    isPlaceholderSlot: true,
    coverImage: null,
    motif: 'arch-pavilion',
    palette: ['#EBA487', '#F1DBA0', '#F5A039', '#DE6828'],
    software: [],
    overview:
      'Awaiting Piyush Gawade’s actual architectural visualization project overview and final render assets.',
    creativeObjective:
      'Add the confirmed architectural brief, spatial goals, and target mood for this project.',
    modelingProcess:
      'Document the architectural modeling workflow, CAD/reference blockout, and structural detailing.',
    materialTexturing:
      'Specify confirmed surface materials, PBR maps, and weathering details used in the scene.',
    lightingSetup:
      'Describe the daylighting, golden-hour sun angle, or interior-exterior lighting balance.',
    finalRenders: [],
    breakdownImages: [],
  },
  {
    id: 'interior-showcase-slot',
    title: 'Interior Visualization — Project 02',
    category: 'Interior',
    isPlaceholderSlot: true,
    coverImage: null,
    motif: 'brutalist-atrium',
    palette: ['#F1DBA0', '#EBA487', '#DE6828', '#13110F'],
    software: [],
    overview:
      'Awaiting Piyush Gawade’s actual interior visualization project overview and final render assets.',
    creativeObjective:
      'Add the confirmed interior design mood, camera framing, and storytelling objective.',
    modelingProcess:
      'Document furniture, architectural millwork, and interior prop modeling details.',
    materialTexturing:
      'Specify wood, fabric, stone, metal, and glass material setups once confirmed.',
    lightingSetup:
      'Describe window portals, practical fixtures, and indirect bounce lighting.',
    finalRenders: [],
    breakdownImages: [],
  },
  {
    id: 'exterior-showcase-slot',
    title: 'Residential Exterior — Project 03',
    category: 'Exterior',
    isPlaceholderSlot: true,
    coverImage: null,
    motif: 'arch-pavilion',
    palette: ['#F5A039', '#F1DBA0', '#DE6828', '#1A1411'],
    software: [],
    overview:
      'Awaiting Piyush Gawade’s actual residential exterior visualization overview and final render assets.',
    creativeObjective:
      'Add the confirmed property visualization goals, curb appeal, and atmospheric direction.',
    modelingProcess:
      'Document house facade, roofing, glazing, and exterior architectural asset modeling.',
    materialTexturing:
      'Specify exterior plaster, brick, timber, concrete, and driveway surface details.',
    lightingSetup:
      'Describe sun/sky rig, warm interior window glow, and dusk/daylight setup.',
    finalRenders: [],
    breakdownImages: [],
  },
  {
    id: 'modeling-showcase-slot',
    title: '3D Modeling Study — Project 04',
    category: '3D Modeling',
    isPlaceholderSlot: true,
    coverImage: null,
    motif: 'mechanical-calibre',
    palette: ['#F5A039', '#F1DBA0', '#DE6828', '#0F0D0B'],
    software: [],
    overview:
      'Awaiting Piyush Gawade’s actual 3D modeling asset overview and turntable/wireframe renders.',
    creativeObjective:
      'Add the confirmed hard-surface or architectural asset modeling objective.',
    modelingProcess:
      'Document topology, edge flow, beveling, and UV unwrapping approach.',
    materialTexturing:
      'Specify confirmed shader and surface texture details.',
    lightingSetup:
      'Describe studio presentation or clay/wireframe lookdev lighting.',
    finalRenders: [],
    breakdownImages: [],
  },
  {
    id: 'environment-showcase-slot',
    title: 'Outdoor Environment — Project 05',
    category: 'Environment',
    isPlaceholderSlot: true,
    coverImage: null,
    motif: 'monolith-canyon',
    palette: ['#DE6828', '#F5A039', '#F1DBA0', '#2A1D17'],
    software: [],
    overview:
      'Awaiting Piyush Gawade’s actual outdoor environment design overview and final render assets.',
    creativeObjective:
      'Add the confirmed hardscape, softscape, terrain, and atmospheric storytelling goals.',
    modelingProcess:
      'Document terrain sculpting, pathway/hardscape construction, and foliage placement.',
    materialTexturing:
      'Specify ground, stone, water, and foliage material workflows once confirmed.',
    lightingSetup:
      'Describe sky atmosphere, directional sun, and volumetric depth.',
    finalRenders: [],
    breakdownImages: [],
  },
];
