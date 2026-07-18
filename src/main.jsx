import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'



import Home from './pages/Home/Home.jsx'
import MovieDetails from './pages/Details/MovieDetails.jsx'
import Favorites from './pages/Favorites/Favorites.jsx'
import Search from './pages/Search/Search.jsx'
import Upcoming from './pages/Upcoming/Upcoming.jsx'


const Router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "movie/:id",
        element: <MovieDetails />,
      },
      {
        path: "favorites",
        element: <Favorites />,
      },
      {
        path: "search",
        element: <Search />,
      },
      {
        path: "upcoming",
        element: <Upcoming />,
      }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={Router} />
  </React.StrictMode>
)
