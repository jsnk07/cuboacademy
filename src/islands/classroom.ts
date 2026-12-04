// @ts-nocheck -- the lesson data comes from public/data/aula.json and is used dynamically here.
import { View } from '../lib/render.ts';
import { url, asset } from '../lib/paths.ts';
import type { Lang } from '../i18n/index.ts';

/**
 * Open classroom: lessons from the student guides, a multiple-choice check at the end of each
 * lesson, the module self-check (pass with 4 of 5) and module certificates. Progress is kept
 * in this browser once the student signs in.
 */
const AULA_URL = asset('data/aula.json');
const PASS = 4;
const T = {
  es: { aula: 'Aula abierta', menu: 'Contenido', closeMenu: 'Cerrar', signin: 'Iniciar sesión', guest: 'Estás aprendiendo como invitado: todo el contenido es libre y gratuito.', guestCta: 'Inicia sesión para guardar tu progreso y tus constancias', modules: 'Módulos', contents: 'Contenido', intro: 'Panorama', diy: 'DIY práctico', quiz: 'Autoevaluación', cert: 'Constancia', objectives: 'Al terminar podrás', readings: 'Lecturas recomendadas', keys: 'Ideas clave', think: 'Para pensar', markDone: 'Marcar DIY como entregado', done: '✓ DIY entregado', check: 'Comprueba tu comprensión', retry: 'Intentar de nuevo', retryQuiz: 'Reintentar', correct: 'Correcto.', wrong: 'No es correcto.', quizIntro: 'Cinco preguntas de opción múltiple. Necesitas ' + PASS + ' de 5 para aprobar el módulo.', quizPending: 'Responde las cinco preguntas.', quizPassed: 'Aprobaste la autoevaluación.', quizFailed: 'Aún no alcanzas ' + PASS + ' de 5. Repasa y vuelve a intentarlo.', certTitle: 'Constancia de módulo', certLocked: 'Responde bien la pregunta de cada lección y aprueba la autoevaluación (' + PASS + ' de 5) para obtener tu constancia.', certFor: 'Se otorga a', certCompleted: 'por completar en el Aula abierta el módulo', certSave: 'Inicia sesión para guardarla', certSaved: '✓ Guardada en tus constancias', goPanel: 'Ir a Mi panel', officialNote: 'Esta constancia reconoce estudio autónomo. La credencial oficial del programa se emite al aprobar la cohorte y se ancla en Bitcoin.', myCerts: 'Mis constancias', deliverable: 'Entregable', checklist: 'Lista de verificación', lessons: 'lecciones', unsaved: 'Como invitado, tu avance se pierde al salir.', modalTitle: 'Guarda tu avance', modalBody: 'El contenido es libre para todos. Con una cuenta guardas tu progreso, tus constancias de módulo y puedes aplicar a la cohorte.', email: 'Correo electrónico', continue: 'Continuar con correo', cancel: 'Seguir como invitado', loading: 'Cargando lecciones…', of: 'de', score: 'en la autoevaluación' },
  en: { aula: 'Open classroom', menu: 'Contents', closeMenu: 'Close', signin: 'Sign in', guest: 'You are learning as a guest: all content is free and open.', guestCta: 'Sign in to save your progress and certificates', modules: 'Modules', contents: 'Contents', intro: 'Overview', diy: 'Hands-on DIY', quiz: 'Self-check', cert: 'Certificate', objectives: 'By the end you will', readings: 'Recommended reading', keys: 'Key ideas', think: 'Think about it', markDone: 'Mark DIY as delivered', done: '✓ DIY delivered', check: 'Check your understanding', retry: 'Try again', retryQuiz: 'Retry', correct: 'Correct.', wrong: 'Not quite.', quizIntro: 'Five multiple-choice questions. You need ' + PASS + ' of 5 to pass the module.', quizPending: 'Answer all five questions.', quizPassed: 'You passed the self-check.', quizFailed: 'Not ' + PASS + ' of 5 yet. Review and try again.', certTitle: 'Module certificate', certLocked: 'Answer each lesson\'s question correctly and pass the self-check (' + PASS + ' of 5) to earn your certificate.', certFor: 'Awarded to', certCompleted: 'for completing, in the Open classroom, the module', certSave: 'Sign in to save it', certSaved: '✓ Saved to your certificates', goPanel: 'Go to my dashboard', officialNote: 'This certificate recognizes self-study. The official program credential is issued when you pass the cohort and is anchored on Bitcoin.', myCerts: 'My certificates', deliverable: 'Deliverable', checklist: 'Checklist', lessons: 'lessons', unsaved: 'As a guest, your progress is lost when you leave.', modalTitle: 'Save your progress', modalBody: 'Content is free for everyone. With an account you keep your progress and module certificates, and you can apply to the cohort.', email: 'Email', continue: 'Continue with email', cancel: 'Keep learning as a guest', loading: 'Loading lessons…', of: 'of', score: 'on the self-check' }
};
const LATTICE = 'repeating-linear-gradient(30deg, rgba(247,239,229,.06) 0 1px, transparent 1px 34px), repeating-linear-gradient(150deg, rgba(247,239,229,.06) 0 1px, transparent 1px 34px)';
const RAYS = 'repeating-conic-gradient(from 0deg at 50% 120%, rgba(255,255,255,.07) 0 .6deg, transparent .6deg 11deg)';
const TH = {
  cubo: { name: 'CUBO+', page: '#FFFBF5', panel: '#F7EFE5', card: '#FFFFFF', ink: '#0A1830', muted: '#3A4660', line: '#E6D9C6', deep: '#0A1830', onDeep: '#F7EFE5', deepLine: '#22355A', accent: '#F7931A', onAccent: '#0A1830', accentText: '#B3430B', accentOnDeep: '#FFB25B', soft: '#FFE3BF', softInk: '#7A2A05', spark: '#F7931A', onSpark: '#0A1830', body: "'Plus Jakarta Sans', sans-serif", display: "'Plus Jakarta Sans', sans-serif", label: "'Plus Jakarta Sans', sans-serif", mono: "ui-monospace, Menlo, monospace", h1: 'clamp(34px, 6vw, 54px)', track: '-.04em', radius: '0px', radiusSm: '0px', radiusBox: '0px', dotRadius: '0px', pattern: LATTICE },
  ai: { name: 'CUBO_ai', page: '#F7F9FE', panel: '#EEF3FB', card: '#FFFFFF', ink: '#070D1C', muted: '#3F4659', line: '#D3DEF4', deep: '#1F3FD8', onDeep: '#FFFFFF', deepLine: '#5C78E6', accent: '#C8F560', onAccent: '#070D1C', accentText: '#1F3FD8', accentOnDeep: '#C8F560', soft: '#DCE6FB', softInk: '#1F3FD8', spark: '#070D1C', onSpark: '#C8F560', body: "'Instrument Sans', sans-serif", display: "'Unbounded', sans-serif", label: "'Martian Mono', monospace", mono: "'Martian Mono', monospace", h1: 'clamp(28px, 5vw, 40px)', track: '-.02em', radius: '16px', radiusSm: '999px', radiusBox: '12px', dotRadius: '50%', pattern: RAYS }
};
const OK = { line: '#1E7A45', bg: '#E3F4EA' }, NO = { line: '#C8362F', bg: '#FBE3E1' };
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const narrow = () => { try { return window.innerWidth <= 900; } catch (e) { return false; } };
export class ClassroomView extends View<{ lang: Lang }, any> {
  constructor(p: { lang: Lang }) {
    super(p);
    const pref: Lang = p.lang;
    this.state = { data: null, lang: pref, school: 'cubo', mod: 3, view: 2, done: {}, ans: {}, quiz: {}, signed: false, modal: false, email: '', nav: !narrow() };
    try { const s = JSON.parse(localStorage.getItem('cuboAula2') || 'null'); if (s && s.signed) Object.assign(this.state, { done: s.done || {}, ans: s.ans || {}, quiz: s.quiz || {}, signed: true, email: s.email || '', lang: pref }); } catch (e) {}
  }
  mounted() {
    fetch(AULA_URL).then(r => r.json()).then(d => this.setState({ data: d })).catch(() => {});
  }
  key(...p: string[]) { return p.join('|'); }
  /** The classroom lives at /aula and /en/aula: switching language moves to the other page. */
  switchLang(lang: Lang) {
    try { localStorage.setItem('cuboLang', lang); } catch (e) { /* storage unavailable */ }
    if (lang !== this.props.lang) location.href = url(lang, 'aula');
  }
  options(item, chosen, onPick, th) {
    const answered = chosen !== undefined && chosen !== null;
    return item.o.map((text, i) => {
      const isRight = i === item.a, isSel = i === chosen;
      const state = !answered ? 'idle' : isRight ? 'right' : isSel ? 'wrong' : 'other';
      return { text, letter: LETTERS[i], pick: () => onPick(i), locked: answered, sel: isSel ? 'true' : 'false',
        border: state === 'right' ? OK.line : state === 'wrong' ? NO.line : th.line,
        bg: state === 'right' ? OK.bg : state === 'wrong' ? NO.bg : th.card,
        chipBg: state === 'right' ? OK.line : state === 'wrong' ? NO.line : th.panel,
        chipFg: state === 'right' || state === 'wrong' ? '#FFFFFF' : th.ink,
        mark: state === 'right' ? '✓' : state === 'wrong' ? '✕' : '', markColor: state === 'right' ? OK.line : NO.line,
        op: state === 'other' ? '.6' : '1' };
    });
  }
  render() {
    const st = this.state, t = T[st.lang], th = TH[st.school];
    try { if (st.signed) localStorage.setItem('cuboAula2', JSON.stringify({ done: st.done, ans: st.ans, quiz: st.quiz, signed: true, email: st.email, lang: st.lang })); } catch (e) {}
    const closeIfNarrow = () => (narrow() ? { nav: false } : {});
    const base = { t, th, homeHref: url(st.lang, 'home'), panelHref: url(st.lang, 'panel'), loading: !st.data, ready: !!st.data, isGuest: !st.signed, isSigned: st.signed, showModal: st.modal, email: st.email,
      navOpenStr: st.nav ? 'true' : 'false', toggleNav: () => this.setState({ nav: !st.nav }), closeNav: () => this.setState({ nav: false }),
      setEs: () => this.switchLang('es'),
      setEn: () => this.switchLang('en'),
      esPressed: st.lang === 'es' ? 'true' : 'false', enPressed: st.lang === 'en' ? 'true' : 'false',
      esBg: st.lang === 'es' ? th.onDeep : 'transparent', esFg: st.lang === 'es' ? th.deep : th.onDeep,
      enBg: st.lang === 'en' ? th.onDeep : 'transparent', enFg: st.lang === 'en' ? th.deep : th.onDeep,
      openModal: () => this.setState({ modal: true }), closeModal: () => this.setState({ modal: false }),
      setEmail: (e) => this.setState({ email: e.target.value }),
      doSignIn: () => this.setState({ signed: true, modal: false }),
      userName: (st.email.split('@')[0] || 'estudiante'), initials: (st.email[0] || 'E').toUpperCase(),
      schools: [['cubo', 'CUBO+', "'Plus Jakarta Sans', sans-serif", '#F7931A', '#0A1830'], ['ai', 'CUBO_ai', "'Unbounded', sans-serif", '#1F3FD8', '#FFFFFF']].map(([id, label, font, c, fc]) => {
        const on = st.school === id;
        return { label, font, sel: on ? 'true' : 'false', bg: on ? c : 'transparent', fg: on ? fc : th.ink, border: c, pick: () => this.setState({ school: id, mod: 0, view: 0 }) };
      })
    };
    if (!st.data) return { ...base, modules: [], navItems: [], certs: [], hasCerts: false, check: { opts: [] }, quiz: [] };
    const top = () => { try { window.scrollTo(0, 0); } catch (e) {} };
    const progOf = (sc, mm) => {
      let n = 0;
      mm.lessons.forEach(l => { if (st.done[this.key(sc, mm.id, l.id)]) n++; });
      const qa = st.quiz[this.key(sc, mm.id)] || {};
      let answered = 0, right = 0;
      mm.quiz.forEach((q, i) => { if (qa[i] !== undefined) { answered++; if (qa[i] === q.a) right++; } });
      const passed = answered === mm.quiz.length && right >= PASS;
      return { n, total: mm.lessons.length, answered, right, passed, complete: n === mm.lessons.length && passed };
    };
    const mods = st.data[st.school][st.lang];
    const m = mods[st.mod];
    const L = m.lessons.length;
    const items = [{ kind: 'intro', code: m.id, label: t.intro }]
      .concat(m.lessons.map((l, i) => ({ kind: 'lesson', i, code: l.id.replace(' · ', ' '), label: l.title })))
      .concat([{ kind: 'diy', code: 'DIY', label: m.diy ? m.diy.title : t.diy }, { kind: 'quiz', code: 'Eval', label: t.quiz }, { kind: 'cert', code: '★', label: t.cert }]);
    const vi = Math.min(st.view, items.length - 1);
    const P = progOf(st.school, m);
    const cur = items[vi];
    const go = (patch) => { this.setState({ ...patch, ...closeIfNarrow() }); top(); };
    const isDone = (it) => it.kind === 'lesson' ? !!st.done[this.key(st.school, m.id, m.lessons[it.i].id)] : it.kind === 'quiz' ? P.passed : it.kind === 'cert' ? P.complete : it.kind === 'diy' ? !!st.done[this.key(st.school, m.id, 'DIY')] : false;
    const navItems = items.map((it, i) => {
      const on = i === vi, d = isDone(it);
      return { code: it.code, label: it.label, cur: on ? 'step' : 'false', bg: on ? th.soft : 'transparent', weight: on ? 800 : 500, ring: d ? th.deep : (on ? th.accentText : th.line), dot: d ? th.deep : 'transparent', pick: () => go({ view: i }) };
    });
    const modules = mods.map((mm, i) => {
      const p = progOf(st.school, mm), on = i === st.mod;
      return { id: mm.id, title: mm.title, prog: p.complete ? '★' : (p.n + '/' + p.total), cur: on ? 'true' : 'false', bg: on ? th.deep : 'transparent', fg: on ? th.onDeep : th.ink, weight: on ? 800 : 500, pick: () => this.setState({ mod: i, view: 0 }) };
    });
    const flagRuns = (rs) => (rs || []).map(r => ({ t: r.t, p: r.s === 'p', b: r.s === 'b', i: r.s === 'i', c: r.s === 'c', nc: r.s !== 'c' }));
    let lesson = { title: '', blocks: [] }, check = { opts: [] };
    if (cur.kind === 'lesson') {
      const l = m.lessons[cur.i];
      const lk = this.key(st.school, m.id, l.id);
      lesson = { title: l.title, blocks: l.blocks.map(b => ({
        isP: b.type === 'p', isNote: b.type === 'note', isList: b.type === 'ul' || b.type === 'ol', marker: b.type === 'ol' ? 'decimal' : 'disc',
        isKeys: b.type === 'keys', isThink: b.type === 'think', isTable: b.type === 'table', isPre: b.type === 'pre',
        runs: flagRuns(b.runs), items: (b.items || []).map(flagRuns), text: b.text || '',
        rows: (b.rows || []).map((row, ri) => ({ cells: row, role: ri === 0 ? 'columnheader' : 'cell', bg: ri === 0 ? th.soft : 'transparent', weight: ri === 0 ? 700 : 400 })), cols: 'repeat(' + ((b.rows && b.rows[0]) ? b.rows[0].length : 1) + ', minmax(0, 1fr))'
      })) };
      const c = l.check;
      if (c) {
        const chosen = st.ans[lk];
        const answered = chosen !== undefined;
        const right = answered && chosen === c.a;
        check = { q: c.q, e: c.e, answered, wrong: answered && !right, verdict: right ? t.correct : t.wrong, fbBg: right ? OK.bg : NO.bg,
          opts: this.options(c, chosen, (i) => this.setState({ ans: { ...st.ans, [lk]: i }, done: { ...st.done, [lk]: i === c.a } }), th),
          retry: () => { const a = { ...st.ans }; delete a[lk]; this.setState({ ans: a }); } };
      }
    }
    const dy = m.diy || { tag: '', title: '', desc: '', meta: [], routes: [], deliverable: '', checklist: [] };
    const diy = { tag: dy.tag, title: dy.title, desc: dy.desc, meta: dy.meta, deliverable: dy.deliverable, checks: dy.checklist,
      routes: dy.routes.map((r, i) => ({ name: r.name, who: r.who, bg: i === 0 ? th.deep : th.panel, fg: i === 0 ? th.onDeep : th.ink, steps: r.steps.map(s => ({ runs: flagRuns(s.runs), code: s.code, hasCode: !!s.code })) })) };
    const qk = this.key(st.school, m.id);
    const qs = st.quiz[qk] || {};
    const quiz = m.quiz.map((q, i) => {
      const chosen = qs[i];
      const answered = chosen !== undefined, right = answered && chosen === q.a;
      return { n: String(i + 1).padStart(2, '0'), q: q.q, e: q.e, answered, verdict: right ? t.correct : t.wrong, fbBg: right ? OK.bg : NO.bg,
        border: !answered ? th.line : right ? OK.line : NO.line,
        opts: this.options(q, chosen, (k) => this.setState({ quiz: { ...st.quiz, [qk]: { ...qs, [i]: k } } }), th) };
    });
    const allAnswered = P.answered === m.quiz.length;
    const certs = [];
    if (st.signed) {
      ['cubo', 'ai'].forEach(sc => st.data[sc][st.lang].forEach(mm => {
        if (progOf(sc, mm).complete) certs.push({ code: (sc === 'cubo' ? 'CUBO+ ' : 'CUBO_ai ') + mm.id, title: mm.title, bg: sc === 'cubo' ? '#0A1830' : '#1F3FD8', fg: sc === 'cubo' ? '#F7EFE5' : '#FFFFFF' });
      }));
    }
    const diyKey = cur.kind === 'diy' ? this.key(st.school, m.id, 'DIY') : null;
    const diyDone = diyKey ? !!st.done[diyKey] : false;
    const prevIt = items[vi - 1], nextIt = items[vi + 1];
    const pct = Math.round(((P.n + (P.passed ? 1 : 0)) / (L + 1)) * 100);
    return { ...base,
      schoolName: th.name, modId: m.id, mod: m, modules, navItems, crumb: m.id + ' · ' + cur.label,
      modProgressLabel: P.n + ' ' + t.of + ' ' + L + ' · ' + pct + '%', modProgressWidth: pct + '%',
      isIntro: cur.kind === 'intro', isLesson: cur.kind === 'lesson', isDiy: cur.kind === 'diy', isQuiz: cur.kind === 'quiz', isCert: cur.kind === 'cert',
      hasReadings: m.readings.length > 0, lesson, check, diy, quiz,
      quizScore: P.right + '/' + m.quiz.length,
      quizStatus: !allAnswered ? t.quizPending : P.passed ? t.quizPassed : t.quizFailed,
      quizBannerBg: !allAnswered ? th.panel : P.passed ? OK.bg : NO.bg, quizBannerFg: th.ink,
      quizCanRetry: allAnswered && !P.passed, quizRetry: () => { const q = { ...st.quiz }; delete q[qk]; this.setState({ quiz: q }); top(); },
      certLocked: !P.complete, certReady: P.complete, certName: st.signed ? (st.email.split('@')[0] || '[Tu nombre]') : '[Tu nombre]',
      certDate: new Date().toLocaleDateString(st.lang === 'es' ? 'es-SV' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }), lessonCount: L,
      certScore: P.right + '/' + m.quiz.length + ' ' + t.score,
      certs, hasCerts: certs.length > 0,
      canMark: !!diyKey, donePressed: diyDone ? 'true' : 'false', doneLabel: diyDone ? t.done : t.markDone,
      doneBg: diyDone ? th.soft : th.accent, doneFg: diyDone ? th.softInk : th.onAccent,
      toggleDone: () => { if (diyKey) this.setState({ done: { ...st.done, [diyKey]: !diyDone } }); },
      guestDoneNote: !st.signed && (P.n > 0 || P.answered > 0),
      hasPrev: !!prevIt, hasNext: !!nextIt, prevLabel: prevIt ? prevIt.label : '', nextLabel: nextIt ? nextIt.label : '',
      goPrev: () => go({ view: Math.max(0, vi - 1) }), goNext: () => go({ view: Math.min(items.length - 1, vi + 1) })
    };
  }
}
