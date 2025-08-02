# Movies Show React App

A simple React project to display and filter a list of movies in a grid layout.

## Features

- **Movie Grid:** Displays movies in a responsive grid using the `MoviesCard` component.
- **Search:** Filter movies by title using a search input.
- **Genre Filter:** Filter movies by genre (Action, Drama, Horror, or All).
- **Rating Filter:** Filter movies by rating (Best, Good, Average, or All).
- **Dynamic Filtering:** All filters work together, updating the displayed movies in real time.

## Project Structure

```
src/
  components/
    MoviesGrid.jsx   // Main grid and filtering logic
    MoviesCard.jsx   // Individual movie card display
  movies.json        // Movie data (local JSON file)
```

## Key Concepts Used

- **React Functional Components:** The UI is built using functional components and hooks.
- **useState:** Manages state for movies, search input, genre, and rating.
- **useEffect:** Fetches movie data on component mount.
- **Filtering Logic:** Combines multiple filters (search, genre, rating) to display relevant movies.
- **Controlled Components:** Inputs and selects are controlled by React state for real-time updates.
- **Props:** Movie data is passed to `MoviesCard` as props for display.

## Filtering Logic Explained

The filtering is performed in three steps, all combined in a single `.filter()` call:

1. **Search Filter:**  
   Checks if the movie title includes the search input (case-insensitive).
   ```js
   movie.title.toLowerCase().includes(searchInput.toLowerCase())
   ```

2. **Genre Filter:**  
   - If "All Genre" is selected (empty string), all genres are shown.
   - Otherwise, only movies with an exact genre match are shown.
   ```js
   genre === '' || movie.genre.toLowerCase() === genre.toLowerCase()
   ```

3. **Rating Filter:**  
   - **Best:** Movies with rating > 8
   - **Good:** Movies with rating between 5 and 8 (inclusive)
   - **Average:** Movies with rating < 5
   - **All:** Shows all movies
   ```js
   switch (rating) {
     case 'best':
       return movie.rating > 8;
     case 'good':
       return movie.rating >= 5 && movie.rating <= 8;
     case 'average':
       return movie.rating < 5;
     default:
       return true;
   }
   ```

All three filters are combined so that only movies matching **all** selected criteria are displayed.

## Getting Started

1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Start the app with `npm start`.
4. Ensure `movies.json` is present in the correct directory as required by your fetch path.

## Customization

- Add more genres or ratings by updating the dropdowns and filtering logic.
- Extend `MoviesCard` to show more movie details or improve styling.

---

**This project is a great starting point for learning about React state, effects, and filtering data in a