import type { CSSProperties } from 'react';
import type { PositionedEvent } from '../types';

interface EventProps {
  event: PositionedEvent;
}

/**
 * Event Component
 * Renders a single calendar event with positioning and styling
 */
export default function Event({ event }: EventProps) {
  const style: CSSProperties = {
    position: 'absolute',
    top: `${event.top}px`,
    left: `${event.left}px`,
    width: `${event.width}px`,
    height: `${event.height}px`,
    boxSizing: 'border-box'
  };

  return (
    <div className="calendar-event" style={style}>
      <div className="event-content">
        <div className="event-title">Sample Item</div>
        <div className="event-location">Sample Location</div>
      </div>
    </div>
  );
}
