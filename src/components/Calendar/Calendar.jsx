import { useState, useEffect } from 'react';
import { format, addMonths, subMonths } from 'date-fns';

import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import AddEventModal from './modals/AddEventModal';
import EditEventModal from './modals/EditEventModal';
import AllEventsModal from './modals/AllEventsModal';
import CalendarDay from './CalendarDay';

import { getCalendarDays } from '../../utils/calendarUtils';

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAllEvents, setShowAllEvents] = useState(false);

  const [eventText, setEventText] = useState('');
  const [eventColor, setEventColor] = useState('#3b82f6');
  const [editingIndex, setEditingIndex] = useState(null);

  // When the app starts, check if events were saved earlier. If yes → load them. If no → start with an empty object.
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('calendarEvents');
    return saved ? JSON.parse(saved) : {};
  });

  // Whenever the events data changes → save it to localStorage.
  useEffect(() => {
    localStorage.setItem('calendarEvents', JSON.stringify(events));
  }, [events]);

  // calls a function named getCalendarDays and extracts two values: days & emptyDays.
  const { days, emptyDays } = getCalendarDays(currentDate);

  // updates state of currentDate adding or substructing 1 month. currentDate = current month and year
  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  // creates a new Date object with the same value to use it without mutating original variable.
  const today = new Date(currentDate);

  // A modal is a small window that appears on top of the page. (day) parameter is the day user clicked.
  const openModal = (day) => {
    setSelectedDay(day); /* Stores which day user selected. */
    setShowModal(true); /* Changes modal visibility to true. */
  };

  // This function saves a new event into your calendar state, then resets the form and closes the modal
  // If event text is empty → stop function.
  // Converts the selected day into a standard format. Because it works well as an object key: events["2026-03-23"]
  // Creates an object describing the event.
  const saveEvent = () => {
    if (!eventText) return;
    const formattedDate = format(selectedDay, 'yyyy-MM-dd');
    const newEvent = { text: eventText, color: eventColor };

    // This updates the calendar data safely. (prev) - represents the previous events state.
    setEvents((prev) => {
      const dayEvents =
        prev[formattedDate] || []; /* get events for selected day*/
      return {
        ...prev,
        [formattedDate]: [...dayEvents, newEvent],
      }; /* For this specific date, create a new array of events that includes the old events plus the new event. */
    });
    //  Reset form fields
    setEventText(''); /*clears input box.*/
    setEventColor('#3b82f6'); /*resets default color.*/
    setShowModal(false); /*closes popup window.*/
  };

  // This function deletes a specific event from a specific day in your calendar
  // Parameters day - date where event exists & index - position of event in the array
  const handleDeleteEvent = (day, index) => {
    const formattedDate = format(day, 'yyyy-MM-dd');
    setEvents((prev) => {
      const dayEvents = prev[formattedDate] || [];
      const updated = dayEvents.filter((_, i) => i !== index);

      if (updated.length === 0) {
        const { [formattedDate]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [formattedDate]: updated };
    });
  };

  const openEditModal = (day, event, index) => {
    setSelectedDay(day);
    setEditingIndex(index);

    setEventText(event.text);
    setEventColor(event.color);

    setShowEditModal(true);
  };

  const updateEvent = () => {
    const formattedDate = format(selectedDay, 'yyyy-MM-dd');

    setEvents((prev) => {
      const updated = [...(prev[formattedDate] || [])];

      updated[editingIndex] = {
        text: eventText,
        color: eventColor,
      };

      return {
        ...prev,
        [formattedDate]: updated,
      };
    });

    // reset edit state
    setEditingIndex(null);
    setEventText('');
    setEventColor('#3b82f6');

    setShowEditModal(false);
  };

  return (
    <>
      <CalendarHeader
        currentDate={currentDate}
        nextMonth={nextMonth}
        prevMonth={prevMonth}
      />

      <CalendarGrid>
        {emptyDays.map((_, i) => (
          <div key={i}></div>
        ))}

        {days.map((day) => {
          return (
            <CalendarDay
              key={day}
              day={day}
              today={today}
              selectedDate={selectedDate}
              events={events}
              onSelectDay={(day) => {
                setSelectedDate(day);
                openModal(day);
              }}
              onEditEvent={openEditModal}
              onDeleteEvent={handleDeleteEvent}
              onMoreClick={(day) => {
                setSelectedDay(day);
                setShowAllEvents(true);
              }}
            />
          );
        })}
      </CalendarGrid>

      <AddEventModal
        showModal={showModal}
        setShowModal={setShowModal}
        eventText={eventText}
        setEventText={setEventText}
        eventColor={eventColor}
        setEventColor={setEventColor}
        saveEvent={saveEvent}
      />

      <EditEventModal
        showEditModal={showEditModal}
        setShowEditModal={setShowEditModal}
        eventText={eventText}
        setEventText={setEventText}
        eventColor={eventColor}
        setEventColor={setEventColor}
        updateEvent={updateEvent}
        deleteEditingEvent={() => handleDeleteEvent(selectedDay, editingIndex)}
      />

      <AllEventsModal
        showAllEvents={showAllEvents}
        setShowAllEvents={setShowAllEvents}
        selectedDay={selectedDay}
        events={events}
        onDeleteEvent={handleDeleteEvent}
        openEditModal={openEditModal}
      />
    </>
  );
}

export default Calendar;
