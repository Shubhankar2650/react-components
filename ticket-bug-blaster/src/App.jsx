import { useReducer, useState } from 'react'

import './App.css'
import TIcketForm from './components/TIcketForm'
import TicketGrid from './components/TicketGrid'
import ticketReducer from './reducer/ticketReducer'

function App() {
  const initialState = { tickets: [] }
  const [state, dispatch] = useReducer(ticketReducer, initialState);

  return (
    <>
      <div className='container'>
        <TIcketForm dispatch={dispatch} />
        <TicketGrid />
      </div>
    </>
  )
}

export default App
