import type { JSX } from 'react'
import type { Session } from '../../../shared/types'
import { useT } from '../i18n'
import Modal from '../ui/Modal'

interface Props {
  sessions: Session[]
  onCancel: () => void
  onConfirm: () => void
}

/** Closing the sessions with no running agent: nothing on disk is removed, the sessions go to the history. */
export default function CloseAsleepModal({ sessions, onCancel, onConfirm }: Props): JSX.Element {
  const t = useT()
  return (
    <Modal title={t('modals.closeAsleep.title')} onClose={onCancel}>
      <p className="hint">{t.plural('modals.closeAsleep.hint', sessions.length)}</p>
      <ul className="close-children">
        {sessions.map((s) => (
          <li key={s.id}>{s.name}</li>
        ))}
      </ul>
      <div className="modal-actions">
        <button data-testid="modal-cancel" onClick={onCancel}>
          {t('common.cancel')}
        </button>
        <button className="primary danger" data-testid="close-asleep-confirm" onClick={onConfirm}>
          {t('modals.closeAsleep.title')}
        </button>
      </div>
    </Modal>
  )
}
