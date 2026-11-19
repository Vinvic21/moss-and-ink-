import { useOpenStatus } from '../hooks/useOpenStatus.js';

export default function StatusChip({ className = '' }) {
  const status = useOpenStatus();
  if (!status) return <span className={`status status--empty ${className}`.trim()} aria-hidden="true" />;
  return (
    <p className={`status ${status.isOpen ? 'status--open' : 'status--closed'} ${className}`.trim()}>
      <span className="status__dot" aria-hidden="true" />
      {status.label}
    </p>
  );
}
