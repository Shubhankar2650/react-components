import React from 'react'

const tickerReducer = ({ state, action }) => {
    switch (action.key) {
        case "ADD_TICKET":
            return {
                ...state,
                tickets: action.payload
            }
        case "UPDATE_TICKET":
            return {
                ...state,
                tickets: state.tickets.map((ticket) =>
                    ticket.id === action.payload.id ? action.payload : ticket
                )
            }
        case "DELETE_TICKET":
            return {
                ...state,
                tickets: state.tickets.filter((ticket) => ticket.id !== action.payload.id)
            }
        default:
            break;
    }
}

export default tickerReducer