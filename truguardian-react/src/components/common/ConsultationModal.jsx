import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import GuardMark from './GuardMark'

const STORAGE_KEY = 'tg_modal_dismissed'
const POPUP_DELAY = 30000

export default function ConsultationModal() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return
    const timer = setTimeout(() => setOpen(true), POPUP_DELAY)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  function close() {
    setOpen(false)
    sessionStorage.setItem(STORAGE_KEY, '1')
  }

  return (
    <div
      className={`modal-overlay ${open ? 'show' : ''}`}
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="tgTitle">
        <button className="modal-close" aria-label="Close" onClick={close}>
          &times;
        </button>
        <div className="modal-badge">
          <GuardMark className="gm" style={{ color: '#fff' }} />
        </div>
        <span className="eyebrow">Free Consultation</span>
        <h3 id="tgTitle">Let us watch over your loved one</h3>
        <p className="msub">
          Request a callback and a member of our team will be in touch — whenever suits you, with no
          obligation at all.
        </p>
        <Link to="/request-consultation" className="btn btn-mar modal-submit" onClick={close}>
          Request a Callback
        </Link>
        <button className="modal-dismiss" type="button" onClick={close}>
          No thanks, just browsing
        </button>
      </div>
    </div>
  )
}
