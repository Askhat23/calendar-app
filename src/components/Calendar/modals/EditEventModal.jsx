import styles from './EventModal.module.css';

function EditEventModal({
  showEditModal,
  setShowEditModal,
  eventText,
  setEventText,
  eventColor,
  setEventColor,
  updateEvent,
  deleteEditingEvent,
}) {
  if (!showEditModal) return null;

  const colors = ['#3b82f6', '#22c55e', '#f97316', '#e11d48', '#8b5cf6'];

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h3>Edit Event</h3>

        <input
          type="text"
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
          <button onClick={updateEvent}>Save</button>
          <button onClick={deleteEditingEvent}>Delete</button>
          <button onClick={() => setShowEditModal(false)}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default EditEventModal;
