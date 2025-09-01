import { useEffect, useState } from "react";
import Card from "../components/Card";
import { useFetch } from "../hooks/usefetch";
import Filters from "../components/Filters";

export const Movielist = ({ title, apiPath }) => {
  const { data: movies } = useFetch(apiPath);
  const [filteredMovies, setFilteredMovies] = useState([]);

  useEffect(() => {
    setFilteredMovies(movies);
  }, [movies]);

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <div>
      <main className="container">
        <h5 className="text-danger py-2 border-bottom">{title}</h5>
        <Filters movies={movies} setFilteredMovies={setFilteredMovies} />

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 py-2">
          {filteredMovies.length > 0 ? (
            filteredMovies.map((movie) => <Card key={movie.id} movie={movie} />)
          ) : (
            <p className="text-center text-muted">No movies found</p>
          )}
        </div>
      </main>
    </div>
  );
};
