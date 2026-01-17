import { useEffect, useState } from 'react'
import './App.css'
import { fetchProducts as apiFetchProducts, createProduct as apiCreateProduct, updateProduct as apiUpdateProduct, deleteProduct as apiDeleteProduct } from './api'

function App() {
  const [role, setRole] = useState(null) // null | 'user' | 'admin'
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')
  const [editingProduct, setEditingProduct] = useState(null)

  useEffect(() => {
    if (role) fetchProducts()
  }, [role])

  async function fetchProducts() {
    setLoading(true)
    try {
      const data = await apiFetchProducts()
      setProducts(data || [])
    } catch (e) {
      setMsg('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  async function handleCreate(payload) {
    try {
      await apiCreateProduct(payload)
      setMsg('Product saved')
      fetchProducts()
    } catch (err) {
      setMsg('Failed to create product')
    }
  }

  async function handleUpdate(id, payload) {
    try {
      await apiUpdateProduct(id, payload)
      setMsg('Product updated')
      setEditingProduct(null)
      fetchProducts()
    } catch (err) {
      setMsg('Failed to update product')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this product?')) return
    try {
      await apiDeleteProduct(id)
      setMsg('Product deleted')
      fetchProducts()
    } catch (err) {
      setMsg('Failed to delete product')
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const payload = {
      name: form.name.value,
      description: form.description.value,
      price: Number(form.price.value || 0),
      stock: Number(form.stock.value || 0),
    }
    if (editingProduct) {
      handleUpdate(editingProduct.id, payload)
    } else {
      handleCreate(payload)
    }
    form.reset()
  }

  if (!role) {
    return (
      <div className="app role-screen">
        <h1>Welcome</h1>
        <div className="role-select">
          <button className="role-btn" onClick={() => setRole('user')}>Enter as User</button>
          <button className="role-btn" onClick={() => setRole('admin')}>Enter as Admin</button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header>
        <button className="back" onClick={() => setRole(null)}>← Back</button>
        <h1>{role === 'admin' ? 'Admin Dashboard' : 'User Dashboard'}</h1>
      </header>

      <main>
          <div className="main-container">
            <section className="list">
          <h2>Products</h2>
          {loading ? (
            <p className="muted">Loading…</p>
          ) : products.length === 0 ? (
            <p className="muted">No products found.</p>
          ) : (
            <div className="grid">
              {products.map((p) => (
                <div key={p.id} className="card">
                  <h3>{p.name}</h3>
                  <p className="desc">{p.description}</p>
                  <p className="meta">Price: ${p.price} • Stock: {p.stock}</p>
                  <p className="status">{p.status}</p>
                  {role === 'admin' && (
                    <div style={{marginTop:8,display:'flex',gap:8}}>
                      <button className="small" onClick={() => setEditingProduct(p)}>Edit</button>
                      <button className="small" onClick={() => handleDelete(p.id)}>Delete</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
            </section>
          {role === 'admin' && (
            <aside className="admin">
            <h2>{editingProduct ? 'Edit Product' : 'Create Product'}</h2>
            <form id="product-form" onSubmit={handleSubmit}>
              <label>
                Name
                <input name="name" required defaultValue={editingProduct ? editingProduct.name : ''} />
              </label>
              <label>
                Description
                <input name="description" defaultValue={editingProduct ? editingProduct.description : ''} />
              </label>
              <label>
                Price
                <input name="price" type="number" min="0" step="1" required defaultValue={editingProduct ? editingProduct.price : ''} />
              </label>
              <label>
                Stock
                <input name="stock" type="number" min="0" step="1" required defaultValue={editingProduct ? editingProduct.stock : ''} />
              </label>
              <div style={{display:'flex',gap:8}}>
                <button type="submit">{editingProduct ? 'Update' : 'Create'}</button>
                {editingProduct && (
                  <button type="button" onClick={() => setEditingProduct(null)}>Cancel</button>
                )}
              </div>
            </form>
            {msg && <div className="muted">{msg}</div>}
          </aside>
        )}
          </div>
      </main>
    </div>
  )
}

export default App
