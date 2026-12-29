import BilletTabel from "./BilletTabel";

function SolgteBilletter({ billetter, kunder, forestillinger, saeder, onSletBillet, sletterBilletId }) {
  return (
    <section className="solgte-billetter">
      <h2>Solgte billetter</h2>

      <BilletTabel billetter={billetter} kunder={kunder} forestillinger={forestillinger} saeder={saeder} onSletBillet={onSletBillet} sletterBilletId={sletterBilletId} />

      {billetter.length === 0 && <p>Der er endnu ikke solgt nogen billetter.</p>}
    </section>
  );
}

export default SolgteBilletter;
