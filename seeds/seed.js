import pool from "../config/db.js";

const seed = async () => {
  try {
    await pool.query(`
      INSERT INTO users (name, email)
      VALUES
      ('Bisma', 'bisma@gmail.com'),
      ('Ali', 'ali@gmail.com'),
      ('Sara', 'sara@gmail.com');
    `);

    console.log("✅ Seed data inserted");
  } catch (err) {
    console.error(err);
  } finally {
    pool.end();
  }
};

seed();