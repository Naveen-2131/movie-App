import { useState } from "react";

const Filters = ({ movies, setFilteredMovies }) => {
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState("");

  const applyFilters = () => {
    let filtered = movies;

    if (genre) {
      filtered = filtered.filter((m) =>
        m.genre_ids?.includes(parseInt(genre))
      );
    }

    if (year) {
      filtered = filtered.filter(
        (m) => m.release_date && m.release_date.startsWith(year)
      );
    }

    if (rating) {
      filtered = filtered.filter(
        (m) => m.vote_average >= parseFloat(rating)
      );
    }

    setFilteredMovies(filtered);
  };

  return (
    <div className="d-flex gap-2 my-3 ">
      <select value={genre} className="selectbtn" onChange={(e) => setGenre(e.target.value)}>
        <option value="">All Genres</option>
        <option value="28">Action</option>
        <option value="35">Comedy</option>
        <option value="18">Drama</option>
      </select>

      <select value={year} className="selectbtn" onChange={(e) => setYear(e.target.value)}>
        <option value="">All Years</option>
        <option value="2025">2025</option>
        <option value="2024">2024</option>
        <option value="2023">2023</option>
      </select>

      <select value={rating} className="selectbtn" onChange={(e) => setRating(e.target.value)}>
        <option value="">All Ratings</option>
        <option value="8">8+</option>
        <option value="7">7+</option>
        <option value="6">6+</option>
      </select>

      <button className="applybtn bg-info border-none" onClick={applyFilters}>Apply</button>
    </div>
  );
};

export default Filters;
