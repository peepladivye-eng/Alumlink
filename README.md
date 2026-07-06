# AlumLink - Alumni Mentorship & Discussion Platform

A premium, responsive, client-side Single-Page Application (SPA) designed to connect students with experienced alumni for career guidance, session bookings, and open discussions.

## Key Features

1. **Mentor Profiles**: Detailed listings of alumni with domain category filters, search capabilities, bios, skill tags, rating statistics, and direct booking triggers.
2. **Session Bookings**: Interactively book virtual mentorship slots based on each mentor's specific calendar availability.
3. **Open Discussion Forum**: Post questions, upvote threads, view relative post times, and reply with comments in a nested, multi-threaded panel layout.
4. **Administrative Dashboard**:
   - Live KPI overview (Total Mentors, Bookings, Active Forums, Approved Sessions).
   - Coordination table for student bookings (Pending review, Accept, Decline, Cancel actions).
   - Registry manager for alumni profiles (Add, Edit availability, Delete profiles).

## Technology Stack

- **HTML5**: Structured semantic layouts.
- **Vanilla CSS3**: Glassmorphism dashboard aesthetics, custom dark mode colors, typography imports, and smooth transitions.
- **ES6 JavaScript**: SPA router, localStorage database synchronization, state management, form submissions, and DOM renders.

## Getting Started

Because the application is designed to run entirely in the browser using relative standard scripts:

### Method 1: Direct File Open (No installation required)
Simply double-click the `index.html` file in your file explorer, or drag and drop it into any modern web browser (Chrome, Firefox, Safari, Edge).

### Method 2: Local HTTP Server (Optional)
If you want to run it via an HTTP server, you can execute one of the following commands in the workspace directory:

**Using Node (npx):**
```bash
npx serve .
```

**Using Python:**
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your browser.

## Data Persistence

The application uses the browser's `localStorage` to persist all changes (session bookings, newly registered mentors, forum posts, upvotes, and comments). To reset the application back to its default factory state, clear the browser cache or run `localStorage.clear()` in the browser developer console and refresh.
