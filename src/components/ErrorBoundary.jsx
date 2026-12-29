import { Component } from 'react'
import { Oops } from './Oops'

// Se una pagina si blocca, al posto dello schermo bianco compare questa
export class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <Oops title="Qualcosa si è bloccato" text="Ricarica la pagina. Se succede ancora, scrivimi.">
        <button className="btn" type="button" onClick={() => location.reload()}>Ricarica la pagina</button>
      </Oops>
    )
  }
}
