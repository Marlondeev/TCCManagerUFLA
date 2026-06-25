import { Dropdown } from 'react-bootstrap';
import { getStatusMeta, STATUS_OPTIONS } from '../utils/status';

function StatusDropdown({ status, onChange, disabled = false }) {
  const currentStatus = getStatusMeta(status);

  function handleSelect(nextStatus) {
    if (nextStatus !== String(status)) {
      onChange(nextStatus);
    }
  }

  return (
    <Dropdown onSelect={handleSelect}>
      <Dropdown.Toggle
        size="sm"
        variant={currentStatus.variant}
        disabled={disabled}
        className={`status-dropdown-toggle${currentStatus.variant === 'warning' ? ' text-dark' : ''}`}
        aria-label={`Status atual: ${currentStatus.label}. Clique para alterar`}
      >
        {currentStatus.label}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        {STATUS_OPTIONS.map((option) => (
          <Dropdown.Item
            key={option.value}
            eventKey={option.value}
            active={option.value === String(status)}
          >
            <span className={`status-option-dot bg-${option.variant}`} aria-hidden="true" />
            {option.label}
            {option.value === String(status) && <i className="bi bi-check-lg ms-auto" aria-hidden="true" />}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default StatusDropdown;
