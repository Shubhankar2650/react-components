import React, { useContext } from 'react'
import BookContext, { context } from '../BookContext';
import { useLocation, useSearchParams } from 'react-router-dom';


const BookList = () => {
    const { books } = useContext(context);
    // 📌 useLocation.search() ->  it gives the query string

    // const queryString = new URLSearchParams(useLocation().search);
    // console.log(queryString);
    // const search = queryString.get('search') || "";
    // console.log(search);

    // 📌  Another way to achieve the same feature.
    const [searchParams, setSearchParams] = useSearchParams();
    console.log(searchParams.get('search'));
    return (
        <div>
            <h1> Book List </h1>
            <ul>
                {
                    books.map((book) => {
                        return <li key={book.id}>{`${book.title} by ${book.author}`} hhh</li>
                    })
                }
            </ul>
        </div>
    )
}

export default BookList