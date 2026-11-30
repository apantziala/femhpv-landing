FemHPV — Landing Page

A responsive, single-page showcase website for FemHPV, an Android mHealth application designed to support the secondary prevention of cervical cancer.

Live Demo: https://apantziala.github.io/femhpv-landing/

About the Project

This landing page was built with HTML5, CSS3, and Vanilla JavaScript to present the core features, clinical foundations, and user interface of my undergraduate thesis project developed at the Department of Computer Science and Biomedical Informatics, University of Thessaly (2026).

Key Highlights

Responsive Design: Adapts cleanly across desktop, tablet, and mobile screens using CSS Flexbox & Grid.

Interactive Personal Guide Demo: A JavaScript implementation of the core screening logic based on WHO (2021), EODY, and ASCCP (2019) clinical guidelines (age, HIV/immunocompromised status, and recent HPV test results).

Interactive Screenshot Gallery: Click-to-zoom lightbox showcasing the main Android screens (Home, Personal Guide, Learning & Quizzes, Symptom Calendar, and Login).

Clinical & Technical Overview: Summarizes the embedded medical protocols and the Android MVVM architecture (Kotlin, Jetpack Compose, Room SQLite, Coroutines, Gson).

Project Structure

femhpv-landing/
├── index.html       # Semantic HTML structure
├── style.css        # Custom styling, responsive grids & lightbox
├── script.js        # Clinical guideline calculator & lightbox logic
└── images/          # Application screenshots
    ├── home.JPG
    ├── guide.JPG
    ├── learning.JPG
    ├── calendar.JPG
    └── login.JPG


How to Run Locally

Clone or download this repository.

Open index.html directly in any modern web browser (or use the Live Server extension in VS Code).

Author

Aikaterini Pantziala

B.Sc. in Computer Science and Biomedical Informatics, University of Thessaly (2026)

GitHub: github.com/apantziala

LinkedIn: κατερίνα παντζίαλα

Disclaimer: FemHPV was developed as an undergraduate thesis project for educational and informational purposes. It does not replace professional medical advice, diagnosis, or treatment.
