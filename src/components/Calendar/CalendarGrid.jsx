import styles from './Calendar.module.css';
import { weekDays } from '../../constants/calendarConstants';

function CalendarGrid({ children }) {
  return (
    <>
      <div className={`${styles.calendarGrid} weekdayHeader`}>
        {weekDays.map((day) => (
          <div
            key={day}
            className={styles.weekday}
          >
            {day}
          </div>
        ))}
      </div>
      <div className={styles.calendarGrid}>{children}</div>{' '}
    </>
  );
}

export default CalendarGrid;
