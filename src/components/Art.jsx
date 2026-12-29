// Un disegno SVG scritto dentro la pagina, così le animazioni CSS possono muoverne le parti.
// `label` cambia la descrizione letta da chi non vede il disegno, per le pagine in inglese
export function Art({ svg, label }) {
  const html = label ? svg.replace(/aria-label="[^"]*"/, () => `aria-label="${label}"`) : svg
  return <span className="art" dangerouslySetInnerHTML={{ __html: html }} />
}
