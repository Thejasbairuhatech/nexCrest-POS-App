import { useState } from 'react'
import { createProduct } from '../services/api'

function AddProductModal({ show, onClose, categories, onProductAdded }) {
    const [form, setForm] = useState({ name: '', price: '', stock: '', categoryId: '', image: '' })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            await createProduct(form)
            setForm({ name: '', price: '', stock: '', categoryId: '', image: '' })
            onProductAdded()
        } catch (err) {
            console.log('Error adding product', err)
        } finally {
            setLoading(false)
        }
    }

    if (!show) return null

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-box" onClick={e => e.stopPropagation()}>
                <div className="modal-box-header">
                    <h6>Add New Product</h6>
                    <button className="btn-close-modal" onClick={onClose}>×</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Product Name</label>
                        <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="row">
                        <div className="col-6 mb-3">
                            <label className="form-label">Price ($)</label>
                            <input type="number" className="form-control" name="price" value={form.price} onChange={handleChange} required min="0" />
                        </div>
                        <div className="col-6 mb-3">
                            <label className="form-label">Stock</label>
                            <input type="number" className="form-control" name="stock" value={form.stock} onChange={handleChange} required min="0" />
                        </div>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Category</label>
                        <select className="form-select" name="categoryId" value={form.categoryId} onChange={handleChange} required>
                            <option value="">Select Category</option>
                            {categories.map(cat => (
                                <option key={cat._id} value={cat._id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Image URL</label>
                        <input type="text" className="form-control" name="image" value={form.image} onChange={handleChange} required placeholder="https://..." />
                    </div>
                    <div className="d-flex gap-2">
                        <button type="button" className="btn btn-outline-secondary flex-fill" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-add-submit flex-fill" disabled={loading}>
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Adding...
                                </>
                            ) : 'Add Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddProductModal
