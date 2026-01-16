import Event from './Event';
import type { PositionedEvent, TimeLabel } from '../types';

interface CalendarProps {
  events: PositionedEvent[];
}

/**
 * Generate time labels from 9 AM to 9 PM
 */
function generateTimeLabels(): TimeLabel[] {
  const labels: TimeLabel[] = [];
  for (let hour = 9; hour <= 21; hour++) {
    const displayHour = hour > 12 ? hour - 12 : hour;
    const period = hour >= 12 ? 'PM' : 'AM';
    const minutes = (hour - 9) * 60;
    labels.push({
      time: `${displayHour}:00 ${period}`,
      top: minutes
    });
    // Add half-hour marker
    if (hour < 21) {
      labels.push({
        time: `${displayHour}:30`,
        top: minutes + 30,
        isHalf: true
      });
    }
  }
  return labels;
}

const timeLabels = generateTimeLabels();

/**
 * Calendar Component
 * Renders the day view with time labels and event container
 */
export default function Calendar({ events }: CalendarProps) {
  return (
    <div className="calendar-wrapper">
      {/* Time labels column */}
      <div className="time-labels">
        {timeLabels.map((label, index) => (
          <div
            key={index}
            className={`time-label ${label.isHalf ? 'half-hour' : ''}`}
            style={{ top: `${label.top}px` }}
          >
            {label.time}
          </div>
        ))}
      </div>

      {/* Events container */}
      <div className="calendar-container">
        {/* Hour lines */}
        {timeLabels.map((label, index) => (
          <div
            key={index}
            className={`hour-line ${label.isHalf ? 'half-hour' : ''}`}
            style={{ top: `${label.top}px` }}
          />
        ))}

        {/* Events positioning container */}
        <div className="events-container">
          {events.map((event, index) => (
            <Event key={index} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
}
