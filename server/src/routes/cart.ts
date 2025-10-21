import express from 'express';
import db from '../db/schema.js';

const router = express.Router();

// Get cart items for a session
router.get('/:sessionId', (req, res) => {
  try {
    const items = db.prepare(`
      SELECT ci.*, p.name, p.image_url, p.thumbnail_url
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
      WHERE ci.session_id = ?
    `).all(req.params.sessionId);

    res.json(items);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// Add item to cart
router.post('/', (req, res) => {
  try {
    const { sessionId, productId, quantity, customDesign, price } = req.body;

    const stmt = db.prepare(`
      INSERT INTO cart_items (session_id, product_id, quantity, custom_design, price)
      VALUES (?, ?, ?, ?, ?)
    `);

    const result = stmt.run(sessionId, productId, quantity, JSON.stringify(customDesign), price);

    const item = db.prepare(`
      SELECT ci.*, p.name, p.image_url, p.thumbnail_url
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
      WHERE ci.id = ?
    `).get(result.lastInsertRowid);

    res.json(item);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

// Update cart item
router.put('/:id', (req, res) => {
  try {
    const { quantity, customDesign } = req.body;

    const stmt = db.prepare(`
      UPDATE cart_items
      SET quantity = ?, custom_design = ?
      WHERE id = ?
    `);

    stmt.run(quantity, JSON.stringify(customDesign), req.params.id);

    const item = db.prepare(`
      SELECT ci.*, p.name, p.image_url, p.thumbnail_url
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
      WHERE ci.id = ?
    `).get(req.params.id);

    res.json(item);
  } catch (error) {
    console.error('Error updating cart item:', error);
    res.status(500).json({ error: 'Failed to update cart item' });
  }
});

// Remove item from cart
router.delete('/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM cart_items WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Failed to remove from cart' });
  }
});

// Clear cart for session
router.delete('/session/:sessionId', (req, res) => {
  try {
    db.prepare('DELETE FROM cart_items WHERE session_id = ?').run(req.params.sessionId);
    res.json({ success: true });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
});

export default router;
