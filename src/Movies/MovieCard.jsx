import React from "react";
import { Link } from "react-router-dom";
import "./MovieCard.css";

const MovieCard = ({ id, poster, title, description }) => {
  return (
    <Link to={`/movie/${id}`}>
      <div className="movie-card">
        <img src={poster} alt={title} />
        <div className="movie-info-card">
          <span>{title}</span>
          <p>{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
