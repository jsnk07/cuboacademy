import { View } from '../lib/render.ts';
import { tr, type Lang } from '../i18n/index.ts';
import { url, asset } from '../lib/paths.ts';
import { loadVerifier, canonical, groupHex, type Verifier, type ProofStep } from '../lib/verifier.ts';

interface CertRecord { id: string; fields: Record<string, string>; hash: string; proof: ProofStep[] }
interface Batch { issuer: string; program: string; date: string; root: string; records: CertRecord[] }
interface Registry { batches: Batch[] }

interface Props { lang: Lang; initialCode: string }
interface State { code: string; query: string; tampered: boolean; copied: boolean; verifier: Verifier | null; registry: Registry | null; failed: boolean }

const OK = '#1E7A45';
const NO = '#C8362F';
const PENDING = '#8D919C';

/** Certificate verification: registry lookup, then SHA-256 and the Merkle proof in the C++ verifier. */
export class VerifyView extends View<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { code: props.initialCode, query: props.initialCode, tampered: false, copied: false, verifier: null, registry: null, failed: false };
  }

  mounted(): void {
    Promise.all([
      loadVerifier(asset('verify.wasm')),
      fetch(asset('data/registry.json')).then((r) => r.json() as Promise<Registry>),
    ])
      .then(([verifier, registry]) => this.setState({ verifier, registry }))
      .catch(() => this.setState({ failed: true }));
  }

  private find(code: string): { rec: CertRecord; batch: Batch } | null {
    for (const batch of this.state.registry?.batches ?? []) {
      const rec = batch.records.find((r) => r.id === code.trim().toUpperCase());
      if (rec) return { rec, batch };
    }
    return null;
  }

  render() {
    const { lang } = this.props;
    const t = (s: string) => tr(lang, s);
    const st = this.state;
    const base = {
      code: st.code,
      setCode: (e: Event) => this.setState({ code: (e.target as HTMLInputElement).value }),
      verify: (e: Event) => { e.preventDefault(); this.setState({ query: st.code, tampered: false, copied: false }); },
      loading: !st.failed && !(st.verifier && st.registry),
      loadingText: st.failed ? '' : t('Cargando el verificador…'),
      notFound: false, found: false,
      notFoundText: '',
    };
    if (st.failed) return { ...base, notFound: true, notFoundText: t('No se pudo cargar el verificador. Revisa tu conexión e intenta de nuevo.') };
    if (!st.verifier || !st.registry) return base;
    const hit = st.query.trim() ? this.find(st.query) : null;
    if (!hit) return { ...base, notFound: !!st.query.trim(), notFoundText: t('No encontramos un certificado con ese código. Revisa que esté escrito tal como aparece impreso.') };

    const { rec, batch } = hit;
    const fields = { ...rec.fields };
    if (st.tampered) fields.nombre = fields.nombre.replace(/e(?=[^e]*$)/, 'a');
    const computed = st.verifier.sha256Hex(canonical(fields));
    const hashOk = computed === rec.hash;
    const merkle = st.verifier.merkleCheck(computed, batch.root, rec.proof);
    const issuerName = batch.issuer === 'ONBTC' ? t('Oficina Nacional de Bitcoin (ONBTC)') : t('Agencia Nacional de Inteligencia Artificial (ANIA)');
    const date = /^\d{4}-\d{2}-\d{2}$/.test(rec.fields.fecha)
      ? new Date(rec.fields.fecha + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-SV' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      : t(rec.fields.fecha);
    const link = new URL(url(lang, 'verificar', rec.id + '/'), location.href).href;

    return {
      ...base,
      found: true,
      rec,
      isCubo: batch.program === 'CUBO+',
      isAi: batch.program !== 'CUBO+',
      shownName: t(fields.nombre),
      programLabel: `${batch.program} · ${t('Cohorte')} ${rec.fields.cohorte}`,
      dateLabel: date,
      issuerLabel: issuerName,
      tampered: st.tampered,
      toggleTamper: () => this.setState({ tampered: !st.tampered }),
      bannerBg: hashOk && merkle.ok ? OK : NO,
      bannerText: hashOk && merkle.ok ? t('✓ Certificado auténtico') : t('✕ No coincide: los datos fueron alterados'),
      printedHash: groupHex(rec.hash),
      calcHash: groupHex(computed),
      calcBg: hashOk ? '#D8F0E2' : '#FADBD8',
      rootHash: groupHex(batch.root),
      checks: [
        {
          icon: hashOk ? '✓' : '✕', color: hashOk ? OK : NO,
          title: hashOk ? t('La huella coincide con los datos impresos') : t('La huella no coincide'),
          detail: hashOk ? t('SHA-256 recalculado a partir del código, programa, cohorte, nombre, fecha y emisor.') : t('Basta un carácter distinto para que la huella SHA-256 cambie por completo.'),
        },
        {
          icon: merkle.ok ? '✓' : '✕', color: merkle.ok ? OK : NO,
          title: merkle.ok ? t('La prueba de Merkle llega a la raíz del lote') : t('La prueba de Merkle no llega a la raíz del lote'),
          detail: t('Calculado en tu navegador con el verificador en C++ (WebAssembly).'),
        },
        {
          icon: '…', color: PENDING, title: t('Firma institucional'),
          detail: batch.issuer === 'ONBTC' ? t('Pendiente: la clave pública de la ONBTC aún no está publicada.') : t('Pendiente: la clave pública de ANIA aún no está publicada.'),
        },
        { icon: '…', color: PENDING, title: t('Anclaje en Bitcoin'), detail: t('Pendiente: el lote se ancla con OpenTimestamps al graduarse la cohorte.') },
      ],
      copyLabel: st.copied ? t('Enlace copiado') : t('Copiar enlace'),
      copyLink: () => { navigator.clipboard?.writeText(link).then(() => this.setState({ copied: true })).catch(() => {}); },
      command: `echo -n '${canonical(rec.fields)}' | sha256sum\n# ${rec.hash}`,
    };
  }
}
