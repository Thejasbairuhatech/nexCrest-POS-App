import { useState } from 'react'
import Header from './components/Header'
import CategoryFilter from './components/CategoryFilter'
import ProductGrid from './components/ProductGrid'
import OrderList from './components/OrderList'
import PaymentModal from './components/PaymentModal'
import ReceiptModal from './components/ReceiptModal'
import ViewOrdersModal from './components/ViewOrdersModal'
import AddProductModal from './components/AddProductModal'
import useCart from './hooks/useCart'
import useCategories from './hooks/useCategories'
import useProducts from './hooks/useProducts'
import './App.css'

function App() {
    const [activeCategory, setActiveCategory] = useState('')
    const [search, setSearch] = useState('')
    const [showPayment, setShowPayment] = useState(false)
    const [showReceipt, setShowReceipt] = useState(false)
    const [showOrders, setShowOrders] = useState(false)
    const [confirmedOrder, setConfirmedOrder] = useState(null)
    const [mobileTab, setMobileTab] = useState('products')
    const [showAddProduct, setShowAddProduct] = useState(false)

    const { categories, loading: categoriesLoading } = useCategories()
    const { products, loading, fetchProducts } = useProducts(activeCategory, search)

    const appLoading = categoriesLoading && categories.length === 0
    const cart = useCart()

    const handlePaymentConfirmed = (order) => {
        setConfirmedOrder(order)
        setShowPayment(false)
        setShowReceipt(true)
        cart.clearCart()
    }

    const openPayment = () => {
        if (cart.cartItems.length > 0) setShowPayment(true)
    }

    if (appLoading) {
        return (
            <div className="app-loading-screen">
                <div className="app-loading-box">
                    <div className="app-loading-logo">N</div>
                    <div className="app-loading-title">Nexcrest POS</div>
                    <div className="spinner-border app-loading-spinner" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <div className="app-loading-text">Loading, please wait...</div>
                </div>
            </div>
        )
    }

    return (
        <div className="pos-wrapper">
            <Header />

            <div className={`pos-body mobile-tab-${mobileTab}`}>

                {/* Left category sidebar — desktop vertical, mobile horizontal */}
                <div className="cat-sidebar">
                    <CategoryFilter
                        categories={categories}
                        loading={categoriesLoading}
                        activeCategory={activeCategory}
                        setActiveCategory={setActiveCategory}
                    />
                </div>

                {/* Center panel */}
                <div className="center-panel">
                    <div className="center-content">
                        <ProductGrid
                            products={products}
                            loading={loading}
                            search={search}
                            setSearch={setSearch}
                            cart={cart}
                            categories={categories}
                            activeCategory={activeCategory}
                            setActiveCategory={setActiveCategory}
                            onAddProduct={() => setShowAddProduct(true)}
                        />
                    </div>

                    {/* Bottom action bar */}
                    <div className="bottom-action-bar">
                        <button className="bar-btn bar-hold">Hold</button>
                        <button className="bar-btn bar-void">Void</button>
                        <button className="bar-btn bar-payment" onClick={openPayment}>Payment</button>
                        <button className="bar-btn bar-orders" onClick={() => setShowOrders(true)}>View Orders</button>
                        <button className="bar-btn bar-reset" onClick={cart.clearCart}>Reset</button>
                        <button className="bar-btn bar-transaction">Transaction</button>
                    </div>
                </div>

                {/* Right order panel */}
                <div className="right-panel">
                    <OrderList cart={cart} onOrderPlaced={handlePaymentConfirmed} />
                </div>

            </div>

            {/* Mobile Bottom Navigation */}
            <div className="mobile-bottom-nav">
                <button
                    className={`mobile-nav-btn ${mobileTab === 'products' ? 'active' : ''}`}
                    onClick={() => setMobileTab('products')}
                >
                    <span className="mobile-nav-icon">🛍️</span>
                    <span className="mobile-nav-label">Products</span>
                </button>
                <button
                    className={`mobile-nav-btn ${mobileTab === 'cart' ? 'active' : ''}`}
                    onClick={() => setMobileTab('cart')}
                >
                    <span className="mobile-nav-icon">
                        🛒
                        {cart.cartItems.length > 0 && (
                            <span className="mobile-nav-badge">{cart.cartItems.length}</span>
                        )}
                    </span>
                    <span className="mobile-nav-label">Cart</span>
                </button>
            </div>

            <PaymentModal
                show={showPayment}
                onClose={() => setShowPayment(false)}
                cartItems={cart.cartItems}
                subtotal={cart.subtotal}
                tax={cart.tax}
                total={cart.total}
                onPaymentConfirmed={handlePaymentConfirmed}
            />

            <ReceiptModal
                show={showReceipt}
                onClose={() => setShowReceipt(false)}
                order={confirmedOrder}
            />

            <ViewOrdersModal
                show={showOrders}
                onClose={() => setShowOrders(false)}
            />

            <AddProductModal
                show={showAddProduct}
                onClose={() => setShowAddProduct(false)}
                categories={categories}
                onProductAdded={() => {
                    setShowAddProduct(false)
                    fetchProducts()
                }}
            />
        </div>
    )
}

export default App
