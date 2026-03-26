import styles from './Calendar.module.css';
import { isSameDay, format } from 'date-fns';

export default function CalendarDay({
  day,
  today,
  selectedDate,
  events,
  onSelectDay,
  onEditEvent,
  onDeleteEvent,
  onMoreClick,
}) {
  const isToday = isSameDay(day, today);
  const isSelected = selectedDate && isSameDay(day, selectedDate);

  const formattedDate = format(day, 'yyyy-MM-dd');
  const dayEvents = events[formattedDate] || [];

  const visibleEvents = dayEvents.slice(0, 2);
  const remainingEvents = dayEvents.length - 2;

  return (
    <div
      onClick={() => onSelectDay(day)}
      className={`${styles.calendarDay} ${
        isToday ? styles.today : ''
      } ${isSelected ? styles.selected : ''}`}
    >
      {day.getDate()}

      {visibleEvents.map((event, index) => (
        <div
          key={index}
          className={styles.event}
          style={{ backgroundColor: event.color }}
          onClick={(e) => {
            e.stopPropagation();
            onEditEvent(day, event, index);
          }}
        >
          <span className={styles.eventText}>{event.text}</span>

          <button
            className={styles.deleteButton}
            onClick={(e) => {
              e.stopPropagation();
              onDeleteEvent(day, index);
            }}
          >
            ×
          </button>
        </div>
      ))}

      {remainingEvents > 0 && (
        <div
          className={styles.moreEvents}
          onClick={(e) => {
            e.stopPropagation();
            onMoreClick(day);
          }}
        >
          + {remainingEvents} more
        </div>
      )}
    </div>
  );
}
