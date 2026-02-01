# Architecture – Real-Time Collaborative Canvas

This document explains the architecture and design decisions of the real-time multi-user drawing application.

---

## 1. Data Flow Diagram

The data flow between users and the server is as follows:

User A (Canvas)
│ draw-progress / draw-end
▼
WebSocket (Client)
│
▼
Node.js Server (Socket.io)
│
│ broadcast updates
▼
WebSocket (Clients)
│
▼
User B / User C (Canvas)



When a user draws on the canvas, drawing events are sent to the server using WebSockets.  
The server updates the shared canvas state and broadcasts the drawing updates to all connected users in real-time.

---

## 2. WebSocket Protocol

### Events Sent from Client to Server

- `join-room` – Join a shared drawing room  
- `draw-progress` – Live drawing points while the user is drawing  
- `draw-end` – Final stroke data when the user finishes drawing  
- `undo` – Request to undo the last global drawing operation  
- `redo` – Request to redo the last undone drawing operation  

### Events Sent from Server to Client

- `draw-progress` – Broadcast live drawing updates to other users  
- `draw-end` – Broadcast completed drawing stroke  
- `state-sync` – Send full canvas state (on join, undo, redo)

### Message Format Example

```json
{
  "type": "draw-end",
  "payload": {
    "color": "#00ff00",
    "width": 3,
    "points": [
      { "x": 100, "y": 150 },
      { "x": 110, "y": 160 }
    ]
  }
}
