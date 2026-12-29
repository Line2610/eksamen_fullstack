export default function FilmForm({ film, genrer, valgteGenrer, gemmer, onFilmChange, onGenreToggle, onSubmit, onClose }) {
  return (
    <div
      className="film-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !gemmer) {
          onClose();
        }
      }}
    >
      <section className="film-modal" role="dialog" aria-modal="true" aria-labelledby="ny-film-title">
        <header className="film-modal-header">
          <h2 id="ny-film-title">Opret ny film</h2>

          <button className="film-action" type="button" aria-label="Luk formular" disabled={gemmer} onClick={onClose}>
            ×
          </button>
        </header>

        <form className="film-form" onSubmit={onSubmit}>
          <label>
            Titel
            <input required maxLength="80" value={film.titel} onChange={(event) => onFilmChange("titel", event.target.value)} />
          </label>

          <label>
            Aldersgrænse
            <select value={film.alder} onChange={(event) => onFilmChange("alder", event.target.value)}>
              <option>Tilladt for alle</option>
              <option>Tilladt for børn over 7 år</option>
              <option>Tilladt for børn over 11 år</option>
              <option>Tilladt for børn over 15 år</option>
            </select>
          </label>

          <label>
            Beskrivelse
            <textarea required maxLength="200" value={film.beskrivelse} onChange={(event) => onFilmChange("beskrivelse", event.target.value)} />
          </label>

          <label>
            Varighed i minutter
            <input required type="number" min="1" step="1" value={film.varighed_min} onChange={(event) => onFilmChange("varighed_min", event.target.value)} />
          </label>

          <label>
            Premiere
            <input required type="date" value={film.premiere} onChange={(event) => onFilmChange("premiere", event.target.value)} />
          </label>

          <fieldset>
            <legend>Genrer</legend>

            <div className="film-genre-options">
              {genrer.map((genre) => (
                <label className="film-genre-option" key={genre.id}>
                  <input type="checkbox" checked={valgteGenrer.includes(genre.id)} onChange={() => onGenreToggle(genre.id)} />
                  {genre.navn}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="film-form-actions">
            <button className="film-action" type="button" disabled={gemmer} onClick={onClose}>
              Annuller
            </button>

            <button className="film-button film-button-primary" type="submit" disabled={gemmer}>
              {gemmer ? "Gemmer..." : "Opret film"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
