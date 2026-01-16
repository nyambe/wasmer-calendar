/**
 * Shared type definitions for the calendar application
 */

/** Input event format - minutes since 9 AM */
export interface CalendarEvent {
  start: number;
  end: number;
}

/** Event with calculated position for rendering */
export interface PositionedEvent extends CalendarEvent {
  top: number;
  left: number;
  width: number;
  height: number;
  originalIndex: number;
}

/** Time label for the calendar sidebar */
export interface TimeLabel {
  time: string;
  top: number;
  isHalf?: boolean;
}

/** Internal type for events during column assignment */
export interface EventWithColumn extends CalendarEvent {
  originalIndex: number;
  column?: number;
}

/** Extend Window interface to include layOutDay */
declare global {
  interface Window {
    layOutDay: (events: CalendarEvent[]) => void;
  }
}
