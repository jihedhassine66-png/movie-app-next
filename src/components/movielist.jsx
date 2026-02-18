import Movies from '../movies.js';
import MovieCard from './moviecard.jsx';
import { useNavigate } from 'react-router-dom';

const MovieList = ({ show = false, searchResults = [], movies}) => {
    const moviesToDisplay = show ? searchResults : movies;
    const navigate = useNavigate();
    return (
        <div className="container-fluid">
            {moviesToDisplay.length > 0 ? (
                <div className="movie-grid">
                    {moviesToDisplay.map((movie, index) => (
                        <MovieCard 
                            key={ index} 
                            title={movie.title} 
                            posterUrl={movie.posterUrl}
                            description={movie.description}
                            rating={movie.rating}
                            onclick={() => navigate(`/movies/${movie.title}`)}
                        />
                    ))}
                </div>
            ) : (
                <div style={{textAlign: 'center', marginTop: '50px', color: 'var(--text-main)'}}>
                    <h3>No result found 😢</h3>
                </div>
            )}
        </div>
    );
}

export default MovieList;