import pool from '../db.js';

export async function getAllBilletter() {
  const result = await pool.query("SELECT * FROM billetter ORDER BY id");
  return result.rows;
}

export async function getBilletById(id) {
  const result = await pool.query("SELECT * FROM billetter WHERE id = $1", [id]);
  return result.rows[0] ?? null;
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
