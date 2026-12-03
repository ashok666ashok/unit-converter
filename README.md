# Unit Converter

A responsive, full-stack unit conversion web application that delivers instant, accurate conversions across six everyday and scientific measurement categories.

## Features
- **6 Measurement Categories:** Supports **Temperature**, **Length**, **Area**, **Volume**, **Weight**, and **Time** (45+ units total).
- **Hub-and-Spoke Conversion Engine:** Normalizes inputs to a single base unit per category for $O(1)$ constant-time calculations and easy extensibility.
- **Live Reactive UI:** Real-time conversion updates with input validation, request cancellation (`AbortController`), and a distraction-free interface.
- **RESTful Backend API:** Clean separation of concerns across routes, controllers, and conversion services using ES Modules.

## Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express.js (ES Modules)

## Architecture Overview
Instead of maintaining $O(N^2)$ direct conversion formulas between every possible unit pair, the backend routes requests through a two-path **Hub-and-Spoke** service:
1. **Linear Categories (Length, Area, Volume, Weight, Time):** Multiplies the input by a source factor to normalize into a base unit, then divides by the target factor.
2. **Offset Category (Temperature):** Converts values through Celsius using dedicated offset rules to handle non-zero baselines accurately.

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### 1. Backend Setup
1. Navigate to the backend directory and install dependencies (`npm install`).
2. Create a `.env` file with your `PORT` and `CORS_ORIGIN`.
3. Start the server (`npm run dev`).

### 2. Frontend Setup
1. Navigate to the frontend directory and install dependencies (`npm install`).
2. Start the development server (`npm run dev`).

3. Found this project idea in [https://roadmap.sh/projects/unit-converter]
