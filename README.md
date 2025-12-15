# India Post Dynamic Mail Route Simulator

An AI-driven logistics simulation platform for India Post, featuring dynamic routing, multi-modal transport (Road, Rail, Air, Water), and international connectivity.

## Features
- **Route Planner**:
 AC-driven A* routing with "Fastest", "Reliable", "Cheapest", and "Eco" modes.
- **Global Network**:
 Includes major Indian cities and international hubs (London, NY, Dubai, etc.).
- **Live Tracking**:
 Book consignments and track them in real-time.
- **Disruption Simulator**:
 Simulate network delays and see automatic re-routing.

## Prerequisites
- Node.js installed.
- Live server for starting the server in system

## How to Run

1.  **Install Dependencies** (First time only):
    ```bash
    npm install
    ```

2.  **Start the Backend Server**:
    ```bash
    node server.js
    ```
    The server will start at `http://localhost:3000`.

3.  **Open the Application**:
    Open your browser and navigate to:
    [http://localhost:3000](http://localhost:3000)


## TECH USED
      front end
      html
      js
      backend
      java srcipt 
      json  

## API Endpoints
- `POST /api/book`: Book a new consignment.
- `GET /api/track/:id`: Track a consignment by ID.

## Data Persistence
Consignment data is saved to `consignments.json` in the root directory.
##Developed by Md Firdaush 
 ✨🚀
