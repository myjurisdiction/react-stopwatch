# React Stopwatch

A stopwatch component built using React and TypeScript, focusing on accurate elapsed-time measurement, efficient state management, JavaScript timers, and React component lifecycle management.

## Features

- Start, stop, resume, and reset functionality.
- Dynamic time formatting into hours, minutes, seconds, and hundredths of a second.
- Timestamp-based elapsed-time calculation to prevent timer drift.
- Preservation of accumulated duration across pause and resume operations.
- Automatic interval cleanup on component unmount.
- Keyboard-accessible interactive controls.

## Tech Stack

- React
- TypeScript
- JavaScript
- HTML5
- CSS3

## Core Concepts

| Concept                     | Implementation                                                     |
| --------------------------- | ------------------------------------------------------------------ |
| useState                    | Managing elapsed duration and active timer ID                      |
| useRef                      | Persisting timestamps across renders without triggering re-renders |
| useEffect                   | Managing interval cleanup                                          |
| Functional state updates    | Preventing stale closure issues                                    |
| JavaScript timers           | Managing setInterval and clearInterval                             |
| Derived state               | Determining whether the stopwatch is running                       |
| Timestamp-based calculation | Accounting for irregular timer execution                           |
| Accessibility               | Using semantic HTML buttons and keyboard support                   |

## How It Works

Instead of incrementing the elapsed duration by a fixed interval, the stopwatch calculates the actual time difference between consecutive timer callbacks.

**Elapsed time = Current timestamp − Previous timestamp**

This approach accounts for timer delays caused by browser scheduling, event-loop congestion, and background-tab throttling.

When the stopwatch is stopped, the remaining elapsed time since the last callback is accounted for before preserving the accumulated duration.

## Engineering Considerations

- JavaScript timers do not guarantee exact callback execution intervals.
- Mutable values that do not affect rendering are maintained using useRef.
- Functional state updates ensure duration increments are applied to the latest pending state.
- Interval cleanup prevents unnecessary background execution.
- A longer update interval can reduce rendering overhead without sacrificing elapsed-time accounting.
- A monotonic clock such as performance.now() can improve elapsed-time measurement.

## Learning Objectives

This project explores fundamental and advanced frontend engineering concepts, including React hooks, closures, asynchronous scheduling, the JavaScript event loop, state update batching, and resource cleanup.

## Problem Reference

Inspired by the Stopwatch UI coding challenge from GreatFrontEnd.
