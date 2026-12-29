import { useSyncExternalStore } from 'react'
import disegno from '../art/404.svg?raw'
import { Button } from '../components/Link'
import { Oops } from '../components/Oops'
import { LANGS } from '../lang'

const TEXT = {
  it: { title: 'Questa pagina non esiste', text: 'Il link potrebbe essere sbagliato oppure la pagina è stata spostata.' },
  en: { title: 'Page not found', text: 'The link may be wrong, or the page may have been moved.', label: '404, with Massimo looking through the zero' },
}
const never = () => () => {}

// Il file 404 è uno solo per tutto il sito: la lingua si capisce dall'indirizzo che hai aperto
export function NotFound() {
  const lang = useSyncExternalStore(never, () => (/^\/en(\/|$)/.test(location.pathname) ? 'en' : 'it'), () => 'it')
  const t = TEXT[lang]
  return (
    <div lang={lang}>
      <Oops art={disegno} label={t.label} title={t.title} text={t.text}>
        <Button href={LANGS[lang].paths.home}>{LANGS[lang].back}</Button>
      </Oops>
    </div>
  )
}
