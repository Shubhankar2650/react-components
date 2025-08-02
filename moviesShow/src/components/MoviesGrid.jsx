import React, { useEffect, useState } from 'react'
import MoviesCard from './MoviesCard';

const MoviesGrid = () => {
    const [movies, setMovies] = useState([]);
    const [searchInput, setSearchInput] = useState('');
    const [genre, setGenre] = useState('');
    const [rating, setRating] = useState('');
    // const [filteredMovies, setFilteredMovies] = useState([]);


    const fetchData = async () => {
        const response = await fetch('movies.json');
        const data = await response.json();
        console.log(data);
        await setMovies(data);
        // await setFilteredMovies(data);
    }

    useEffect(() => {
        fetchData();
    }, [])

    const handleSearchChange = (e) => {
        // console.log(e.target.value);
        setSearchInput(e.target.value);
    }

    const handleGenreChange = (e) => {
        // console.log(e.target.value);
        setGenre(e.target.value);
    }

    const filteredSearchMovies = (movie) => {
        return movie.title.toLowerCase().includes(searchInput.toLowerCase());
    }

    const filteredGenreMovies = (movie) => {
        return genre === '' || movie.genre.toLowerCase() === genre.toLowerCase();

    }

    const handleRatingChange = (e) => {
        setRating(e.target.value);
    }

    const filteredRating = (movie) => {
        // Implement rating filter logic here 
        switch (rating) {
            case 'All':
                return true;
            case 'best':
                return movie.rating > 8;
            case 'good':
                return movie.rating >= 5 && movie.rating <= 8;
            case 'average':
                return movie.rating < 5;
            default:
                return true; // If no filter is selected, show all movies
        }
    }

    const filteredMovies = movies.filter((movie) => {
        return filteredSearchMovies(movie) &&
            filteredRating(movie) &&
            filteredGenreMovies(movie);
    })


    return (
        <>
            <input type="text" name="search" id="search" className='search-input' value={searchInput} onChange={(e) => handleSearchChange(e)} />
            <div className='filter-bar'>

                <select className="filter-dropdown" id="" value={genre} onChange={handleGenreChange}>
                    <option value="" >All Genere</option>
                    <option value="action">Action</option>
                    <option value="drama">Drama</option>
                    <option value="horror">Horror</option>
                </select>


                <select name="" id="" value={rating} onChange={handleRatingChange} className='filter-dropdown'>
                    <option value="">All</option>
                    <option value="best">Best</option>
                    <option value="good">Good</option>
                    <option value="average">average</option>
                </select>
            </div>
            < div className='movies-grid' >
                {
                    filteredMovies.map((movie) => (
                        <MoviesCard key={movie.id} movie={movie} />
                    ))
                }
            </div >
        </>
    )
}

export default MoviesGrid