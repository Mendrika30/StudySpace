# 📚 StudySpace: A User-Centered Campus Study Space Finder

## 📖 Project Overview
StudySpace is a front-end prototype that helps students find and reserve study spaces on campus. It was created for the **Human-Computer Interaction (HCI)** course at BINUS University by **Group 2**, for our client William Ekapanna Rusmana. Students can choose between individual and group study, pick a location, filter seats by their preferences, and manage their bookings. It is built using HTML, CSS, JavaScript and jQuery.

* URL Link to website: [Click Here](https://mendrika30.github.io/StudySpace/)
* URL Link to website design (Figma): [Click Here](ADD-YOUR-FIGMA-LINK-HERE)

## 🎯 Purpose
The goal of this project is to:

* Help students save time by checking available study spaces before walking across campus
* Apply HCI principles: user research, UX design, usability testing and iterative improvement
* Turn a Figma design into a working front-end prototype for a real client

## 👥 Target Audience
This website is designed for:

* [✅] Students who study on campus, alone or in groups
* [✅] The client, who reviewed the prototype and the final version
* [✅] Lecturers and academic supervisors evaluating the project

Note: seat availability is **sample data** created for this assignment, not real campus data.

## 🧱 Technologies Used

* HTML5 (semantic structure: header, nav, main, sections, forms)
* CSS3 (Flexbox, Grid, custom properties, light/dark themes and responsive media queries)
* JavaScript and jQuery 3.7.1 (filters, seat availability, form validation, booking, check-in countdown)
* Google Fonts (Plus Jakarta Sans)
* Figma (wireframes and prototypes)

## 📐 Layout & Features
The website includes the following sections:

* **Home:** hero section, available study locations, benefits and a "Reserve in four steps" guide
* **Book a Spot:** a five-step booking flow (study type, location, seat, details, confirmation)
* **My Bookings:** view the current reservation, check in or cancel it, and see booking history
* **Light and Dark Mode:** a toggle in the navigation bar

Main features:

* Choose **single** or **group** study
* Browse **6 campus locations** (University Library, Student Lounge, Computer Lab, Outdoor Study Area, Study Room 1 and Study Room 2) with seating capacities
* Pick a date, start time (07:00–21:00) and duration
* Filter seats by power outlets, window, quiet area, air conditioning and comfortable seating
* Interactive seat map showing available and occupied seats
* Form validation: full name and a Student ID of 8–12 digits, with clear error messages
* **20-minute arrival confirmation:** the seat is released if the user does not check in
* One active reservation at a time

## 📱 Responsiveness
The site is optimized for:

* Laptop / Desktop
* Tablet
* Mobile

Responsive design is achieved with CSS media queries, Flexbox and Grid layouts that stack and wrap on smaller screens. Accessibility features include a skip link, labelled form fields, visible focus outlines, ARIA attributes and reduced-motion support.

## 🧪 How to Run Locally

1. Open your code editor (e.g., Visual Studio Code).
2. Clone the repository:

```
git clone https://github.com/Mendrika30/StudySpace.git
```

3. Open `index.html` in your browser, or run it with the Live Server extension.

## 📂 Folder Structure

```
StudySpace/
│
├── index.html      page structure (home, booking flow, My Bookings)
├── style.css       light/dark themes and responsive layout
├── data.js         locations, seat maps and seat features
├── app.js          jQuery logic: filters, availability, validation, booking, check-in
├── images/         photos of the study locations
└── README.md
```

## ⚙️ How the Prototype Works

* **Availability:** occupied seats are generated from the location, seat, date and hour, so the same slot always looks the same. Your own reservations also block those seats.
* **Booking flow:** choose Single or Group study → choose a location → pick a seat or table → enter details → confirmation.
* **Check-in window:** the 20-minute window starts at the scheduled start time. If the user does not check in, the reservation expires and the seat is released. Cancelling also releases the seat.
* **Storage:** reservations are saved in the browser (`localStorage`). There is no server or database.
* **Reset:** footer → "Reset demo data".

## ⚠️ Limitations
StudySpace is a front-end prototype. It uses simulated seat data and does not verify Student IDs (it only checks the format).

## 🧑‍🤝‍🧑 Usability Testing
The final prototype was tested remotely with 3 students. All completed the booking tasks, and the overall experience was rated **4.67 out of 5**.

## 👥 Team (Group 2)

* Ny Mendrika Ratovoarinoro
* Safiye Cetin
* Angeline Suzanna
* Michelle Angela Manoppo

Client: William Ekapanna Rusmana
Supervisor: Ida Bagus Kerthyayana Manuaba

## 📄 Notes

* Photos are from [Unsplash](https://unsplash.com/) and are stored in the `images/` folder.

