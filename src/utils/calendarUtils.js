import { startOfMonth, endOfMonth, eachDayOfInterval, getDay } from 'date-fns';

export const getCalendarDays = (currentDate) => {
  const start = startOfMonth(currentDate);
  const end = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start, end });
  const startDay = getDay(start);
  const emptyDays = Array.from({ length: startDay });

  return { days, emptyDays };
};
