import { useState, useEffect } from 'react'
import { getProducts } from '../services/api'

const useProducts = (categoryId, search) => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const debounce = setTimeout(() => {
            fetchProducts()
        }, 300)

        return () => clearTimeout(debounce)
    }, [categoryId, search])

    const fetchProducts = async () => {
        setLoading(true)
        try {
            const params = {}
            if (categoryId) params.categoryId = categoryId
            if (search) params.search = search
            const res = await getProducts(params)
            setProducts(res.data.data || [])
        } catch (err) {
            console.log('Error fetching products', err)
        } finally {
            setLoading(false)
        }
    }

    return { products, loading, fetchProducts }
}

export default useProducts
