import { createContext, useContext } from 'react'

// Gli indirizzi e le parole comuni nelle due lingue. I testi delle pagine sono in src/text/
export const LANGS = {
  it: {
    lang: 'it',
    name: 'Italiano',
    paths: { home: '/', vite: '/classificatore', terra: '/gestionale', privacy: '/privacy' },
    menu: 'Principale',
    choose: 'Lingua',
    back: 'Torna alla home',
    next: 'Prossimo progetto',
    drag: 'Trascina per girarlo',
    vat: 'Partita IVA ',
  },
  en: {
    lang: 'en',
    name: 'English',
    paths: { home: '/en', vite: '/en/classifier', terra: '/en/farm-app', privacy: '/en/privacy' },
    menu: 'Main',
    choose: 'Language',
    back: 'Back to home',
    next: 'Next project',
    drag: 'Drag to turn it',
    vat: 'VAT no. IT',
  },
}

export const LangContext = createContext({ ...LANGS.it, page: 'home' })
export const useLang = () => useContext(LangContext)
