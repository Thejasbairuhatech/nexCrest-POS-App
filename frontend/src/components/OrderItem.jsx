function OrderItem({ item, onIncrement, onDecrement, onRemove }) {
    return (
        <div className="order-item-row">
            <div className="order-item-name">
                <button className="btn-item-remove" onClick={() => onRemove(item._id)}>🗑</button>
                <span>{item.name}</span>
            </div>
            <div className="order-item-controls">
                <button className="qty-btn" onClick={() => onDecrement(item._id)}>−</button>
                <span className="qty-value">{item.quantity}</span>
                <button className="qty-btn" onClick={() => onIncrement(item._id)}>+</button>
            </div>
            <div className="order-item-cost">
                ${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    )
}

export default OrderItem
