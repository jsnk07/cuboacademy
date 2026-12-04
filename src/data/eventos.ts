// Classes, workshops, bootcamps and hackathons of CUBO+ and CUBO_ai, from the program's records.
// Each entry carries its text in Spanish and English.

import type { Lang } from '../i18n/index.ts';

export type School = 'cuboplus' | 'cuboai';
export type Kind = 'hackathon' | 'bootcamp' | 'taller' | 'clase' | 'demo' | 'graduacion';

export interface Evento {
  id: string;
  school: School;
  kind: Kind;
  /** ISO date of the first day; `end` for events of more than one day. */
  start: string;
  end?: string;
  /** Only the month is known. */
  monthOnly?: boolean;
  title: string;
  by?: string;
  es: string;
  en: string;
  /** Teams or tracks, shown as tags. */
  tags?: string[];
  /** Photo in public/assets/eventos, drawn on a canvas in the school's style. */
  photo?: { file: string; es: string; en: string; tall?: boolean };
}

export const EVENTOS: Evento[] = [
  // ── CUBO_ai · ANIA ──────────────────────────────────────────────
  {
    id: 'ai-in-action', school: 'cuboai', kind: 'hackathon', start: '2026-11-21', end: '2026-11-22',
    title: 'CUBO_ai Hackathon: AI in Action',
    es: 'Dos días para resolver problemas del mundo real integrando modelos de lenguaje, sistemas RAG y agentes autónomos.',
    en: 'Two days to solve real-world problems by putting together language models, RAG systems and autonomous agents.',
    tags: ['LLMs', 'RAG', 'Agents'],
  },
  {
    id: 'game-studio', school: 'cuboai', kind: 'hackathon', start: '2026-11-06', end: '2026-11-07',
    title: 'CUBO_ai Hackathon: The Game Studio',
    es: 'Los equipos crearon videojuegos con IA generativa: personajes, escenarios y mecánicas, hasta llegar con un prototipo jugable al escenario.',
    en: 'Teams built video games with generative AI, from characters and levels to game mechanics, and took a playable prototype to the stage.',
    tags: ['Generative AI', 'Game design', 'Prototype'],
    photo: { file: 'gamestudio-equipo.jpg', es: 'Estudiantes trabajando en sus laptops durante The Game Studio', en: 'Students working on their laptops during The Game Studio' },
  },
  {
    id: 'game-studio-demo', school: 'cuboai', kind: 'demo', start: '2026-11-07',
    title: 'The Game Studio · Demo',
    es: 'Segundo día del hackathon: cada equipo jugó su prototipo en pantalla grande frente al jurado.',
    en: 'Day two of the hackathon: each team played its prototype on the big screen in front of the jury.',
    photo: { file: 'gamestudio-demo.jpg', es: 'Un participante juega el prototipo de su equipo en una pantalla', en: 'A participant plays his team’s prototype on a screen' },
  },
  {
    id: 'claude-bootcamp', school: 'cuboai', kind: 'bootcamp', start: '2026-10-31', end: '2026-11-01',
    title: 'Claude Bootcamp',
    es: 'De usar un asistente a construir con él: aplicaciones, agentes interactivos y flujos que conectan herramientas y ejecutan acciones.',
    en: 'From using an assistant to building with it: apps, interactive agents and workflows that connect tools and take actions.',
  },
  {
    id: 'vibecoding', school: 'cuboai', kind: 'clase', start: '2026-10-29', by: 'Jona',
    title: 'Special lecture: Vibecoding',
    es: 'Cómo usar la IA y el lenguaje natural para llevar una idea a un proyecto de software.',
    en: 'How to use AI and natural language to turn an idea into a software project.',
  },
  {
    id: 'demo-day-challenge', school: 'cuboai', kind: 'demo', start: '2026-10-25',
    title: 'Demo Day · AI Challenge',
    es: 'Los equipos presentaron en vivo el resultado de semanas de trabajo: soluciones reales construidas con inteligencia artificial.',
    en: 'Teams presented live the result of weeks of work: real solutions built with artificial intelligence.',
  },
  {
    id: 'sara-2', school: 'cuboai', kind: 'taller', start: '2026-10-22', by: 'Dr. Manuel Cardona',
    title: 'Workshop CUBO_ai en SARA Robotics · Grupo 2',
    es: 'El segundo grupo de estudiantes conoció la robótica en la práctica, con demostraciones en las instalaciones de SARA Robotics.',
    en: 'The second group of students saw robotics in practice, with demonstrations at SARA Robotics.',
  },
  {
    id: 'openclaw', school: 'cuboai', kind: 'bootcamp', start: '2026-10-16', end: '2026-10-17',
    title: 'OpenClaw Bootcamp',
    es: 'Dos días para construir un proyecto desde cero con IA y automatización: desarrollar, desplegar e integrar, y verlo funcionar en tiempo real.',
    en: 'Two days to build a project from scratch with AI and automation: develop, deploy and integrate, and watch it run in real time.',
  },
  {
    id: 'sara-1', school: 'cuboai', kind: 'taller', start: '2026-10-15', by: 'Dr. Manuel Cardona',
    title: 'Workshop CUBO_ai en SARA Robotics · Grupo 1',
    es: 'Primer grupo en SARA Robotics: nuevas tecnologías, demostraciones con un brazo robótico y cómo se aplica la robótica en la práctica.',
    en: 'First group at SARA Robotics: new technologies, demonstrations with a robotic arm and how robotics is applied in practice.',
    photo: { file: 'sara-robotics.jpg', es: 'Estudiantes de CUBO_ai junto a un brazo robótico en SARA Robotics', en: 'CUBO_ai students next to a robotic arm at SARA Robotics', tall: true },
  },
  {
    id: 'boxlang', school: 'cuboai', kind: 'hackathon', start: '2026-10-10', end: '2026-10-11',
    title: 'BoxLang AI Hackathon',
    es: 'Junto a Ortus Solutions: el primer día, en línea, se presentó BoxLang y su proyecto de IA; el segundo, en persona, los equipos mostraron lo que construyeron.',
    en: 'With Ortus Solutions: on day one, online, BoxLang and its AI project were introduced; on day two, in person, teams showed what they built.',
    tags: ['BoxLang', 'Ortus Solutions'],
  },
  {
    id: 'fluso', school: 'cuboai', kind: 'taller', start: '2026-10-09',
    title: 'Workshop Fluso',
    es: 'Sesión 100 % práctica de IA y automatización: desarrollar, desplegar e integrar soluciones en tiempo real, en equipo.',
    en: 'A fully hands-on AI and automation session: develop, deploy and integrate solutions in real time, as a team.',
  },
  {
    id: 'vision', school: 'cuboai', kind: 'clase', start: '2026-10-08', by: 'Dr. Lovo',
    title: 'Neural Networks and Computer Vision',
    es: 'Cómo una red neuronal procesa una imagen y reconoce objetos, categorías y formas, con una demostración en vivo de detección, clasificación y segmentación.',
    en: 'How a neural network processes an image and recognizes objects, categories and shapes, with a live demo of detection, classification and segmentation.',
  },
  {
    id: 'liderazgo', school: 'cuboai', kind: 'clase', start: '2026-10-08',
    title: 'Liderazgo y adopción responsable de la IA · Jornada 2',
    es: 'Segunda jornada sobre liderazgo y adopción responsable de la inteligencia artificial.',
    en: 'Second session on leadership and the responsible adoption of artificial intelligence.',
  },
  {
    id: 'ml-first-principles', school: 'cuboai', kind: 'clase', start: '2026-10-04', by: 'Camila Cruz',
    title: 'Machine Learning from First Principles',
    es: 'Cómo aprende una máquina desde cero: de los datos a los patrones, el entrenamiento de un modelo y su predicción.',
    en: 'How a machine learns, from scratch: from data to patterns, training a model and getting a prediction.',
  },
  {
    id: 'python-ai', school: 'cuboai', kind: 'taller', start: '2026-10-02', end: '2026-10-03', by: 'Moisés Iglesias',
    title: 'Workshop Python',
    es: 'De la teoría a la práctica: estructuras de datos, automatización y conexión con APIs externas.',
    en: 'From theory to practice: data structures, automation and connecting to external APIs.',
  },
  {
    id: 'git-ai', school: 'cuboai', kind: 'taller', start: '2026-09-25', end: '2026-09-26', by: 'Moisés Iglesias',
    title: 'Workshop Git y GitHub',
    es: 'Control de versiones y colaboración: cómo trabajar en equipo sobre el mismo código.',
    en: 'Version control and collaboration: how to work as a team on the same code.',
  },
  {
    id: 'prompt-engineering', school: 'cuboai', kind: 'clase', start: '2026-09-13', by: 'Moisés Iglesias',
    title: 'Special lecture: Prompt Engineering',
    es: 'Cómo escribir instrucciones claras para un modelo de lenguaje y verificar lo que responde.',
    en: 'How to write clear instructions for a language model and check what it answers.',
  },
  {
    id: 'visit-el-salvador', school: 'cuboai', kind: 'hackathon', start: '2025-09-01', monthOnly: true,
    title: 'CUBO_ai × xAI Hackathon: Visit El Salvador',
    es: 'Los equipos construyeron una app o sitio de turismo para El Salvador sobre Grok 2.5, el modelo de xAI liberado como código abierto. xAI fue el jurado.',
    en: 'Teams built a tourism app or website for El Salvador on Grok 2.5, the model xAI released as open source. xAI was the jury.',
    tags: ['Grok 2.5', 'Backend', 'UX / Frontend'],
  },
  {
    id: 'hf-simulators', school: 'cuboai', kind: 'hackathon', start: '2025-06-01', monthOnly: true,
    title: 'Hackathon de simuladores con IA',
    es: 'Un hackathon con modelos de simulación de mundos publicados en Hugging Face: Diamond, Oasis y WHAM.',
    en: 'A hackathon with world-simulation models published on Hugging Face: Diamond, Oasis and WHAM.',
    tags: ['Hugging Face', 'Diamond', 'Oasis', 'WHAM'],
  },
  {
    id: 'aaron-ginn', school: 'cuboai', kind: 'clase', start: '2025-06-01', monthOnly: true, by: 'Aaron Ginn',
    title: 'Clase CUBO AI con Aaron Ginn',
    es: 'Clase para la cohorte CUBO AI 2025.',
    en: 'Class for the CUBO AI 2025 cohort.',
  },

  // ── CUBO+ · ONBTC ───────────────────────────────────────────────
  {
    id: 'project-presentation', school: 'cuboplus', kind: 'demo', start: '2026-11-08',
    title: 'Assignment Project Presentation',
    es: 'Los estudiantes de CUBO+ presentaron los proyectos de su asignación.',
    en: 'CUBO+ students presented their assignment projects.',
    photo: { file: 'cuboplus-proyectos.jpg', es: 'Un estudiante de CUBO+ presenta su proyecto', en: 'A CUBO+ student presents his project', tall: true },
  },
  {
    id: 'efrat', school: 'cuboplus', kind: 'clase', start: '2026-11-05', by: 'Efrat Fenigson',
    title: 'From Breakdowns to Breakthroughs',
    es: 'Clase magistral para la cohorte CUBO+.',
    en: 'Masterclass for the CUBO+ cohort.',
  },
  {
    id: 'ai-tools', school: 'cuboplus', kind: 'clase', start: '2026-09-20', by: 'Darvin Otero',
    title: 'AI Tools & Agents',
    es: 'Herramientas de inteligencia artificial y agentes, para la cohorte CUBO+.',
    en: 'Artificial intelligence tools and agents, for the CUBO+ cohort.',
  },
  {
    id: 'scalability', school: 'cuboplus', kind: 'clase', start: '2026-09-17', by: 'Francisco Hernández',
    title: 'Scalability and Layers',
    es: 'Cómo escala Bitcoin: la capa base y las capas que se construyen encima.',
    en: 'How Bitcoin scales: the base layer and the layers built on top.',
  },
  {
    id: 'jon-atack', school: 'cuboplus', kind: 'clase', start: '2026-09-12', by: 'Jon Atack',
    title: 'Collaborative Workflows',
    es: 'Flujos de trabajo colaborativos en el desarrollo de software.',
    en: 'Collaborative workflows in software development.',
  },
  {
    id: 'python-cp', school: 'cuboplus', kind: 'taller', start: '2026-08-28', end: '2026-08-29', by: 'Moisés Iglesias',
    title: 'Workshop Python',
    es: 'Dos días de Python para la cohorte CUBO+.',
    en: 'Two days of Python for the CUBO+ cohort.',
  },
  {
    id: 'git-cp', school: 'cuboplus', kind: 'taller', start: '2026-08-21',
    title: 'Workshop Git & GitHub',
    es: 'Control de versiones con Git y colaboración en GitHub.',
    en: 'Version control with Git and collaboration on GitHub.',
  },
  {
    id: 'graduacion-2026', school: 'cuboplus', kind: 'graduacion', start: '2026-06-21',
    title: 'Graduación CUBO+',
    es: 'Cierre de la cohorte CUBO+ 2026.',
    en: 'Closing of the CUBO+ 2026 cohort.',
  },
  {
    id: 'bootcamp-2026', school: 'cuboplus', kind: 'bootcamp', start: '2026-06-16', end: '2026-06-19',
    title: 'Bootcamp CUBO+',
    es: 'Cuatro días de bootcamp con la cohorte completa.',
    en: 'Four days of bootcamp with the whole cohort.',
  },
  {
    id: 'programming-bitcoin', school: 'cuboplus', kind: 'clase', start: '2026-06-12',
    title: 'Programming Bitcoin',
    es: 'Sesión de programación sobre Bitcoin.',
    en: 'A programming session on Bitcoin.',
  },
  {
    id: 'adam-gibson', school: 'cuboplus', kind: 'clase', start: '2026-02-20', by: 'Adam Gibson (waxwing)',
    title: 'The Anonymous Heroes Before Satoshi',
    es: 'Los cypherpunks, los seudónimos y quienes construyeron las herramientas de privacidad antes de Bitcoin.',
    en: 'The cypherpunks, pseudonyms and the builders of privacy tools before Bitcoin.',
  },
  {
    id: 'wiz', school: 'cuboplus', kind: 'clase', start: '2026-02-01', monthOnly: true, by: 'Wiz · mempool.space',
    title: 'Mempool y el ecosistema multicapa',
    es: 'La historia de mempool.space, el mercado del espacio en bloque y por qué Bitcoin migra a las capas superiores.',
    en: 'The story of mempool.space, the market for block space and why Bitcoin is moving to higher layers.',
  },
  {
    id: 'santostasi', school: 'cuboplus', kind: 'clase', start: '2026-02-01', monthOnly: true, by: 'Giovanni Santostasi',
    title: 'La ley de potencia de Bitcoin',
    es: 'La teoría de la ley de potencia aplicada al crecimiento de Bitcoin.',
    en: 'The power-law theory applied to Bitcoin’s growth.',
  },
  {
    id: 'saifedean', school: 'cuboplus', kind: 'clase', start: '2026-02-01', monthOnly: true, by: 'Saifedean Ammous',
    title: 'Preferencia temporal y dinero duro',
    es: 'Cómo la dureza del dinero cambia la forma en que pensamos el futuro, y la escasez absoluta de Bitcoin.',
    en: 'How hard money changes the way we think about the future, and Bitcoin’s absolute scarcity.',
  },
  {
    id: 'breez', school: 'cuboplus', kind: 'hackathon', start: '2025-10-01', monthOnly: true,
    title: 'Hackathon Breez',
    es: 'Seis equipos de la cohorte CUBO+ compitieron en el hackathon con Breez.',
    en: 'Six teams from the CUBO+ cohort competed in the Breez hackathon.',
    tags: ['ForEverBit', 'Cubo/Success', 'The Agile Agents', 'Cubo Bitcoin Dev', 'Cuboneers', 'Han Solo'],
  },
];

export const KIND: Record<Kind, { es: string; en: string }> = {
  hackathon: { es: 'Hackathon', en: 'Hackathon' },
  bootcamp: { es: 'Bootcamp', en: 'Bootcamp' },
  taller: { es: 'Taller', en: 'Workshop' },
  clase: { es: 'Clase', en: 'Class' },
  demo: { es: 'Presentación', en: 'Showcase' },
  graduacion: { es: 'Graduación', en: 'Graduation' },
};

const fmt = (lang: Lang, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-SV', { timeZone: 'UTC', ...opts });

/** "6–7 nov 2026", "Nov 6–7, 2026", "feb 2026"… */
export function fecha(e: Evento, lang: Lang): string {
  const a = new Date(e.start + 'T00:00:00Z');
  if (e.monthOnly) return fmt(lang, { month: 'short', year: 'numeric' }).format(a).replace('.', '');
  const b = e.end ? new Date(e.end + 'T00:00:00Z') : null;
  const dm = fmt(lang, { day: 'numeric', month: 'short' });
  const y = a.getUTCFullYear();
  const clean = (s: string) => s.replace('.', '');
  if (!b) return clean(dm.format(a)) + (lang === 'en' ? `, ${y}` : ` ${y}`);
  const sameMonth = a.getUTCMonth() === b.getUTCMonth();
  if (lang === 'en') {
    const m = fmt(lang, { month: 'short' });
    return sameMonth
      ? `${m.format(a)} ${a.getUTCDate()}–${b.getUTCDate()}, ${y}`
      : `${m.format(a)} ${a.getUTCDate()} – ${m.format(b)} ${b.getUTCDate()}, ${y}`;
  }
  const m = fmt(lang, { month: 'short' });
  return sameMonth
    ? `${a.getUTCDate()}–${b.getUTCDate()} ${clean(m.format(a))} ${y}`
    : `${a.getUTCDate()} ${clean(m.format(a))} – ${b.getUTCDate()} ${clean(m.format(b))} ${y}`;
}

export const bySchool = (s: School) =>
  EVENTOS.filter((e) => e.school === s).sort((x, y) => y.start.localeCompare(x.start));

export const hackathons = () =>
  EVENTOS.filter((e) => e.kind === 'hackathon').sort((x, y) => y.start.localeCompare(x.start));
