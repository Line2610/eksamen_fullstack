import pool from '../db.js';

export async function getAllBilletter() {
  const result = await pool.query("SELECT * FROM billetter ORDER BY id");
  return result.rows;
}

export async function getBilletById(id) {
  const result = await pool.query("SELECT * FROM billetter WHERE id = $1", [id]);
  return result.rows[0] ?? null;
}

export async function createBillet(data) {
  const { forestilling_id, saede_id, kunde_id, koebetidspunkt, pris } = data;
  const result = await pool.query(
    `INSERT INTO billetter (forestilling_id, saede_id, kunde_id, koebetidspunkt, pris)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [forestilling_id, saede_id, kunde_id, koebetidspunkt, pris],
  );
  return result.rows[0];
}

export async function deleteBillet(id) {
  const result = await pool.query("DELETE FROM billetter WHERE id = $1 RETURNING *", [id]);
  return result.rows[0] ?? null;
}

export async function getBilletterByForestillingId(forestillingId) {
  const result = await pool.query(
    "SELECT * FROM billetter WHERE forestilling_id = $1",
    [forestillingId]
  );
  return result.rows;
}

export async function countBilletterByKundeOgForestilling(kundeId, forestillingId) {
  const result = await pool.query(
    "SELECT COUNT(*) FROM billetter WHERE kunde_id = $1 AND forestilling_id = $2",
    [kundeId, forestillingId]
  );
  return Number(result.rows[0].count);
}

export async function existsBilletForSaede(forestillingId, saedeId) {
  const result = await pool.query(
    "SELECT EXISTS (SELECT 1 FROM billetter WHERE forestilling_id = $1 AND saede_id = $2)",
    [forestillingId, saedeId]
  );
  return result.rows[0].exists;
}
