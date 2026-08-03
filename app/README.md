# Tastemaker 🎬🎮

Tastemaker is a clean, responsive, dark-themed personal web dashboard designed to log, organize, and showcase your absolute favorite movies, TV shows, and video games. 

## 🚀 Features

- **Dynamic Curated Display:** Log your media entries effortlessly using a simple input dashboard interface.
- **Persistent Local Memory:** Integrated browser-native `localStorage` data syncing ensures your logged media collection is permanently saved across browser refreshes and tab closures.
- **Instant Data Management:** One-click dynamic removal triggers to easily prune items from both your screen layout and backend storage array instantly.
- **Client-Side Category Filtering:** Smooth active state control buttons to filter down your grid interface instantly to see only Movies, only TV Shows, or only Games without breaking or modifying your master database storage.

## 🛠️ Project Architecture

```text
tastemaker/
├── problem.txt     <- Product scoping, goals, and feature exclusions
├── design.md       <- Technical data models and object property specifications
├── README.md       <- Core project documentation and structural guide
└── app/            <- Production application directory
    ├── index.html  <- Structural layout DOM architecture markup
    ├── style.css   <- Visual dark-themed styling rules and UI presentation
    └── app.js      <- Dynamic state logic, storage lifecycle, and behavior