// Un disegno SVG scritto dentro la pagina, così le animazioni CSS possono muoverne le parti
export function Art({ svg }) {
  return <span className="art" dangerouslySetInnerHTML={{ __html: svg }} />
}
