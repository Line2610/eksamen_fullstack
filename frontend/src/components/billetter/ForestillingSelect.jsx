function ForestillingSelect({ forestillinger, forestillingId, onChange }) {
  return (
    <div className="form-group">
      <label htmlFor="forestilling">Forestilling</label>

      <select id="forestilling" value={forestillingId} onChange={(e) => onChange(e.target.value)} required>
        <option value="">Vælg forestilling</option>

        {forestillinger.map((forestilling) => (
          <option key={forestilling.id} value={forestilling.id}>
            {forestilling.titel} - {new Date(forestilling.starttidspunkt).toLocaleString("da-DK")}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ForestillingSelect;
