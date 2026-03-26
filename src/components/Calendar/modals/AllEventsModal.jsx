import { format } from 'date-fns';
import styles from './EventModal.module.css';

function AllEventsModal({
  showAllEvents,
  setShowAllEvents,
  selectedDay,
  events,
  handleDeleteEvent,
  openEditModal,
}) {
  if (!showAllEvents || !selectedDay) return null;

  const dayEvents = events[format(selectedDay, 'yyyy-MM-dd')] || [];

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h3>Events for {format(selectedDay, 'MMMM d')}</h3>

        {dayEvents.map((event, index) => (
          <div
            key={index}
            className={styles.event}
            style={{ backgroundColor: event.color }}
          >
            <span>{event.text}</span>

            <button onClick={() => openEditModal(selectedDay, event, index)}>
              Edit
            </button>

            <button onClick={() => handleDeleteEvent(selectedDay, index)}>
              ×
            </button>
          </div>
        ))}

        <button onClick={() => setShowAllEvents(false)}>Close</button>
      </div>
    </div>
  );
}

export default AllEventsModal;
