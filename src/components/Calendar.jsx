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

  /* add event modal */
  const [showModal, setShowModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const [eventText, setEventText] = useState('');
  const [eventColor, setEventColor] = useState('#3b82f6');

  /* show All Events modal state */
  const [showAllEvents, setShowAllEvents] = useState(false);

  /* add state for events and loading them into local storage */
  const [events, setEvents] = useState(() => {
    const savedEvents = localStorage.getItem('calendarEvents');
    return savedEvents ? JSON.parse(savedEvents) : {};
  });

  /* state for events editing */
  const [editingIndex, setEditingIndex] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  /* function to open Edit modal */
  const openEditModal = (day, event, index) => {
    setSelectedDay(day);
    setEditingIndex(index);
    setEventText(event.text);
    setEventColor(event.color);
    setShowEditModal(true);
  };

  /* function to open All Events List */
  const openEventsList = (day) => {
    setSelectedDay(day);
    setShowAllEvents(true);
  };

  /* function to update events */
  const updateEvent = () => {
    const formattedDate = format(selectedDay, 'yyyy-MM-dd');

    setEvents((prevEvents) => {
      const updatedEvents = [...prevEvents[formattedDate]];

      updatedEvents[editingIndex] = {
        text: eventText,
        color: eventColor,
      };

      return {
        ...prevEvents,
        [formattedDate]: updatedEvents,
      };
    });

    setShowEditModal(false);

    // reset edit state
    setEditingIndex(null);
    setEventText('');
    setEventColor('#3b82f6');
  };

  /* delete from edit modal */
  const deleteEditingEvent = () => {
    handleDeleteEvent(selectedDay, editingIndex);
    setShowEditModal(false);

    // reset edit state
    setEditingIndex(null);
    setEventText('');
    setEventColor('#3b82f6');
  };

  /* save events in local storage */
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

  /* function for events modal and choosing event color */
  const openModal = (day) => {
    setSelectedDay(day);
    setShowModal(true);
  };

  const saveEvent = () => {
    setEventColor('#3b82f6');
    if (!eventText) return;

    const formattedDate = format(selectedDay, 'yyyy-MM-dd');

    const newEvent = {
      text: eventText,
      color: eventColor,
    };

    setEvents((prevEvents) => {
      const dayEvents = prevEvents[formattedDate] || [];

      return {
        ...prevEvents,
        [formattedDate]: [...dayEvents, newEvent],
      };
    });
    setEventText('');
    setShowModal(false);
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

          /* limiting visible events */
          const formattedDate = format(day, 'yyyy-MM-dd');
          const dayEvents = events[formattedDate] || [];

          const visibleEvents = dayEvents.slice(0, 2);
          const remainingEvents = dayEvents.length - 2;

          return (
            <div
              key={day}
              onClick={() => {
                setSelectedDate(day);
                openModal(day);
              }}
              className={`${styles.calendarDay} ${isToday ? styles.today : ''} ${isSelected ? styles.selected : ''}`}
            >
              {/*renders the day number*/}
              {format(day, 'd')}

              {/*renders events to the day. render only two events*/}
              {visibleEvents.map((event, index) => (
                <div
                  key={index}
                  className={styles.event}
                  style={{ backgroundColor: event.color }}
                  onClick={(e) => {
                    e.stopPropagation();
                    openEditModal(day, event, index);
                  }}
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
              {remainingEvents > 0 && (
                <div
                  className={styles.moreEvents}
                  onClick={(e) => {
                    e.stopPropagation();
                    openEventsList(day);
                  }}
                >
                  + {remainingEvents} more
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* add events modal */}
      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Add Event</h3>

            <input
              type="text"
              placeholder="Event name"
              value={eventText}
              onChange={(e) => setEventText(e.target.value)}
              className={styles.modalInput}
              onKeyDown={(e) => {
                if (e.key === 'Enter') saveEvent();
              }}
            />
            <div className={styles.colorPicker}>
              <p>Choose color:</p>

              <div className={styles.colors}>
                {['#3b82f6', '#22c55e', '#f97316', '#e11d48', '#8b5cf6'].map(
                  (color) => (
                    <div
                      key={color}
                      className={`${styles.colorOption} ${
                        eventColor === color ? styles.selectedColor : ''
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setEventColor(color)}
                    />
                  ),
                )}
              </div>
            </div>

            <div className={styles.modalButtons}>
              <button onClick={saveEvent}>Add</button>
              <button onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      {/* Create “All Events” Modal */}
      {showAllEvents && selectedDay && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Events for {format(selectedDay, 'MMMM d')}</h3>

            {(events[format(selectedDay, 'yyyy-MM-dd')] || []).map(
              (event, index) => (
                <div
                  key={index}
                  className={styles.event}
                  style={{ backgroundColor: event.color }}
                >
                  <span>{event.text}</span>

                  <div className={styles.eventButtons}>
                    <button
                      className={styles.editButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        openEditModal(selectedDay, event, index);
                        setShowAllEvents(false);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className={styles.deleteButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteEvent(selectedDay, index);
                      }}
                    >
                      ×
                    </button>
                  </div>
                </div>
              ),
            )}

            <button onClick={() => setShowAllEvents(false)}>Close</button>
          </div>
        </div>
      )}
      {/* add edit modal */}
      {showEditModal && (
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
              {['#3b82f6', '#22c55e', '#f97316', '#e11d48', '#8b5cf6'].map(
                (color) => (
                  <div
                    key={color}
                    className={`${styles.colorOption} ${
                      eventColor === color ? styles.selectedColor : ''
                    }`}
                    style={{ backgroundColor: color }}
                    onClick={() => setEventColor(color)}
                  />
                ),
              )}
            </div>

            <div className={styles.modalButtons}>
              <button onClick={updateEvent}>Save</button>
              <button onClick={deleteEditingEvent}>Delete</button>
              <button onClick={() => setShowEditModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Calendar;
