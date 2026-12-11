# StudySpace – campus study-space finder (HCI prototype)

A front-end prototype built with HTML, CSS, JavaScript and jQuery.
Seat availability is **simulated sample data**, and reservations are saved in the
browser's `localStorage`. It does not use real university data and does not
verify student IDs (the Student ID field only checks the format: 8–12 digits).

## Files
```
index.html      page structure (home, booking flow, My Bookings)
css/style.css   light/dark themes, responsive layout
js/data.js      6 locations, photos, seat-map layouts and seat features (each location lists the study types it supports)
js/app.js       jQuery logic: filters, availability, validation, booking, countdown
```

## Run locally
Open `index.html` in a browser (or use VS Code "Live Server").

## Publish on GitHub Pages
1. Create a repository and upload everything in this folder (keep `index.html` in the root).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
3. Your site appears at `https://<username>.github.io/<repo>/`.

## How the prototype behaves
- **Availability:** occupied seats are generated deterministically from location + seat + date + hour, so the same slot always looks the same. Your own reservations also block those seats.
- **Booking flow:** 1) choose Single or Group study, 2) choose a location (only locations that support that type are shown), 3) pick a seat/table, 4) enter details, 5) confirmation.
- **Locations:** University Library (single + group), Student Lounge (single + group), Computer Lab (single only), Outdoor Study Area (single + group), Study Room 1 and Study Room 2 (group only).
- **Filters:** power outlets, near a window, quiet, air-conditioned, comfortable seating. Filters combine (AND); non-matching free seats are dimmed. Single/Group is chosen in step 1 and can be changed with the "Change" button.
- **Booking:** choose date, start time (07:00–21:00) and duration, enter name and Student ID, confirm.
- **Check-in window:** the booking is reserved for the selected date, start time and duration. The 20-minute check-in window begins at the scheduled start time. If the user does not check in within that window, the reservation expires and the seat is released. Cancelling also releases the seat.
- **One active reservation at a time** keeps the demo simple.
- **Reset:** footer → "Reset demo data".

## Photos
Photos are loaded from Unsplash URLs listed in `js/data.js`. If an image fails to load, a
purple/blue gradient is shown instead. For a more reliable final submission, download your
own photos into an `images/` folder and replace the `img` / `heroImage` values.
