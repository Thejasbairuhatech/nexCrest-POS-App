function CategoryFilter({ categories, loading, activeCategory, setActiveCategory }) {
    return (
        <div className="cat-sidebar-list">
            <div
                className={`cat-item ${activeCategory === '' ? 'active' : ''}`}
                onClick={() => setActiveCategory('')}
            >
                <div className="cat-item-img">
                    <span style={{ fontSize: '22px' }}>🏪</span>
                </div>
                <span className="cat-item-name">All</span>
            </div>

            {loading && categories.length === 0 ? (
                Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="cat-item-skeleton">
                        <div className="cat-skeleton-img"></div>
                        <div className="cat-skeleton-text"></div>
                    </div>
                ))
            ) : (
                categories.map(cat => (
                    <div
                        key={cat._id}
                        className={`cat-item ${activeCategory === cat._id ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat._id)}
                    >
                        <div className="cat-item-img">
                            <img
                                src={cat.image}
                                alt={cat.name}
                                onError={(e) => { e.target.style.display = 'none' }}
                            />
                        </div>
                        <span className="cat-item-name">{cat.name}</span>
                    </div>
                ))
            )}
        </div>
    )
}

export default CategoryFilter
