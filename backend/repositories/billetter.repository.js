import pool from '../db.js';

export async function getAllBilletter() {
  const result = await pool.query("SELECT * FROM billetter ORDER BY id");
  return result.rows;
}

export async function getBilletById(id) {
  const result = await pool.query("SELECT * FROM billetter WHERE id = $1", [id]);
  return result.rows[0];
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
