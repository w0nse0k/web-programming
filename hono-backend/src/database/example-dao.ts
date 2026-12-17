import pool from "./connection-pool.js";

/**
 * Example DAO Methods
 */
export async function getBook(id: string) {
  let conn;
  try {
    conn = await pool.getConnection();
    const result = await conn.execute(
      "select id, title, price, description from book where id=?",
      [id],
    );
    return result[0];
  } finally {
    if (conn) conn.release();
  }
}
