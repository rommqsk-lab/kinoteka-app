
import { useState } from 'react';
import {
  Search, Heart, Play, Film, Star, Clapperboard
} from 'lucide-react';

const movies = [
  { id: 1, title: 'Интерстеллар', year: 2014, genre: 'Фантастика', rating: '8.7', image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', description: 'Путешествие за пределы нашей галактики.' },
  { id: 2, title: 'Начало', year: 2010, genre: 'Фантастика', rating: '8.8', image: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg', description: 'Мир, в котором можно управлять снами.' },
  { id: 3, title: 'Джокер', year: 2019, genre: 'Драма', rating: '8.2', image: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg', description: 'История человека, изменившего Готэм.' },
  { id: 4, title: 'Матрица', year: 1999, genre: 'Фантастика', rating: '8.7', image: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', description: 'Что, если реальность — всего лишь программа?' },
  { id: 5, title: 'Паразиты', year: 2019, genre: 'Триллер', rating: '8.5', image: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', description: 'Две семьи. Два совершенно разных мира.' },
  { id: 6, title: 'Гладиатор', year: 2000, genre: 'Боевик', rating: '8.5', image: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg', description: 'Легенда о чести и свободе.' },
  { id: 7, title: 'Тёмный рыцарь', year: 2008, genre: 'Боевик', rating: '9.0', image: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', description: 'Готэм сталкивается с новым хаосом.' },
  { id: 8, title: 'Остров проклятых', year: 2010, genre: 'Триллер', rating: '8.2', image: 'https://image.tmdb.org/t/p/w500/4GDy0PHYX3VRXUtwK5ysFbg3kEx.jpg', description: 'Расследование, в котором всё не так просто.' }
];

const genres = ['Все', 'Фантастика', 'Драма', 'Триллер', 'Боевик'];

export default function App() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('Все');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const filtered = movies.filter(movie =>
    movie.title.toLowerCase().includes(query.toLowerCase()) &&
    (genre === 'Все' || movie.genre === genre) &&
    (!onlyFavorites || favorites.includes(movie.id))
  );

  return (
    <main className="app">
      <header className="header">
        <div className="brand"><Clapperboard size={27} /> КИНОТЕКА</div>
        <button className="fav-button" onClick={() => setOnlyFavorites(!onlyFavorites)}>
          <Heart fill={onlyFavorites ? 'currentColor' : 'none'} />
          Избранное
        </button>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">ТВОЙ МИР КИНО</span>
          <h1>Найди свой<br /><span>следующий фильм.</span></h1>
          <p>Большие истории начинаются с одного нажатия.</p>
          <button className="hero-button" onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}>
            <Play size={18} fill="currentColor" /> Смотреть каталог
          </button>
        </div>
      </section>

      <section className="catalog" id="catalog">
        <div className="section-title">
          <div>
            <span className="eyebrow">КОЛЛЕКЦИЯ</span>
            <h2>{onlyFavorites ? 'Избранное' : 'Популярные фильмы'}</h2>
          </div>
          <span className="count">{filtered.length} фильмов</span>
        </div>

        <div className="search">
          <Search size={20} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Найти фильм..." />
        </div>

        <div className="genres">
          {genres.map(item => (
            <button key={item} className={genre === item ? 'genre active' : 'genre'} onClick={() => setGenre(item)}>
              {item}
            </button>
          ))}
        </div>

        <div className="movies">
          {filtered.map(movie => (
            <article className="movie" key={movie.id}>
              <div className="poster">
                <img src={movie.image} alt={movie.title} loading="lazy" />
                <button className="heart" onClick={() => setFavorites(old => old.includes(movie.id) ? old.filter(id => id !== movie.id) : [...old, movie.id])}>
                  <Heart size={19} fill={favorites.includes(movie.id) ? '#ff3155' : 'none'} color={favorites.includes(movie.id) ? '#ff3155' : 'white'} />
                </button>
                <div className="rating"><Star size={13} fill="#ffc857" color="#ffc857" /> {movie.rating}</div>
              </div>
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <div className="meta">{movie.year} · {movie.genre}</div>
                <p>{movie.description}</p>
              </div>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <div className="empty"><Film size={35} /><p>Фильмы не найдены</p></div>}
      </section>

      <footer>КИНОТЕКА © 2026 · МИР КИНО</footer>
    </main>
  );
}
