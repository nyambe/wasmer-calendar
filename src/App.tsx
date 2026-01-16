import { useState, useEffect } from 'react';
import Calendar from './components/Calendar';
import { calculatePositions } from './utils/layoutEngine';
import type { CalendarEvent, PositionedEvent } from './types';
import './App.css';

// Default events as specified in the challenge
const defaultEvents: CalendarEvent[] = [
  { start: 30, end: 150 },
  { start: 540, end: 600 },
  { start: 560, end: 620 },
  { start: 610, end: 670 }
];

export default function App() {
  const [events, setEvents] = useState<PositionedEvent[]>(() => calculatePositions(defaultEvents));

  useEffect(() => {
    // Expose layOutDay function to window for testing
    window.layOutDay = (newEvents: CalendarEvent[]) => {
      const positioned = calculatePositions(newEvents);
      setEvents(positioned);
    };

    // Cleanup on unmount
    return () => {
      delete (window as Partial<Window>).layOutDay;
    };
  }, []);

  return (
    <div className="app">
      <Calendar events={events} />
    </div>
  );
}
