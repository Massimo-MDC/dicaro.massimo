import { LangContext, LANGS } from '../lang'

// Il contenitore di ogni pagina: dice a tutti i pezzi dentro in che lingua sono e in quale pagina
export function Page({ lang, page, children }) {
  return (
    <LangContext value={{ ...LANGS[lang], page }}>
      <div className="page">{children}</div>
    </LangContext>
  )
}
