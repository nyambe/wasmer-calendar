/**
 * Layout Engine for Calendar Events
 *
 * Handles collision detection and positioning of events according to:
 * 1. No events may visually overlap
 * 2. Colliding events MUST have the same width
 * 3. Width should be maximized while respecting the above
 */

import type { CalendarEvent, PositionedEvent, EventWithColumn } from '../types';

const CONTAINER_WIDTH = 600; // pixels (content area inside 10px padding)

/**
 * Check if two events collide (overlap in time)
 */
function eventsCollide(e1: CalendarEvent, e2: CalendarEvent): boolean {
  return !(e1.end <= e2.start || e2.end <= e1.start);
}

/**
 * Find all collision groups using union-find approach
 * Events that transitively collide are grouped together
 */
function findCollisionGroups(events: CalendarEvent[]): EventWithColumn[][] {
  if (events.length === 0) return [];

  // Initialize parent array for union-find
  const parent: number[] = events.map((_, i) => i);

  function find(i: number): number {
    if (parent[i] !== i) {
      parent[i] = find(parent[i]); // Path compression
    }
    return parent[i];
  }

  function union(i: number, j: number): void {
    const rootI = find(i);
    const rootJ = find(j);
    if (rootI !== rootJ) {
      parent[rootI] = rootJ;
    }
  }

  // Union events that collide
  for (let i = 0; i < events.length; i++) {
    for (let j = i + 1; j < events.length; j++) {
      if (eventsCollide(events[i], events[j])) {
        union(i, j);
      }
    }
  }

  // Group events by their root
  const groups = new Map<number, EventWithColumn[]>();
  for (let i = 0; i < events.length; i++) {
    const root = find(i);
    if (!groups.has(root)) {
      groups.set(root, []);
    }
    groups.get(root)!.push({ ...events[i], originalIndex: i });
  }

  return Array.from(groups.values());
}

/**
 * Assign columns to events within a collision group
 * Uses greedy approach: assign each event to the leftmost available column
 */
function assignColumns(group: EventWithColumn[]): { events: EventWithColumn[]; numColumns: number } {
  // Sort by start time, then by end time
  const sorted = [...group].sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    return a.end - b.end;
  });

  // Track end times of each column
  const columns: number[] = [];

  for (const event of sorted) {
    // Find the leftmost column where this event fits
    let placed = false;
    for (let col = 0; col < columns.length; col++) {
      if (columns[col] <= event.start) {
        event.column = col;
        columns[col] = event.end;
        placed = true;
        break;
      }
    }

    // If no column available, create a new one
    if (!placed) {
      event.column = columns.length;
      columns.push(event.end);
    }
  }

  // The number of columns needed is the max concurrent events
  const numColumns = columns.length;

  return { events: sorted, numColumns };
}

/**
 * Calculate positions for all events
 * Returns events with x, y, width, height properties
 */
export function calculatePositions(events: CalendarEvent[]): PositionedEvent[] {
  if (!events || events.length === 0) return [];

  const groups = findCollisionGroups(events);
  const positionedEvents: PositionedEvent[] = [];

  for (const group of groups) {
    const { events: columnedEvents, numColumns } = assignColumns(group);
    // const columnWidth = CONTAINER_WIDTH / numColumns; // not used anymore
    const percentageWidth = 100 / numColumns;

    for (const event of columnedEvents) {
      positionedEvents.push({
        start: event.start,
        end: event.end,
        top: event.start,
        left: event.column! * percentageWidth,
        width: percentageWidth,
        height: event.end - event.start,
        originalIndex: event.originalIndex
      });
    }
  }

  // Sort by original index to maintain input order
  return positionedEvents.sort((a, b) => a.originalIndex - b.originalIndex);
}
