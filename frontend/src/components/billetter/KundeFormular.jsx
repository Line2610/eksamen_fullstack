function KundeFormular({ kunde, setKunde }) {
  return (
    <>
      <div className="form-group">
        <label htmlFor="fornavn">Fornavn</label>
        <input id="fornavn" value={kunde.fornavn} onChange={(e) => setKunde({ ...kunde, fornavn: e.target.value })} required />
      </div>

      <div className="form-group">
        <label htmlFor="efternavn">Efternavn</label>
        <input id="efternavn" value={kunde.efternavn} onChange={(e) => setKunde({ ...kunde, efternavn: e.target.value })} required />
      </div>

      <div className="form-group">
        <label htmlFor="telefon">Telefonnummer</label>
        <input id="telefon" type="tel" inputMode="numeric" pattern="[0-9]{8}" maxLength={8} title="Telefonnummeret skal indeholde præcis 8 cifre." value={kunde.telefon_nr} onChange={(e) => setKunde({ ...kunde, telefon_nr: e.target.value })} required />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={kunde.email} onChange={(e) => setKunde({ ...kunde, email: e.target.value })} required />
      </div>
    </>
  );
}

export default KundeFormular;
