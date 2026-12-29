import '../styles/error.css'
import { Art } from './Art'

// La struttura comune alla pagina 404 e alla pagina di blocco
export function Oops({ title, text, art, children }) {
  return (
    <div className="oops">
      <div>
        {art && <Art svg={art} />}
        <div className="say">
          <div>
            <h1 className="h-big">{title}</h1>
            <p>{text}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
