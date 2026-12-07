import pool from ../backend/db.js;

export async function getAllbilletter(){
    const result = await pool.query("SELECT * FROM billetter ORDER BY id");
    return result.rows;
}

export async function getBilletbyid(id){
    const result = await pool.query("SELECT * FROM billetter WHERE id = $1", [id]);
    return result.rows[0];
}


export async function getBilletterByForestillingId(id){
const result = await pool.query
    "SELECT * FROM billetter WHERE forestilling_id = $1",[forestillingId];
return result.rows;
}


export async function countBilletterByKundeOgForestilling(){
const result = await pool.query(
    "SELECT COUNT(*) FROM billetter WHERE kunde_id = $1 AND forestilling_id = $2",
    [kundeId, forestillingId]
);
return Number(result.rows[0].count);
}


export async function existsBilletForSaede (){
    const result = await pool.query(
    "SELECT EXISTS (SELECT 1 FROM billetter WHERE forestilling_id = $1 AND saede_id = $2)",
    [forestillingId, saedeId]
);
return result.rows[0].exists;
}