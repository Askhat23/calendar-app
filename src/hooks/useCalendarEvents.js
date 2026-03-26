import { useState, useEffect } from 'react';
import { format } from 'date-fns';

export default function useCalendarEvents() {
  const [eventColor, setEventColor] = useState('#3b82f6');
  const [eventText, setEventText] = useState('');
  const [showModal, setShowModal] = useState(false);

  const [events, setEvents] = useState(() => {
    try {
      const savedEvents = localStorage.getItem('calendarEvents');
      return savedEvents ? JSON.parse(savedEvents) : {};
    } catch (error) {
      console.error('Error loading events:', error);
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('calendarEvents', JSON.stringify(events));
    } catch (error) {
      console.error('Error saving events:', error);
    }
  }, [events]);

  const saveEvent = (day, text, color = eventColor) => {
    if (!text) return;

    const formattedDate = format(day, 'yyyy-MM-dd');
    const newEvent = { text, color };

    setEvents((prevEvents) => {
      const dayEvents = prevEvents[formattedDate] || [];
      return {
        ...prevEvents,
        [formattedDate]: [...dayEvents, newEvent],
      };
    });

    // reset input state
    setEventText('');
    setEventColor('#3b82f6');
    setShowModal(false);
  };

  const handleDeleteEvent = (day, index) => {
    const formattedDate = format(day, 'yyyy-MM-dd');

    setEvents((prevEvents) => {
      const dayEvents = prevEvents[formattedDate] || [];
      const updatedDayEvents = dayEvents.filter((_, i) => i !== index);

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

  return {
    events,
    saveEvent,
    handleDeleteEvent,
    setEvents,
    eventColor,
    setEventColor,
    eventText,
    setEventText,
    showModal,
    setShowModal,
  };
}
