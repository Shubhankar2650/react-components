import React, { createContext, useEffect, useState } from 'react'

export const context = createContext();

const BookContext = ({ children }) => {
    const [books, setBoooks] = useState([]);
    useEffect(() => {
        fetch('/books.json')
            .then(res => res.json())
            .then(data => setBoooks(data));
    }, [])
    return (
        <context.Provider value={{ books }}>
            {children}
        </context.Provider>
    )
}

export default BookContext