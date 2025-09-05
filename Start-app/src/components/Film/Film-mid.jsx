import './css/film.css'
import film1 from './media/film1.png'
import film2 from './media/film2.png'
import safe from './media/safe.svg'
import left from './media/left.svg'
import right from './media/right.svg'
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

function FilmMid() {
  const [movies, setMovies] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const location = useLocation();

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);

      const query = location.search;
      const url = query
        ? `https://starts.tw1.ru/api/movies/${query}`
        : `https://starts.tw1.ru/api/movies/`;

      try {
        const res = await axios.get(url);

        const data = Array.isArray(res.data)
          ? res.data
          : res.data.results || [];

        setMovies(data);
        setCurrentIndex(0);
      } catch (err) {
        console.error("Ошибка загрузки фильмов:", err);
        setError("Не удалось загрузить фильмы. Проверьте сервер.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [location.search]);

  const nextMovie = () => {
    setCurrentIndex((prev) => (prev + 1) % movies.length);
  };

  const prevMovie = () => {
    setCurrentIndex((prev) => (prev - 1 + movies.length) % movies.length);
  };

  const currentMovie = movies[currentIndex];

  return (
    <div className="film-container">
      <div className="back-film">
        <img src={film1} alt='film1' className='film1-img' />
        <img src={film2} alt='film2' className='film2-img' />
      </div>

      <div
        className="film-content"
        style={{
            backgroundImage: currentMovie ? `url(${currentMovie.image})` : "none",
            backgroundSize: "contain",   
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",  
            backgroundColor: "#000",        
  }}
      >
        {loading && <div className="loading">Загрузка...</div>}
        {error && <div className="error">{error}</div>}

        {!loading && !error && movies.length === 0 && (
          <div className="no-movies">Нет фильмов по фильтру</div>
        )}

        {!loading && !error && movies.length > 0 && (
          <div className="film-overlay">
            <div className="film-title">{currentMovie.title}</div>
            <div className="film-overview">{currentMovie.overview || "Нет описания"}</div>
            <div className='film-bot-block'>
                <div className='film-block-but'>
                    <button className='red-play'>СМОТРЕТЬ</button>
                    <button className='trailer-but'>Трейлер</button>
                    <img src={safe} alt='safe'></img>
                </div>
                <div className='film-desk-block'>
                    <div className='reyt-text'>Рейтинг: {currentMovie.popularity}</div>
                        <div className='block-gener'>
                            <div className='gener'>Жанр: {currentMovie.genres}</div>
                            <div className='contry'>Страна: {currentMovie.production_countries}</div>
                        </div>
                    </div>
                </div>
          </div>
        )}
      </div>      
        <img src={left} alt='left' className='left-arow' onClick={prevMovie}></img>
        <img src={right} alt='right' className='right-arow' onClick={nextMovie}></img>
    </div>
  );
}

export default FilmMid;


{/* <div className="film-nav">
              <button onClick={prevMovie}>⬅️</button>
              <button onClick={nextMovie}>➡️</button>
            </div> */}