import { useEffect, useMemo, useState } from 'react';
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct
} from './services/productService';

const initialForm = {
  nombre: '',
  descripcion: '',
  categoria: '',
  precio: '',
  stock: '',
  proveedor: ''
};

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const totalInventoryValue = useMemo(() => {
    return products.reduce((total, product) => {
      return total + Number(product.precio) * Number(product.stock);
    }, 0);
  }, [products]);

  async function loadProducts() {
    try {
      setIsLoading(true);
      const data = await getProducts();
      setProducts(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value
    });
  }

  function validateForm() {
    if (!form.nombre.trim()) {
      return 'El nombre es obligatorio.';
    }

    if (!form.descripcion.trim()) {
      return 'La descripción es obligatoria.';
    }

    if (!form.categoria.trim()) {
      return 'La categoría es obligatoria.';
    }

    if (!form.proveedor.trim()) {
      return 'El proveedor es obligatorio.';
    }

    if (form.precio === '' || Number(form.precio) < 0) {
      return 'El precio debe ser mayor o igual a 0.';
    }

    if (form.stock === '' || Number(form.stock) < 0 || !Number.isInteger(Number(form.stock))) {
      return 'El stock debe ser un número entero mayor o igual a 0.';
    }

    return '';
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage('');
    setError('');

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    const productData = {
      ...form,
      precio: Number(form.precio),
      stock: Number(form.stock)
    };

    try {
      if (editingId) {
        await updateProduct(editingId, productData);
        setMessage('Producto actualizado correctamente.');
      } else {
        await createProduct(productData);
        setMessage('Producto registrado correctamente.');
      }

      setForm(initialForm);
      setEditingId(null);
      await loadProducts();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function handleEdit(product) {
    setEditingId(product.id);
    setForm({
      nombre: product.nombre,
      descripcion: product.descripcion,
      categoria: product.categoria,
      precio: product.precio,
      stock: product.stock,
      proveedor: product.proveedor
    });
    setMessage('');
    setError('');
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm('¿Seguro que deseas eliminar este producto?');

    if (!confirmDelete) {
      return;
    }

    try {
      setMessage('');
      setError('');
      await deleteProduct(id);
      setMessage('Producto eliminado correctamente.');

      if (editingId === id) {
        setEditingId(null);
        setForm(initialForm);
      }

      await loadProducts();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function handleCancelEdit() {
    setEditingId(null);
    setForm(initialForm);
    setMessage('');
    setError('');
  }

  return (
    <main className="app">
      <section className="hero">
        <div>
          <p className="eyebrow">Aplicación CRUD</p>
          <h1>Gestión de Productos</h1>
          <p>
            Registra, consulta, edita y elimina productos desde una interfaz
            conectada a una API REST con Node.js.
          </p>
        </div>

        <div className="summary-card">
          <span>Productos registrados</span>
          <strong>{products.length}</strong>
          <small>
            Valor total: ${totalInventoryValue.toLocaleString('es-MX')}
          </small>
        </div>
      </section>

      <section className="content-grid">
        <form className="card form-card" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Editar producto' : 'Registrar producto'}</h2>

          {message && <div className="alert success">{message}</div>}
          {error && <div className="alert error">{error}</div>}

          <label>
            Nombre
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Ej. Teclado mecánico"
            />
          </label>

          <label>
            Descripción
            <textarea
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
              placeholder="Describe el producto"
              rows="3"
            />
          </label>

          <label>
            Categoría
            <input
              type="text"
              name="categoria"
              value={form.categoria}
              onChange={handleChange}
              placeholder="Ej. Tecnología"
            />
          </label>

          <div className="form-row">
            <label>
              Precio
              <input
                type="number"
                name="precio"
                value={form.precio}
                onChange={handleChange}
                placeholder="Ej. 599"
                min="0"
                step="0.01"
              />
            </label>

            <label>
              Stock
              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleChange}
                placeholder="Ej. 15"
                min="0"
                step="1"
              />
            </label>
          </div>

          <label>
            Proveedor
            <input
              type="text"
              name="proveedor"
              value={form.proveedor}
              onChange={handleChange}
              placeholder="Ej. Logitech"
            />
          </label>

          <div className="button-group">
            <button type="submit" className="primary-button">
              {editingId ? 'Guardar cambios' : 'Registrar producto'}
            </button>

            {editingId && (
              <button type="button" className="secondary-button" onClick={handleCancelEdit}>
                Cancelar
              </button>
            )}
          </div>
        </form>

        <section className="card table-card">
          <div className="table-header">
            <div>
              <h2>Lista de productos</h2>
              <p>Consulta los productos registrados en el sistema.</p>
            </div>
          </div>

          {isLoading ? (
            <p className="empty-message">Cargando productos...</p>
          ) : products.length === 0 ? (
            <p className="empty-message">No hay productos registrados.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th>Proveedor</th>
                    <th>Total</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <strong>{product.nombre}</strong>
                        <span>{product.descripcion}</span>
                      </td>
                      <td>{product.categoria}</td>
                      <td>${Number(product.precio).toLocaleString('es-MX')}</td>
                      <td>{product.stock}</td>
                      <td>{product.proveedor}</td>
                      <td>
                        ${(Number(product.precio) * Number(product.stock)).toLocaleString('es-MX')}
                      </td>
                      <td>
                        <div className="actions">
                          <button type="button" onClick={() => handleEdit(product)}>
                            Editar
                          </button>
                          <button
                            type="button"
                            className="danger-button"
                            onClick={() => handleDelete(product.id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
