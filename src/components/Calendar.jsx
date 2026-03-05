import { useState, useEffect } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  addMonths,
  subMonths,
  isSameDay,
} from 'date-fns';
import styles from './Calendar.module.css';

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  /* adding state for events and losding them into local storage */
  const [events, setEvents] = useState(() => {
    const savedEvents = localStorage.getItem('calendarEvents');
    return savedEvents ? JSON.parse(savedEvents) : {};
  });

  /* saving events in local storage */
  useEffect(() => {
    try {
      localStorage.setItem('calendarEvents', JSON.stringify(events));
    } catch (error) {
      console.error('Error saving events:', error);
    }
  }, [events]);

  /* for days rendering */
  const start = startOfMonth(currentDate);
  const end = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start, end });
  const startDay = getDay(start);
  const emptyDays = Array.from({ length: startDay });

  /* weekdays array */
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  /* for navigation arrows */
  const nextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };
  const prevMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  /* Gives the current day. Used for highlighting the current day. */
  const today = new Date();

  /* function for handling events */
  const handleAddEvent = (day) => {
    const text = prompt('Enter event');

    if (!text) return;

    const formattedDate = format(day, 'yyyy-MM-dd');

    const colors = [
      '#3b82f6', // blue
      '#22c55e', // green
      '#f97316', // orange
      '#e11d48', // red
      '#8b5cf6', // purple
    ];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newEvent = {
      text,
      color: randomColor,
    };

    setEvents((prevEvents) => {
      const dayEvents = prevEvents[formattedDate] || [];

      return {
        ...prevEvents,
        [formattedDate]: [...dayEvents, newEvent],
      };
    });
  };

  /* function for deleting events */
  const handleDeleteEvent = (day, indexToDelete) => {
    const formattedDate = format(day, 'yyyy-MM-dd');

    setEvents((prevEvents) => {
      const dayEvents = prevEvents[formattedDate] || [];
      const updatedDayEvents = dayEvents.filter(
        (_, index) => index !== indexToDelete,
      );

      if (updatedDayEvents.length === 0) {
        const { [formattedDate]: _, ...rest } = prevEvents;
        return rest;
      }

      return {
        ...prevEvents,
        [formattedDate]: updatedDayEvents,
      };
    });
  };

  return (
    <>
      <div className={styles.calendarHeader}>
        <button onClick={prevMonth}>⬅</button>
        <h2>{format(currentDate, 'MMMM yyyy')}</h2>
        <button onClick={nextMonth}>➡</button>
      </div>

      {/* Weekday Labels */}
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

      {/* Calendar Days */}
      <div className={styles.calendarGrid}>
        {emptyDays.map((_, index) => (
          <div key={'empty-' + index}></div>
        ))}

        {days.map((day) => {
          const isToday = isSameDay(day, today);
          const isSelected = selectedDate && isSameDay(day, selectedDate);

          return (
            <div
              key={day}
              onClick={() => {
                setSelectedDate(day);
                handleAddEvent(day);
              }}
              className={`${styles.calendarDay} ${isToday ? styles.today : ''} ${isSelected ? styles.selected : ''}`}
            >
              {/*renders the day number*/}
              {format(day, 'd')}

              {/*renders events to the day*/}
              {events[format(day, 'yyyy-MM-dd')]?.map((event, index) => (
                <div
                  key={index}
                  className={styles.event}
                  style={{ backgroundColor: event.color }}
                >
                  <span className={styles.eventText}>{event.text}</span>

                  <button
                    className={styles.deleteButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteEvent(day, index);
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Calendar;
