const db = require("../database/db");

// LISTAR
const getProducts = (req, res) => {
  db.all(
    "SELECT * FROM products",
    [],
    (err, rows) => {
      if (err) {
        console.log(err);

        return res.status(500).json(err);
      }

      res.json(rows);
    }
  );
};

// CRIAR
const createProduct = (req, res) => {
  const {
    name,
    quantity,
    minQuantity,
    type,
  } = req.body;

  db.run(
    `
    INSERT INTO products
    (name, quantity, minQuantity, type)
    VALUES (?, ?, ?, ?)
    `,
    [
      name,
      quantity || 0,
      minQuantity || 1,
      type || "escritorio",
    ],
    function (err) {
      if (err) {
        console.log(err);

        return res.status(500).json(err);
      }

      res.json({
        id: this.lastID,
        name,
        quantity,
        minQuantity,
        type,
      });
    }
  );
};

// UPDATE
const updateProduct = (req, res) => {
  const {
    name,
    quantity,
    minQuantity,
    type,
  } = req.body;

  db.run(
    `
    UPDATE products
    SET
      name = ?,
      quantity = ?,
      minQuantity = ?,
      type = ?
    WHERE id = ?
    `,
    [
      name,
      quantity,
      minQuantity,
      type,
      req.params.id,
    ],
    function (err) {
      if (err) {
        console.log(err);

        return res.status(500).json(err);
      }

      res.json({
        message: "Atualizado com sucesso",
      });
    }
  );
};

// DELETE
const deleteProduct = (req, res) => {
  db.run(
    `
    DELETE FROM products
    WHERE id = ?
    `,
    [req.params.id],
    function (err) {
      if (err) {
        console.log(err);

        return res.status(500).json(err);
      }

      res.json({
        message: "Deletado com sucesso",
      });
    }
  );
};

module.exports = {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};