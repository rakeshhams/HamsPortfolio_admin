// utils/dateUtils.js
import { formatDistanceToNowStrict, differenceInHours, differenceInDays, format } from 'date-fns';

/**
 * Format a date to show relative time or a specific format.
 * - Within 1 hour: "X minutes ago".
 * - After 1 hour but within 24 hours: "X hours ago".
 * - After 24 hours but within 3 days: "X days ago".
 * - After 3 days: "YYYY-MM-DD".
 * @param {string | Date} date - The date to format.
 * @returns {string} - The formatted date string.
 */
export const formatDate = (date) => {
  const parsedDate = new Date(date);
  const now = new Date();

  const hoursDifference = differenceInHours(now, parsedDate);
  const daysDifference = differenceInDays(now, parsedDate);

  if (hoursDifference < 1) {
    // Less than 1 hour
    return `${formatDistanceToNowStrict(parsedDate, { unit: 'minute' })} ago`;
  } else if (hoursDifference < 24) {
    // Between 1 hour and 24 hours
    return `${formatDistanceToNowStrict(parsedDate, { unit: 'hour' })} ago`;
  } else if (daysDifference <= 3) {
    // Between 1 day and 3 days
    return `${daysDifference} ${daysDifference === 1 ? 'day' : 'days'} ago`;
  } else {
    // More than 3 days
    return format(parsedDate, 'yyyy-MM-dd');
  }
};
