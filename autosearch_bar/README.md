# Autosearch Bar

A React + Vite project that implements an auto-search bar for recipes using the [dummyjson.com](https://dummyjson.com/) API.

## Features

- **Live Search:** As you type in the input field, the app fetches matching recipes from the API and displays them instantly.
- **Debounced Fetch:** The search is triggered on every input change, updating results in real-time.
- **Scrollable Results:** Results are shown in a scrollable list below the search bar.
- **Responsive UI:** The layout is centered and adapts to different screen sizes.

# How It Works

- The search input value is stored in state.
- On every change, a request is sent to `https://dummyjson.com/recipe/search?q={input}`.
- The results (`recipes`) are displayed as a list below the input.