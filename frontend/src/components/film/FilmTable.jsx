function formaterDato(dato) {
  const parsedDato = new Date(dato);

  if (!dato || Number.isNaN(parsedDato.getTime())) {
    return "–";
  }

  return parsedDato.toLocaleDateString("da-DK", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Europe/Copenhagen",
  });
}

export default function FilmTable({ film, onDelete }) {
  return (
    <div className="film-table-wrap">
      <table className="film-table">
        <thead>
          <tr>
            <th>Titel</th>
            <th>Genre</th>
            <th>Alder</th>
            <th>Varighed</th>
            <th>Premiere</th>
            <th>Handlinger</th>
          </tr>
        </thead>

        <tbody>
          {film.length === 0 ? (
            <tr>
              <td className="film-empty" colSpan="6">
                Ingen film i denne genre.
              </td>
            </tr>
          ) : (
            film.map((filmen) => (
              <tr key={filmen.id}>
                <td className="film-title-cell">{filmen.titel}</td>

                <td>
                  <div className="film-genre-tags">
                    {filmen.genrer.map((genre) => (
                      <span className="film-genre-tag" key={genre}>
                        {genre}
                      </span>
                    ))}
                  </div>
                </td>

                <td>{filmen.alder}</td>
                <td>{filmen.varighed_min} min</td>
                <td>{formaterDato(filmen.premiere)}</td>

                <td>
                  <div className="film-actions">
                    <button className="film-action" type="button" disabled>
                      Rediger
                    </button>

                    <button className="film-action" type="button" onClick={() => onDelete(filmen)}>
                      Slet
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
