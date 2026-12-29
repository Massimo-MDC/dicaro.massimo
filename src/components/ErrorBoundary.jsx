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
    const en = document.documentElement.lang === 'en'
    return (
      <Oops title={en ? 'Something got stuck' : 'Qualcosa si è bloccato'} text={en ? 'Reload the page. If it happens again, write to me.' : 'Ricarica la pagina. Se succede ancora, scrivimi.'}>
        <button className="btn" type="button" onClick={() => location.reload()}>{en ? 'Reload the page' : 'Ricarica la pagina'}</button>
      </Oops>
    )
  }
}
