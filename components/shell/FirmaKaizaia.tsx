/**
 * Firma de Kaizaia. El destino y el mensaje de WhatsApp de cada proyecto se
 * deciden en kaizaia.com (src/data/firma.ts), no aquí.
 */
const TEXTOS = {
  es: { por: 'Desarrollado por', cta: '¿Quieres algo así para tu negocio?', abre: 'Abre WhatsApp con Kaizaia' },
  pt: { por: 'Desenvolvido por', cta: 'Quer algo assim para o seu negócio?', abre: 'Abre o WhatsApp com a Kaizaia' },
  en: { por: 'Built by', cta: 'Want something like this for your business?', abre: 'Opens WhatsApp with Kaizaia' },
} as const;

const enlace = { display: 'inline-flex', alignItems: 'center', minHeight: 32, color: 'inherit' } as const;

export function FirmaKaizaia({ id, lang = 'es', className = '' }: { id: string; lang?: string; className?: string }) {
  const t = TEXTOS[lang as keyof typeof TEXTOS] ?? TEXTOS.es;
  const q = lang === 'es' ? '' : `?l=${lang}`;
  return (
    <p
      className={className}
      style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 14px', margin: 0, padding: '8px 16px', fontSize: 12, lineHeight: 1.4, textAlign: 'center' }}
    >
      <a href={`https://kaizaia.com/d/${id}${q}`} target="_blank" rel="nofollow noopener" style={{ ...enlace, textDecoration: 'none' }}>
        {t.por}&nbsp;<b>Kaizaia</b>
      </a>
      <a href={`https://kaizaia.com/w/${id}${q}`} target="_blank" rel="nofollow noopener" title={t.abre} style={{ ...enlace, textDecoration: 'underline', textUnderlineOffset: 3 }}>
        {t.cta}
      </a>
    </p>
  );
}
