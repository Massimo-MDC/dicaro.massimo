import { useSyncExternalStore } from 'react'
import disegno from '../art/404.svg?raw'
import { Button } from '../components/Link'
import { Oops } from '../components/Oops'
import { LANGS } from '../lang'

const TEXT = {
  it: { title: "Questa pagina non c'è", text: 'Il link è sbagliato oppure la pagina è stata spostata.' },
  en: { title: "This page isn't here", text: 'The link is wrong or the page has been moved.', label: '404, with Massimo looking through the zero' },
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
