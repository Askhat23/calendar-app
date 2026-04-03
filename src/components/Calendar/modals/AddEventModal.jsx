import styles from './EventModal.module.css';

function AddEventModal({
  showModal,
  setShowModal,
  eventText,
  setEventText,
  eventColor,
  setEventColor,
  saveEvent,
}) {
  if (!showModal) return null;

  const colors = ['#3b82f6', '#22c55e', '#f97316', '#e11d48', '#8b5cf6'];

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h3>Add Event</h3>

        <input
          type="text"
          placeholder="Event name"
          value={eventText}
          onChange={(e) => setEventText(e.target.value)}
          className={styles.modalInput}
        />

        <div className={styles.colors}>
          {colors.map((color) => (
            <div
              key={color}
              className={`${styles.colorOption} ${
                eventColor === color ? styles.selectedColor : ''
              }`}
              style={{ backgroundColor: color }}
              onClick={() => setEventColor(color)}
            />
          ))}
        </div>

        <div className={styles.modalButtons}>
          <button onClick={saveEvent}>Save</button>
          <button onClick={() => setShowModal(false)}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default AddEventModal;
