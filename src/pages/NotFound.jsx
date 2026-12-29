import disegno from '../art/404.svg?raw'
import { Button } from '../components/Link'
import { Oops } from '../components/Oops'

export function NotFound() {
  return (
    <Oops art={disegno} title="Questa pagina non c'è" text="Il link è sbagliato oppure la pagina è stata spostata.">
      <Button href="/">Torna alla home</Button>
    </Oops>
  )
}
