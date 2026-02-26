import { useState, useEffect } from 'react'
import { getCategories } from '../services/api'

const useCategories = () => {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        fetchCategories()
    }, [])

    const fetchCategories = async () => {
        setLoading(true)
        try {
            const res = await getCategories()
            setCategories(res.data.data || [])
        } catch (err) {
            console.log('Error fetching categories', err)
        } finally {
            setLoading(false)
        }
    }

    return { categories, loading }
}

export default useCategories
