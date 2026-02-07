import express from 'express';
import Cart from '../models/Cart.js';

const router = express.Router();

/* ───────── GET CART ───────── */
router.get('/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    res.json(cart || { items: [] });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ message: 'Error fetching cart', error: error.message });
  }
});

/* ───────── ADD TO CART ───────── */
router.post('/add', async (req, res) => {
  const { userId, plant } = req.body;

  if (!userId) {
    return res.status(400).json({ message: 'User ID is required' });
  }

  if (!plant || !plant._id) {
    return res.status(400).json({ message: 'Plant data is invalid' });
  }

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const plantIdString = plant._id.toString();
    const existingItem = cart.items.find(
      item => item.plantId.toString() === plantIdString
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({
        plantId: plantIdString,
        name: plant.name,
        price: plant.price,
        quantity: 1
      });
    }

    await cart.save();
    res.json(cart);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ 
      message: 'Error adding to cart', 
      error: error.message
    });
  }
});

/* ───────── REMOVE ONE ITEM (Decrease quantity) ───────── */
router.post('/remove-one', async (req, res) => {
  const { userId, plantId } = req.body;

  if (!userId || !plantId) {
    return res.status(400).json({ message: 'User ID and Plant ID are required' });
  }

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.json({ items: [] });
    }

    const plantIdString = plantId.toString();
    const existingItem = cart.items.find(
      item => item.plantId.toString() === plantIdString
    );

    if (existingItem) {
      if (existingItem.quantity > 1) {
        existingItem.quantity -= 1;
      } else {
        // If quantity is 1, remove the item completely
        cart.items = cart.items.filter(
          item => item.plantId.toString() !== plantIdString
        );
      }
      
      await cart.save();
      res.json(cart);
    } else {
      res.status(404).json({ message: 'Item not found in cart' });
    }
  } catch (error) {
    console.error('Error removing one item:', error);
    res.status(500).json({ 
      message: 'Error removing item', 
      error: error.message
    });
  }
});

/* ───────── REMOVE ITEM COMPLETELY ───────── */
router.post('/remove', async (req, res) => {
  const { userId, plantId } = req.body;

  if (!userId || !plantId) {
    return res.status(400).json({ message: 'User ID and Plant ID are required' });
  }

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.json({ items: [] });
    }

    const plantIdString = plantId.toString();
    cart.items = cart.items.filter(
      item => item.plantId.toString() !== plantIdString
    );

    await cart.save();
    res.json(cart);
  } catch (error) {
    console.error('Error removing item:', error);
    res.status(500).json({ 
      message: 'Error removing item', 
      error: error.message
    });
  }
});

/* ───────── CLEAR CART ───────── */
router.delete('/:userId', async (req, res) => {
  try {
    const result = await Cart.findOneAndDelete({ userId: req.params.userId });
    res.json({ 
      success: true, 
      message: 'Cart cleared successfully' 
    });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error clearing cart', 
      error: error.message 
    });
  }
});

export default router;