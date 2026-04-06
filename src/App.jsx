import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import MovieList from './components/movielist.jsx';
import Header from './components/header.jsx';
import AddMovie from './components/addmovie.jsx';
import Filter from './components/filter.jsx';
import { Route, Routes } from 'react-router-dom';
import MovieDetail from './components/moviedetail.jsx';
import './index.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [show, setShow] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [movies, setMovies] = useState([]); 
  const [showfilterform, setShowFilterForm] = useState(false);
  const [originalMovies, setOriginalMovies] = useState([]); 
  
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme((curr) => (curr === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  useEffect(() => {
    const fetchMovies = async () => {
      const query = searchTerm !== "" ? searchTerm : "robot";
      
      try {
        const res = await axios.get(`https://www.omdbapi.com/?s=${query}&apikey=5cbde899`);
        if (res.data.Search) {
          const FormattedMovies = res.data.Search.map((movie) => ({
            id: movie.imdbID,
            title: movie.Title,
            description: "Description non disponible en mode recherche",
            posterUrl: movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300?text=No+Image",
            rating: "N/A", 
            trailerLink: `https://www.youtube.com/embed/${movie.imdbID}`
          }));
          
          setMovies(FormattedMovies);
          setOriginalMovies(FormattedMovies);
        } else {
          setMovies([]);
        }
      } catch (error) {
        console.error("Erreur lors du chargement des films :", error);
      }
    };

    fetchMovies();
  }, [searchTerm]);

  return (
    <Routes>
      <Route path="/" element={
        <div className="App">
          <Header 
            searchTerm={searchTerm} 
            setSearchTerm={setSearchTerm}
            setShow={setShow}
            searchResults={movies}
            setShowAddForm={setShowAddForm}
            setShowFilterForm={setShowFilterForm}
            theme={theme}             
            toggleTheme={toggleTheme} 
          />
          
          <h1 style={{
            textAlign:'center', 
            margin: '40px 0', 
            fontWeight: '800', 
            fontSize: '3rem', 
            letterSpacing: '-1px',
            color: 'var(--text-main)' 
          }}>
            Trending Movies
          </h1>

          {showAddForm && <AddMovie movies={movies} setMovies={setMovies} setShowAddForm={setShowAddForm} />}
          
          {showfilterform && <Filter onApply={(min, max) => {
            setMovies(originalMovies.filter(m => {
              if (m.rating === "N/A") return true; 
              return m.rating >= min && m.rating <= max;
            }));
          }} setShowFilterForm={setShowFilterForm} />}
          <MovieList show={true} searchResults={movies} movies={movies} />
        </div>
      } />
      <Route path="/movies/:title" element={<MovieDetail movies={movies} />} />
    </Routes>
  );
}

export default App;