const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// SQLite Database
const dbPath = path.join(__dirname, 'fashionfusion.db');
const db = new sqlite3.Database(dbPath);

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'fashionfusion-secret-key-2024';

// Initialize database
function initializeDatabase() {
  db.serialize(() => {
    // Create tables
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      image_url TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      category_id INTEGER,
      image_url TEXT,
      in_stock BOOLEAN DEFAULT 1
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS product_variants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER,
      size TEXT,
      color TEXT,
      stock_quantity INTEGER DEFAULT 0
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS wishlists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      product_id INTEGER,
      UNIQUE(user_id, product_id)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS carts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER UNIQUE
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS cart_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      cart_id INTEGER,
      product_id INTEGER,
      variant_id INTEGER,
      quantity INTEGER DEFAULT 1,
      UNIQUE(cart_id, product_id, variant_id)
    )`);

    // Insert sample data
    db.get("SELECT COUNT(*) as count FROM categories", (err, row) => {
      if (row.count === 0) {
        const categories = [
          ['Men', 'men', 'https://images.unsplash.com/photo-1617137968427-85924c800a22?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80'],
          ['Women', 'women', 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80'],
          ['Accessories', 'accessories', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=958&q=80']
        ];

        const insertCategory = db.prepare("INSERT INTO categories (name, slug, image_url) VALUES (?, ?, ?)");
        categories.forEach(cat => insertCategory.run(cat));
        insertCategory.finalize();

        // Insert sample products
        const products = [
          ['Classic White T-Shirt', 'A comfortable and versatile white t-shirt made from 100% organic cotton.', 29.99, 1, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'],
          ['Floral Summer Dress', 'Light and airy floral dress perfect for summer days.', 59.99, 2, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'],
          ['Denim Jacket', 'Classic denim jacket with a modern fit.', 79.99, 1, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'],
          ['Striped Blouse', 'Elegant striped blouse for casual or office wear.', 45.99, 2, 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'],
          ['Leather Handbag', 'Genuine leather handbag with multiple compartments.', 129.99, 3, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'],
          ['Casual Sneakers', 'Comfortable sneakers for everyday wear.', 89.99, 1, 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80']
        ];

        const insertProduct = db.prepare("INSERT INTO products (name, description, price, category_id, image_url) VALUES (?, ?, ?, ?, ?)");
        products.forEach((product, index) => {
          insertProduct.run(product, function(err) {
            if (!err) {
              // Insert variants for each product
              const variantStmt = db.prepare("INSERT INTO product_variants (product_id, size, color, stock_quantity) VALUES (?, ?, ?, ?)");
              const sizes = ['S', 'M', 'L', 'XL'];
              sizes.forEach(size => {
                variantStmt.run(this.lastID, size, 'White', 10);
              });
              variantStmt.finalize();
            }
          });
        });
        insertProduct.finalize();

        console.log('Sample data inserted successfully');
      }
    });
  });
}

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Test route
app.get('/api', (req, res) => {
  res.json({ message: 'FashionFusion API is running with SQLite!' });
});

// User Registration
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  db.get("SELECT id FROM users WHERE email = ?", [email], async (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (row) {
      return res.status(400).json({ error: 'User already exists' });
    }

    try {
      const saltRounds = 10;
      const passwordHash = await bcrypt.hash(password, saltRounds);

      db.run(
        "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
        [name, email, passwordHash],
        function(err) {
          if (err) {
            return res.status(500).json({ error: 'Error creating user' });
          }

          const token = jwt.sign(
            { userId: this.lastID, email: email },
            JWT_SECRET,
            { expiresIn: '24h' }
          );

          res.status(201).json({
            message: 'User created successfully',
            user: { id: this.lastID, name, email },
            token
          });
        }
      );
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });
});

// User Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  db.get(
    "SELECT id, name, email, password_hash FROM users WHERE email = ?",
    [email],
    async (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      if (!row) {
        return res.status(400).json({ error: 'Invalid credentials' });
      }

      try {
        const validPassword = await bcrypt.compare(password, row.password_hash);
        if (!validPassword) {
          return res.status(400).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
          { userId: row.id, email: row.email },
          JWT_SECRET,
          { expiresIn: '24h' }
        );

        res.json({
          message: 'Login successful',
          user: { id: row.id, name: row.name, email: row.email },
          token
        });
      } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  );
});

// Get all products
app.get('/api/products', (req, res) => {
  const { category, price_range, search, sort_by } = req.query;
  
  let query = `
    SELECT p.*, c.name as category_name, c.slug as category_slug 
    FROM products p 
    LEFT JOIN categories c ON p.category_id = c.id 
    WHERE p.in_stock = 1
  `;
  const params = [];

  if (category && category !== 'all') {
    query += ` AND c.slug = ?`;
    params.push(category);
  }

  if (search) {
    query += ` AND (p.name LIKE ? OR p.description LIKE ?)`;
    params.push(`%${search}%`, `%${search}%`);
  }

  if (price_range && price_range !== 'all') {
    if (price_range === '0-50') {
      query += ` AND p.price <= 50`;
    } else if (price_range === '50-100') {
      query += ` AND p.price > 50 AND p.price <= 100`;
    } else if (price_range === '100+') {
      query += ` AND p.price > 100`;
    }
  }

  if (sort_by) {
    switch (sort_by) {
      case 'price-low':
        query += ` ORDER BY p.price ASC`;
        break;
      case 'price-high':
        query += ` ORDER BY p.price DESC`;
        break;
      case 'newest':
        query += ` ORDER BY p.id DESC`;
        break;
      default:
        query += ` ORDER BY p.id ASC`;
    }
  } else {
    query += ` ORDER BY p.id ASC`;
  }

  db.all(query, params, (err, products) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    // Get variants for each product
    const productsWithVariants = products.map(product => {
      return new Promise((resolve) => {
        db.all(
          "SELECT * FROM product_variants WHERE product_id = ?",
          [product.id],
          (err, variants) => {
            resolve({ ...product, variants: variants || [] });
          }
        );
      });
    });

    Promise.all(productsWithVariants).then(results => {
      res.json(results);
    });
  });
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const { id } = req.params;
  
  db.get(
    `SELECT p.*, c.name as category_name 
     FROM products p 
     LEFT JOIN categories c ON p.category_id = c.id 
     WHERE p.id = ?`,
    [id],
    (err, product) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      db.all(
        "SELECT * FROM product_variants WHERE product_id = ?",
        [id],
        (err, variants) => {
          res.json({ ...product, variants: variants || [] });
        }
      );
    }
  );
});

// Cart endpoints
app.get('/api/cart', authenticateToken, (req, res) => {
  const userId = req.user.userId;

  db.get("SELECT * FROM carts WHERE user_id = ?", [userId], (err, cart) => {
    if (err || !cart) {
      return res.json([]);
    }

    db.all(
      `SELECT ci.*, p.name, p.price, p.image_url, pv.size, pv.color
       FROM cart_items ci
       LEFT JOIN products p ON ci.product_id = p.id
       LEFT JOIN product_variants pv ON ci.variant_id = pv.id
       WHERE ci.cart_id = ?`,
      [cart.id],
      (err, items) => {
        res.json(items || []);
      }
    );
  });
});

app.post('/api/cart', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const { productId, variantId = 1, quantity = 1 } = req.body;

  db.get("SELECT * FROM carts WHERE user_id = ?", [userId], (err, cart) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!cart) {
      db.run("INSERT INTO carts (user_id) VALUES (?)", [userId], function(err) {
        if (err) {
          return res.status(500).json({ error: 'Error creating cart' });
        }
        addToCart(this.lastID, productId, variantId, quantity, res);
      });
    } else {
      addToCart(cart.id, productId, variantId, quantity, res);
    }
  });
});

function addToCart(cartId, productId, variantId, quantity, res) {
  db.get(
    "SELECT * FROM cart_items WHERE cart_id = ? AND product_id = ? AND variant_id = ?",
    [cartId, productId, variantId],
    (err, existingItem) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      if (existingItem) {
        db.run(
          "UPDATE cart_items SET quantity = quantity + ? WHERE id = ?",
          [quantity, existingItem.id],
          (err) => {
            if (err) {
              return res.status(500).json({ error: 'Error updating cart' });
            }
            res.json({ message: 'Item added to cart' });
          }
        );
      } else {
        db.run(
          "INSERT INTO cart_items (cart_id, product_id, variant_id, quantity) VALUES (?, ?, ?, ?)",
          [cartId, productId, variantId, quantity],
          (err) => {
            if (err) {
              return res.status(500).json({ error: 'Error adding to cart' });
            }
            res.json({ message: 'Item added to cart' });
          }
        );
      }
    }
  );
}

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  initializeDatabase();
});