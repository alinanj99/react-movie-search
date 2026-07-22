export default function MovieDisplay({ movie }) {
  return (
    <div>
      <h2>{movie.Title}</h2>
      <h3>{movie.Genre}</h3>
      <img src={movie.Poster} alt={movie.Title} />
      <h3>{movie.Year}</h3>
    </div>
  );
}