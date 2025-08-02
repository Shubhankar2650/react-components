import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import BookContext from './BookContext'
import BookList from './components/BookList'
import Error from './components/Error'
import BookDetails from './components/BookDetails'

function App() {

  return (
    <>
      <BookContext>
        <Router>
          <Routes>
            <Route path="/" element={<BookList />} />
            <Route path='/books/:id' element={<BookDetails />} />
            <Route path='*' element={<Error />} />
          </Routes>
        </Router>
      </BookContext>
    </>
  )
}

export default App
