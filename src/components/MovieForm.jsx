import React, { useState } from "react";

const MovieForm = () => {
    const [movies, setMovies] = useState([]);
    const [title, setTitle] = useState("");
    const [genre, setGenre] = useState("");
    const [year, setYear] = useState("");
    const [rating, setRating] = useState("⭐");

    const handleAddMovie = (e) => {
        e.preventDefault();
        if (!title) return;

        const newMovie = { title, genre, year, rating };
        setMovies([...movies, newMovie]);
        setTitle("");
        setGenre("");
        setYear("");
        setRating("⭐");
    };

    return (

        <div className="movie-container">
            {/* Başlık kutusu */}
            <div className="title-box">
                <h1>🎬 Film İzleyicisi Uygulaması</h1>
            </div>

            {/* Form kutusu */}
            <div className="form-box">
                <form onSubmit={handleAddMovie}>
                    <h2 className="fw-bold mb-3 fs-4 " >➕ Yeni Film Ekle</h2>
                    <div className="mb-3 text-start">
                        <label className="form-label fw-bold">Film İsmi </label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Film ismini gir"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div className="mb-3 text-start">
                        <label className="form-label fw-bold">Türü</label>
                        <select
                            className="form-select"
                            value={genre}
                            onChange={(e) => setGenre(e.target.value)}
                        >
                            <option value="" disabled selected>Seçiniz</option>
                            <option>Sci-Fi</option>
                            <option>Action</option>
                            <option>Drama</option>
                            <option>Comedy</option>
                        </select>
                    </div>

                    <div className="mb-3 text-start">
                        <label className="form-label fw-bold">Yapım Yılı</label>
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Örn:2023"
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                        />
                    </div>

                    <div className="mb-3 text-start">
                        <label className="form-label fw-bold">Puan</label>
                        <select
                            className="form-select"
                            value={rating}
                            onChange={(e) => setRating(e.target.value)}
                        >
                            <option>⭐</option>
                            <option>⭐⭐</option>
                            <option>⭐⭐⭐</option>
                            <option>⭐⭐⭐⭐</option>
                            <option>⭐⭐⭐⭐⭐</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-success btn-lg">Filmi Ekle</button>
                </form>
            </div>

            {/* Listeleme kutusu */}
            <div className="list-box mt-4 ">
                <h2>📃 İzlenen Filmler</h2>
                <ul className="list-group mb-1">
                    {movies.map((movie, index) => (
                        <li key={index} className="list-group-item mb-1">
                            <strong>{movie.title}</strong> - {movie.genre} - {movie.year} - {movie.rating}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default MovieForm;

