const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;

const dataDirectory = path.join(__dirname, 'data');
const dataFilePath = path.join(dataDirectory, 'productos.json');

app.use(cors());
app.use(express.json());

function ensureDataFileExists() {
  if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true });
  }

  if (!fs.existsSync(dataFilePath)) {
    fs.writeFileSync(dataFilePath, '[]', 'utf8');
  }
}

function readProducts() {
  ensureDataFileExists();

  const fileContent = fs.readFileSync(dataFilePath, 'utf8');

  if (!fileContent.trim()) {
    return [];
  }

  return JSON.parse(fileContent);
}

function saveProducts(products) {
  ensureDataFileExists();
  fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2), 'utf8');
}

function validateProduct(product) {
  const errors = [];

  if (!product.nombre || !product.nombre.trim()) {
    errors.push('El nombre es obligatorio.');
  }

  if (!product.descripcion || !product.descripcion.trim()) {
    errors.push('La descripción es obligatoria.');
  }

  if (!product.categoria || !product.categoria.trim()) {
    errors.push('La categoría es obligatoria.');
  }

  if (!product.proveedor || !product.proveedor.trim()) {
    errors.push('El proveedor es obligatorio.');
  }

  const precio = Number(product.precio);
  const stock = Number(product.stock);

  if (Number.isNaN(precio) || precio < 0) {
    errors.push('El precio debe ser un número mayor o igual a 0.');
  }

  if (!Number.isInteger(stock) || stock < 0) {
    errors.push('El stock debe ser un número entero mayor o igual a 0.');
  }

  return errors;
}

app.get('/', (req, res) => {
  res.json({
    message: 'API REST de productos funcionando correctamente',
    endpoints: {
      productos: '/api/productos'
    }
  });
});

app.get('/api/productos', (req, res) => {
  const products = readProducts();
  res.json(products);
});

app.get('/api/productos/:id', (req, res) => {
  const products = readProducts();
  const product = products.find((item) => item.id === req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Producto no encontrado.' });
  }

  res.json(product);
});

app.post('/api/productos', (req, res) => {
  const errors = validateProduct(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Datos inválidos.', errors });
  }

  const products = readProducts();

  const newProduct = {
    id: Date.now().toString(),
    nombre: req.body.nombre.trim(),
    descripcion: req.body.descripcion.trim(),
    categoria: req.body.categoria.trim(),
    precio: Number(req.body.precio),
    stock: Number(req.body.stock),
    proveedor: req.body.proveedor.trim(),
    creadoEn: new Date().toISOString()
  };

  products.push(newProduct);
  saveProducts(products);

  res.status(201).json(newProduct);
});

app.put('/api/productos/:id', (req, res) => {
  const errors = validateProduct(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Datos inválidos.', errors });
  }

  const products = readProducts();
  const productIndex = products.findIndex((item) => item.id === req.params.id);

  if (productIndex === -1) {
    return res.status(404).json({ message: 'Producto no encontrado.' });
  }

  const updatedProduct = {
    ...products[productIndex],
    nombre: req.body.nombre.trim(),
    descripcion: req.body.descripcion.trim(),
    categoria: req.body.categoria.trim(),
    precio: Number(req.body.precio),
    stock: Number(req.body.stock),
    proveedor: req.body.proveedor.trim(),
    actualizadoEn: new Date().toISOString()
  };

  products[productIndex] = updatedProduct;
  saveProducts(products);

  res.json(updatedProduct);
});

app.delete('/api/productos/:id', (req, res) => {
  const products = readProducts();
  const productExists = products.some((item) => item.id === req.params.id);

  if (!productExists) {
    return res.status(404).json({ message: 'Producto no encontrado.' });
  }

  const filteredProducts = products.filter((item) => item.id !== req.params.id);
  saveProducts(filteredProducts);

  res.json({ message: 'Producto eliminado correctamente.' });
});

app.listen(PORT, () => {
  console.log(`Servidor backend ejecutándose en http://localhost:${PORT}`);
});
