# Tastemaker Design Specification

## 1. Core Features
* [Feature 1, e.g., A form to add a new favorite item]
* [Feature 2, e.g., A grid display separating Movies, TV Shows, and Games]
* [Feature 3, e.g., A filter system to sort by category]

## 2. Data Structure
Every media item will track these specific details:
* Title (Text)
* Type (Movie, TV Show, or Game)
* [Add 1 or 2 more fields, e.g., Your Personal Review, Shareable Link, or Image URL]
## 3. UI Filtering Feature (Upcoming Upgrade)
* **Filter Controller:** A horizontal menu button bar sitting above the collection display.
* **Filter Options:** "All", "Movies", "TV Shows", and "Games".
* **Filter Behavior:** Clicking a filter button will temporarily clear out the visual grid layout display and render only the specific media objects whose `type` matches the clicked filter category, without altering the master database array inside `localStorage`.