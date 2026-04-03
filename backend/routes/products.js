const express = require("express");
const router = express.Router();
const pool = require("../db");

router.get("/", async (req, res) => {
  try {
    const { sort_by = "PRICE_HIGH", category = "", title_search = "", rating = "" } = req.query;

    let conditions = [];
    let values = [];
    let idx = 1;

    if (category !== "") {
      conditions.push(`category_id = $${idx++}`);
      values.push(parseInt(category));
    }

    if (title_search !== "") {
      conditions.push(`LOWER(title) LIKE $${idx++}`);
      values.push(`%${title_search.toLowerCase()}%`);
    }

    if (rating !== "") {
      conditions.push(`rating >= $${idx++}`);
      values.push(parseFloat(rating));
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const orderClause = sort_by === "PRICE_LOW" ? "ORDER BY price ASC" : "ORDER BY price DESC";

    const query = `
      SELECT id, title, brand, price, rating, image_url, description, availability, total_reviews, category_id, is_prime_deal
      FROM products
      ${whereClause}
      ${orderClause}
    `;

    const result = await pool.query(query, values);

    const products = result.rows.map(p => ({
      id: p.id,
      title: p.title,
      brand: p.brand,
      price: p.price,
      rating: parseFloat(p.rating),
      image_url: p.image_url,
      description: p.description,
      availability: p.availability,
      total_reviews: p.total_reviews,
      category_id: p.category_id,
      is_prime_deal: p.is_prime_deal,
    }));

    res.json({ products });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/prime-deals",async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, title, brand, price, rating, image_url FROM products WHERE is_prime_deal = TRUE ORDER BY rating DESC LIMIT 10"
    );

    const prime_deals = result.rows.map(p => ({
      id: p.id,
      title: p.title,
      brand: p.brand,
      price: p.price,
      rating: parseFloat(p.rating),
      image_url: p.image_url,
    }));

    res.json({ prime_deals });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});


router.get("/:id",async (req, res) => {
  try {
    const { id } = req.params;

    const productResult = await pool.query(
      "SELECT * FROM products WHERE id = $1",
      [id]
    );

    if (productResult.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }

    const p = productResult.rows[0];

    
    const similarResult = await pool.query(
      `SELECT p.id, p.title, p.brand, p.price, p.rating, p.image_url, p.description, p.availability, p.total_reviews
       FROM similar_products sp
       JOIN products p ON sp.similar_product_id = p.id
       WHERE sp.product_id = $1
       LIMIT 4`,
      [id]
    );

    const similar_products = similarResult.rows.map(s => ({
      id: s.id,
      title: s.title,
      brand: s.brand,
      price: s.price,
      rating: parseFloat(s.rating),
      image_url: s.image_url,
      description: s.description,
      availability: s.availability,
      total_reviews: s.total_reviews,
    }));

    res.json({
      id: p.id,
      title: p.title,
      brand: p.brand,
      price: p.price,
      rating: parseFloat(p.rating),
      image_url: p.image_url,
      description: p.description,
      availability: p.availability,
      total_reviews: p.total_reviews,
      similar_products,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
