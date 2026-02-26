import axios from 'axios'

const API = axios.create({
    baseURL: 'http://localhost:3001'
})

export const getCategories = () => API.get('/api/categories')
export const getProducts = (params) => API.get('/api/products', { params })
export const createProduct = (data) => API.post('/api/products', data)
export const createOrder = (data) => API.post('/api/orders', data)
export const getOrders = () => API.get('/api/orders')
