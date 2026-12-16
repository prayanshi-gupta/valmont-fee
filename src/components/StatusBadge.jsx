// Maps a status string to a badge color family. One place to keep the
// mapping so Lost & Found and Tenant Applications stay visually consistent.
const TONE_MAP = {
  Submitted: 'info',
  'Under Review': 'info',
  'Additional Information Required': 'warn',
  Approved: 'good',
  Rejected: 'bad',
  'Ready for Collection': 'good',
  'Delivery Requested': 'info',
  'Delivery Under Review': 'warn',
  'Delivery Approved': 'good',
  Completed: 'good',
  Draft: 'neutral',
  Pending: 'warn',
}

function StatusBadge({ status }) {
  const tone = TONE_MAP[status] || 'neutral'
  return <span className={`status-badge tone-${tone}`}>{status}</span>
}

export default StatusBadge
