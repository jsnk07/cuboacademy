import { View } from '../lib/render.ts';
import { tr, type Lang } from '../i18n/index.ts';

/** Course catalog with school and level filters. */
export class CatalogView extends View<{ lang: Lang }, { school: string; level: string }> {
  state = { school: 'all', level: 'all' };
  render() {
    const t = (s: string) => tr(this.props.lang, s);
    const P = { s: 'cubo', bg: '#F7EFE5', line: '#E6D9C6', ink: '#0A1830', bar: '#F7931A', accent: '#B3430B', muted: '#3A4660', body: "'Plus Jakarta Sans', sans-serif", titleFont: "'Plus Jakarta Sans', sans-serif", titleSize: '20px', labelFont: "'Plus Jakarta Sans', sans-serif" };
    const A = { s: 'ai', bg: '#EEF3FB', line: '#D3DEF4', ink: '#070D1C', bar: '#1F3FD8', accent: '#1F3FD8', muted: '#3F4659', body: "'Instrument Sans', sans-serif", titleFont: "'Unbounded', sans-serif", titleSize: '17px', labelFont: "'Martian Mono', monospace" };
    const all: [typeof P, string, string, string, string, string, string][] = [
      [P, 'CUBO+ · F1', t('Inicia aquí'), 'start', t('Introducción y cursos preparatorios'), t('Por qué Bitcoin, cómo es, cómo funciona, cómo mejora y sus mitos comunes.'), t('6 lecciones · autoevaluación')],
      [P, 'CUBO+ · F2', t('Principiante'), 'beg', t('Fundamentos de Bitcoin'), t('Mentalidad de seguridad, software libre, criptografía, gobernanza y minería.'), t('5 lecciones · DIY')],
      [P, 'CUBO+ · F3', t('Intermedio'), 'int', t('Conceptos de Capa 1'), t('Componentes del nodo, estructuras de datos e implementaciones.'), t('3 lecciones · DIY con Docker')],
      [P, 'CUBO+ · F4', t('Intermedio'), 'int', 'Lightning Network', t('Canales de pago, enrutamiento atómico, BOLTs y clientes principales.'), t('4 lecciones · DIY con Polar')],
      [P, 'CUBO+ · F5', t('Avanzado'), 'adv', t('Desafíos de Lightning Network'), t('Liquidez, rutas y privacidad; LNbits, extensiones y aplicaciones.'), t('3 lecciones · DIY con LNbits')],
      [P, 'CUBO+ · Sprint', t('Proyecto'), 'proj', t('Rumbo al Build Sprint'), t('Git en equipo, del problema a la oportunidad, validación y defensa individual.'), t('7 lecciones · plantillas')],
      [P, 'CUBO+ · Bootcamp', t('Proyecto'), 'proj', t('Rumbo al Technical Bootcamp'), t('La semana, tracks y roles, tu entorno de hackathon y el pitch de 15 minutos.'), t('6 lecciones')],
      [A, 'CUBO_ai · F1', t('Inicia aquí'), 'start', t('Visión de la IA y pensamiento estructurado'), t('Sistemas inteligentes, límites de los modelos, causa raíz y filosofía del constructor.'), t('5 lecciones · autoevaluación')],
      [A, 'CUBO_ai · F2', t('Principiante'), 'beg', t('Diseño de instrucciones y verificación'), t('Instrucciones efectivas, auditoría de respuestas, sesgos e ideación asistida.'), t('3 lecciones · DIY de dos rutas')],
      [A, 'CUBO_ai · F3', t('Principiante'), 'beg', t('Ética, datos y uso responsable'), t('Responsabilidad, información confidencial y supervisión humana.'), t('3 lecciones · DIY de dos rutas')],
      [A, 'CUBO_ai · F4', t('Intermedio'), 'int', t('Datos, Machine Learning y visión'), t('Datos como sistema, ML desde principios básicos y redes neuronales.'), t('3 lecciones · DIY con Jupyter')],
      [A, 'CUBO_ai · F5', t('Avanzado'), 'adv', t('Modelos de lenguaje, agentes y MCP'), t('LLMs, RAG, agentes, MCP, escalabilidad e IA soberana.'), t('5 lecciones · Docker + Ollama')],
      [A, 'CUBO_ai · Challenge', t('Proyecto'), 'proj', t('Rumbo a The AI Challenge'), t('Equipos de 4, repositorio, evaluar un sistema de IA y defensa individual.'), t('7 lecciones · plantillas')],
      [A, 'CUBO_ai · Bootcamp', t('Proyecto'), 'proj', t('Rumbo al Bootcamp técnico'), t('Líneas de proyecto, roles, entorno de hackathon y pitch de 15 minutos.'), t('6 lecciones')]
    ];
    const st = this.state;
    const neutral = (on: boolean) => on ? { bg: '#0B0D12', fg: '#F4F3EF', border: '#0B0D12' } : { bg: '#FFFFFF', fg: '#0B0D12', border: '#C9C7C0' };
    const brand: Record<string, { on: Record<string, string> | null; off: Record<string, string>; font: string }> = {
      all: { on: { bg: '#0B0D12', fg: '#F4F3EF', border: '#0B0D12' }, off: { bg: '#FFFFFF', fg: '#0B0D12', border: '#C9C7C0' }, font: "'Geist', sans-serif" },
      cubo: { on: { bg: '#F7931A', fg: '#0A1830', border: '#F7931A' }, off: { bg: '#FFFFFF', fg: '#0A1830', border: '#F7931A' }, font: "'Plus Jakarta Sans', sans-serif" },
      ai: { on: { bg: '#1F3FD8', fg: '#FFFFFF', border: '#1F3FD8' }, off: { bg: '#FFFFFF', fg: '#1F3FD8', border: '#1F3FD8' }, font: "'Unbounded', sans-serif" },
      dc: { on: null, off: { bg: '#0C2716', fg: '#B6F54A', border: '#0C2716' }, font: "'Space Grotesk', sans-serif" },
      rb: { on: null, off: { bg: '#0D0C06', fg: '#FFD60A', border: '#0D0C06' }, font: "'Tektur', sans-serif" }
    };
    const schools = [['all', t('Todas')], ['cubo', 'CUBO+'], ['ai', 'CUBO_ai'], ['dc', t('CUBO_dc · pronto')], ['rb', t('CUBO_robotics · pronto')]].map(([id, label]: string[]) => {
      const b = brand[id], soon = id === 'dc' || id === 'rb', on = st.school === id;
      return { label, ...(on && b.on ? b.on : b.off), font: b.font, disabled: soon, pressed: on ? 'true' : 'false', pick: () => this.setState({ school: id }) };
    });
    const levels = [['all', t('Todos')], ['start', t('Inicia aquí')], ['beg', t('Principiante')], ['int', t('Intermedio')], ['adv', t('Avanzado')], ['proj', t('Proyecto')]].map(([id, label]: string[]) => ({ label, ...neutral(st.level === id), pressed: st.level === id ? 'true' : 'false', pick: () => this.setState({ level: id }) }));
    const courses = all.filter((r) => (st.school === 'all' || r[0].s === st.school) && (st.level === 'all' || r[3] === st.level))
      .map((r) => ({ ...r[0], code: r[1], level: r[2], title: r[4], desc: r[5], meta: r[6] }));
    return { schools, levels, courses, countLabel: courses.length + (courses.length === 1 ? t(' curso') : t(' cursos')) };
  }
}
