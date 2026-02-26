function ProductCard({ product, isInCart, cartQty, onAddToCart, onIncrement, onDecrement }) {

    const handleIncrement = (e) => {
        e.stopPropagation()
        if (isInCart) {
            onIncrement(product._id)
        } else {
            onAddToCart(product)
        }
    }

    const handleDecrement = (e) => {
        e.stopPropagation()
        onDecrement(product._id)
    }

    return (
        <div
            className={`product-card ${isInCart ? 'in-cart' : ''}`}
            onClick={() => onAddToCart(product)}
        >
            {isInCart && (
                <div className="in-cart-check">✓</div>
            )}

            <div className="product-img-wrap">
                <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => { e.target.src = 'https://placehold.co/200x200?text=No+Image' }}
                />
            </div>

            <div className="product-info">
                <p className="product-category">{product.categoryId?.name}</p>
                <h6 className="product-name">{product.name}</h6>
                <div className="product-bottom" onClick={e => e.stopPropagation()}>
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <div className="product-qty-row">
                        <button className="pqty-btn" onClick={handleDecrement}>−</button>
                        <span className="pqty-val">{cartQty}</span>
                        <button className="pqty-btn" onClick={handleIncrement}>+</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductCard
