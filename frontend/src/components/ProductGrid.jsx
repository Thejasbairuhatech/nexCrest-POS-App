import ProductCard from './ProductCard'

function ProductGrid({ products, loading, search, setSearch, cart, categories, activeCategory, setActiveCategory, onAddProduct }) {
    const { cartItems, addToCart, incrementQty, decrementQty } = cart

    const today = new Date().toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    })

    return (
        <div className="product-grid-section">

            {/* Mobile horizontal category row — hidden on desktop via CSS */}
            {categories && categories.length > 0 && (
                <div className="mobile-cat-row">
                    <button
                        className={`mobile-cat-chip ${activeCategory === '' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('')}
                    >
                        <span className="mobile-cat-chip-icon">🏪</span>
                        All
                    </button>
                    {categories.map(cat => (
                        <button
                            key={cat._id}
                            className={`mobile-cat-chip ${activeCategory === cat._id ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat._id)}
                        >
                            <span className="mobile-cat-chip-icon">🏷️</span>
                            {cat.name}
                        </button>
                    ))}
                </div>
            )}

            <div className="center-header">
                <div className="welcome-box">
                    <h5>Welcome, Admin</h5>
                    <p>{today}</p>
                </div>
                <div className="center-toolbar">
                    <div className="search-wrap">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search Product"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button className="btn-view-brands">View All Brands</button>
                    <button className="btn-featured">⭐ Featured</button>
                    <button className="btn-add-product" onClick={onAddProduct}>+ Add Product</button>
                </div>
            </div>

            {loading ? (
                <div className="grid-loading">
                    <div className="spinner-border" style={{ color: '#FF9F43' }} role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : products.length === 0 ? (
                <div className="no-products">
                    <p>No products found</p>
                </div>
            ) : (
                <div className="product-grid">
                    {products.map(product => {
                        const cartItem = cartItems.find(item => item._id === product._id)
                        return (
                            <ProductCard
                                key={product._id}
                                product={product}
                                isInCart={!!cartItem}
                                cartQty={cartItem ? cartItem.quantity : 0}
                                onAddToCart={addToCart}
                                onIncrement={incrementQty}
                                onDecrement={decrementQty}
                            />
                        )
                    })}
                </div>
            )}

        </div>
    )
}

export default ProductGrid
