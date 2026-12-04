export const ZONES = [
  {
    id: 'desk',
    index: '01',
    name: 'Escritorio',
    label: '01 // ESTACIÓN DE CÓDIGO',
    x: -15,
    cameraPos: { x: -15, y: 2.35, z: 7.4 },
    lookAt: { x: -15, y: 1.35, z: 0 }
  },
  {
    id: 'trophies',
    index: '02',
    name: 'Trofeos',
    label: '02 // GALERÍA DE TROFEOS',
    x: -5,
    cameraPos: { x: -5, y: 2.35, z: 7.4 },
    lookAt: { x: -5, y: 1.4, z: 0 }
  },
  {
    id: 'skills',
    index: '03',
    name: 'Habilidades',
    label: '03 // NÚCLEO DE HABILIDADES',
    x: 5,
    cameraPos: { x: 5, y: 2.45, z: 7.8 },
    lookAt: { x: 5, y: 1.65, z: 0 }
  },
  {
    id: 'studies',
    index: '04',
    name: 'Estudios',
    label: '04 // ARCHIVO DE ESTUDIOS & COMUNIDAD',
    x: 15,
    cameraPos: { x: 15, y: 2.45, z: 7.6 },
    lookAt: { x: 15, y: 1.5, z: 0 }
  }
];

export const PROFILE_DATA = {
  desk: {
    badge: 'ZONA 01 // ESTACIÓN DE MANDO',
    title: 'EliArroyo — Dev & Mentor Espacial',
    subtitle: 'Comunidad de Aprendizaje Educativa',
    description:
      'Bienvenido a mi oficina orbital. Desde este escritorio construyo experiencias web interactivas, arquitecturas modernas y guío a estudiantes en nuestra comunidad de aprendizaje colaborativo.',
    stats: [
      { label: 'Rol Principal', value: 'Software Dev & Educador' },
      { label: 'Misión', value: 'Aprender creando proyectos reales' },
      { label: 'Estado', value: 'En órbita • Programando en vivo' }
    ],
    tags: ['Marca Personal', 'Mentoría Tech', 'Educación Interactiva', 'Open Learning']
  },
  monitors: {
    badge: 'TELEMETRÍA EN VIVO',
    title: 'Pantallas Holográficas de Código',
    subtitle: 'Flujo de trabajo & Comunidad Educativa',
    description:
      'Tres monitores curvos conectados al núcleo de la estación: código en tiempo real, métricas de sesiones educativas y grafo de contribuciones de la comunidad.',
    stats: [
      { label: 'Editor Principal', value: 'TypeScript / Three.js / WebGL' },
      { label: 'Comunidad Activa', value: 'Talleres semanales & retos' },
      { label: 'Repositorio', value: 'GitHub • EliArroyo' }
    ],
    tags: ['Live Coding', 'Code Reviews', 'Retos Semanales', 'Git & GitHub']
  }
};

export const TROPHIES_DATA = [
  {
    id: 'trophy-hackathon',
    badge: 'TROFEO 01 // INNOVACIÓN',
    title: 'Copa Orbital de Hackathones',
    subtitle: '1er Lugar • Soluciones Educativas',
    description:
      'Reconocimiento obtenido por liderar el desarrollo de plataformas interactivas orientadas al aprendizaje práctico y visual en tiempo récord.',
    stats: [
      { label: 'Categoría', value: 'EdTech & Experiencias 3D' },
      { label: 'Impacto', value: 'Prototipo funcional en 48h' }
    ],
    tags: ['Innovación', 'Trabajo en Equipo', 'EdTech'],
    color: 0xfbbf24,
    shape: 'cup'
  },
  {
    id: 'trophy-mentor',
    badge: 'TROFEO 02 // COMUNIDAD',
    title: 'Estrella de Mentoría Educativa',
    subtitle: 'Líder de Comunidad de Aprendizaje',
    description:
      'Galardón simbólico por acompañar a decenas de estudiantes desde sus primeras líneas de código hasta el despliegue de sus propios proyectos.',
    stats: [
      { label: 'Sesiones', value: '+120 mentorías y talleres' },
      { label: 'Enfoque', value: 'Aprender haciendo' }
    ],
    tags: ['Mentoría', 'Comunidad', 'Liderazgo'],
    color: 0x00f0ff,
    shape: 'star'
  },
  {
    id: 'trophy-opensource',
    badge: 'TROFEO 03 // CÓDIGO ABIERTO',
    title: 'Prisma Open Source',
    subtitle: 'Contribuciones & Proyectos Públicos',
    description:
      'Premio a la constancia compartiendo código, plantillas educativas y recursos abiertos para acelerar el aprendizaje de otros desarrolladores.',
    stats: [
      { label: 'Filosofía', value: 'Conocimiento libre y documentado' },
      { label: 'Ecosistema', value: 'Web, APIs & Herramientas' }
    ],
    tags: ['Open Source', 'GitHub', 'Documentación'],
    color: 0x8b5cf6,
    shape: 'prism'
  },
  {
    id: 'trophy-architecture',
    badge: 'TROFEO 04 // EXCELENCIA TÉCNICA',
    title: 'Anillo de Arquitectura Web',
    subtitle: 'Diseño de Sistemas Escalables',
    description:
      'Distinción por construir aplicaciones limpias, modulares y de alto rendimiento, aplicando buenas prácticas desde el frontend hasta la nube.',
    stats: [
      { label: 'Estándar', value: 'Código limpio y mantenible' },
      { label: 'Rendimiento', value: '60 FPS en experiencias 3D' }
    ],
    tags: ['Arquitectura', 'Performance', 'Clean Code'],
    color: 0xec4899,
    shape: 'ring'
  }
];

export const SKILLS_DATA = [
  {
    id: 'skill-js',
    short: 'JS / TS',
    badge: 'HABILIDAD // CORE WEB',
    title: 'JavaScript & TypeScript',
    subtitle: 'Nivel: Avanzado • Lenguaje Principal',
    description:
      'Dominio de JavaScript moderno (ES6+) y TypeScript para construir aplicaciones web robustas, tipadas y reactivas.',
    stats: [
      { label: 'Dominio', value: '95%' },
      { label: 'Uso en comunidad', value: 'Fundamentos y proyectos reales' }
    ],
    tags: ['ES6+', 'TypeScript', 'Async', 'APIs'],
    color: '#fbbf24'
  },
  {
    id: 'skill-3d',
    short: 'THREE.JS',
    badge: 'HABILIDAD // GRÁFICOS 3D',
    title: 'Three.js & WebGL Interactivo',
    subtitle: 'Nivel: Avanzado • Experiencias Inmersivas',
    description:
      'Creación de escenas 3D en el navegador, iluminación espacial, shaders procedurales, raycasting e interfaces fuera de lo común.',
    stats: [
      { label: 'Dominio', value: '90%' },
      { label: 'Especialidad', value: 'Portafolios y laboratorios 3D' }
    ],
    tags: ['Three.js', 'WebGL', 'Canvas2D', 'Animación'],
    color: '#00f0ff'
  },
  {
    id: 'skill-frontend',
    short: 'FRONTEND',
    badge: 'HABILIDAD // INTERFACES',
    title: 'HTML5, CSS3 & Frameworks UI',
    subtitle: 'Nivel: Avanzado • Diseño Futurista',
    description:
      'Diseño de interfaces responsivas, glassmorphism, microinteracciones y arquitectura de componentes centrada en el usuario.',
    stats: [
      { label: 'Dominio', value: '94%' },
      { label: 'Enfoque', value: 'UX visual sin fricción' }
    ],
    tags: ['React', 'CSS Moderno', 'UI/UX', 'Accesibilidad'],
    color: '#38bdf8'
  },
  {
    id: 'skill-backend',
    short: 'BACKEND',
    badge: 'HABILIDAD // SERVIDORES & IA',
    title: 'Node.js, Python & APIs',
    subtitle: 'Nivel: Sólido • Lógica y Datos',
    description:
      'Desarrollo de servicios backend, automatizaciones, bases de datos e integración de modelos de inteligencia artificial en productos educativos.',
    stats: [
      { label: 'Dominio', value: '86%' },
      { label: 'Stack', value: 'REST, Python, SQL/NoSQL' }
    ],
    tags: ['Node.js', 'Python', 'APIs REST', 'IA Aplicada'],
    color: '#8b5cf6'
  },
  {
    id: 'skill-git',
    short: 'GIT / OPS',
    badge: 'HABILIDAD // FLUJO PRO',
    title: 'Git, GitHub & Despliegue',
    subtitle: 'Nivel: Avanzado • Colaboración',
    description:
      'Control de versiones, flujos de trabajo en equipo, Pull Requests, GitHub Pages y automatización de despliegues.',
    stats: [
      { label: 'Dominio', value: '92%' },
      { label: 'En comunidad', value: 'Revisión de código guiada' }
    ],
    tags: ['Git', 'GitHub', 'CI/CD', 'Deploy'],
    color: '#f97316'
  },
  {
    id: 'skill-mentor',
    short: 'MENTORÍA',
    badge: 'HABILIDAD // EDUCACIÓN',
    title: 'Pedagogía Tech & Comunidad',
    subtitle: 'Nivel: Experto • Marca Personal',
    description:
      'Capacidad para traducir conceptos complejos de programación en retos visuales, dinámicos y accesibles para toda la comunidad.',
    stats: [
      { label: 'Dominio', value: '98%' },
      { label: 'Formato', value: 'Talleres en vivo y proyectos' }
    ],
    tags: ['Didáctica', 'Storytelling', 'Comunidad', 'Mentoría'],
    color: '#ec4899'
  }
];

export const STUDIES_DATA = [
  {
    id: 'study-engineering',
    short: 'INGENIERÍA\n& SOFTWARE',
    badge: 'ESTUDIO 01 // BASE ACADÉMICA',
    title: 'Ingeniería y Desarrollo de Software',
    subtitle: 'Fundamentos sólidos de computación',
    description:
      'Formación estructurada en algoritmos, estructuras de datos, arquitectura de software, bases de datos y metodologías ágiles.',
    stats: [
      { label: 'Enfoque', value: 'Resolución de problemas complejos' },
      { label: 'Aplicación', value: 'Sistemas escalables y limpios' }
    ],
    tags: ['Algoritmos', 'Arquitectura', 'Bases de Datos'],
    color: 0x00f0ff
  },
  {
    id: 'study-web3d',
    short: 'ARQUITECTURA\nWEB & 3D',
    badge: 'ESTUDIO 02 // ESPECIALIZACIÓN',
    title: 'Especialización en Web Creativa & 3D',
    subtitle: 'Gráficos en tiempo real en el navegador',
    description:
      'Estudio profundo de gráficos por computadora, matemáticas 3D, iluminación física (PBR), optimización de escenas y diseño espacial.',
    stats: [
      { label: 'Tecnologías', value: 'WebGL, Three.js, Shaders' },
      { label: 'Resultado', value: 'Experiencias memorables sin texto plano' }
    ],
    tags: ['WebGL', 'Three.js', 'Diseño Espacial'],
    color: 0x8b5cf6
  },
  {
    id: 'study-education',
    short: 'PEDAGOGÍA\nDIGITAL',
    badge: 'ESTUDIO 03 // COMUNIDAD EDUCATIVA',
    title: 'Educación Digital y Aprendizaje Activo',
    subtitle: 'Metodologías para comunidades tech',
    description:
      'Formación en diseño instruccional, aprendizaje basado en proyectos (ABP) y facilitación de comunidades de aprendizaje colaborativo.',
    stats: [
      { label: 'Modelo', value: 'Aprender construyendo en comunidad' },
      { label: 'Impacto', value: 'Mayor retención y motivación' }
    ],
    tags: ['EdTech', 'ABP', 'Facilitación'],
    color: 0xec4899
  }
];

export const COMMUNITY_GLOBE_DATA = {
  badge: 'COMUNIDAD // RED DE APRENDIZAJE',
  title: 'Comunidad Educativa Orbital',
  subtitle: 'Conectando estudiantes y creadores',
  description:
    'Este globo holográfico representa nuestra comunidad de aprendizaje: un espacio donde compartimos conocimiento, resolvemos dudas en vivo y construimos proyectos reales juntos.',
  stats: [
    { label: 'Dinámica', value: 'Retos semanales + Feedback' },
    { label: 'Filosofía', value: 'Nadie aprende solo en el espacio' }
  ],
  tags: ['Comunidad', 'Networking', 'Aprendizaje Continuo']
};
