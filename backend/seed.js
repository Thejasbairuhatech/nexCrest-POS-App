const mongoose = require('mongoose')
const CategoryData = require('./App/Model/CategoryModel')
const ProductData = require('./App/Model/ProductModel')

require('dotenv').config()

const categories = [
    {
        name: 'Laptop',
        image: 'https://www.asus.com/media/Odin/Websites/global/ProductLine/20250425023629.png'
    },
    {
        name: 'Mobile Phone',
        image: 'https://5.imimg.com/data5/SELLER/Default/2022/5/FZ/AR/OQ/138319557/redmi-note-7-4gb-64gb-mobile-phone.jpg'
    },
    {
        name: 'Headset',
        image: 'https://i.pinimg.com/736x/5e/c7/b6/5ec7b6aa6b8e200c50350d08a76df9cb.jpg'
    },
    {
        name: 'Shoes',
        image: 'https://5.imimg.com/data5/SELLER/Default/2022/3/VJ/BW/EO/99520798/tyson-11-black-golden-mens-shoes-500x500.jpg'
    },
    {
        name: 'Watch',
        image: 'https://www.sonatawatches.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw7b993993/images/Sonata/Catalog/7152QM01_1.jpg?sw=600&sh=600'
    }
]

const getProducts = (categoryMap) => [
    // Laptop — 4 products
    {
        name: 'ASUS VivoBook 15',
        image: 'https://www.asus.com/media/Odin/Websites/global/ProductLine/20250425023629.png',
        price: 749,
        stock: 20,
        categoryId: categoryMap['Laptop']
    },
    {
        name: 'Dell XPS 13',
        image: 'https://www.asus.com/media/Odin/Websites/global/ProductLine/20250425023629.png',
        price: 1199,
        stock: 15,
        categoryId: categoryMap['Laptop']
    },
    {
        name: 'HP Pavilion 15',
        image: 'https://www.asus.com/media/Odin/Websites/global/ProductLine/20250425023629.png',
        price: 649,
        stock: 18,
        categoryId: categoryMap['Laptop']
    },
    {
        name: 'Lenovo IdeaPad 5',
        image: 'https://www.asus.com/media/Odin/Websites/global/ProductLine/20250425023629.png',
        price: 699,
        stock: 12,
        categoryId: categoryMap['Laptop']
    },

    // Mobile Phone — 4 products
    {
        name: 'Redmi Note 12',
        image: 'https://5.imimg.com/data5/SELLER/Default/2022/5/FZ/AR/OQ/138319557/redmi-note-7-4gb-64gb-mobile-phone.jpg',
        price: 199,
        stock: 30,
        categoryId: categoryMap['Mobile Phone']
    },
    {
        name: 'Samsung Galaxy A54',
        image: 'https://5.imimg.com/data5/SELLER/Default/2022/5/FZ/AR/OQ/138319557/redmi-note-7-4gb-64gb-mobile-phone.jpg',
        price: 349,
        stock: 25,
        categoryId: categoryMap['Mobile Phone']
    },
    {
        name: 'iPhone 14',
        image: 'https://5.imimg.com/data5/SELLER/Default/2022/5/FZ/AR/OQ/138319557/redmi-note-7-4gb-64gb-mobile-phone.jpg',
        price: 799,
        stock: 10,
        categoryId: categoryMap['Mobile Phone']
    },
    {
        name: 'OnePlus Nord CE 3',
        image: 'https://5.imimg.com/data5/SELLER/Default/2022/5/FZ/AR/OQ/138319557/redmi-note-7-4gb-64gb-mobile-phone.jpg',
        price: 299,
        stock: 22,
        categoryId: categoryMap['Mobile Phone']
    },

    // Headset — 3 products
    {
        name: 'Sony WH-1000XM5',
        image: 'https://i.pinimg.com/736x/5e/c7/b6/5ec7b6aa6b8e200c50350d08a76df9cb.jpg',
        price: 349,
        stock: 14,
        categoryId: categoryMap['Headset']
    },
    {
        name: 'JBL Tune 510BT',
        image: 'https://i.pinimg.com/736x/5e/c7/b6/5ec7b6aa6b8e200c50350d08a76df9cb.jpg',
        price: 49,
        stock: 40,
        categoryId: categoryMap['Headset']
    },
    {
        name: 'Boat Rockerz 450',
        image: 'https://i.pinimg.com/736x/5e/c7/b6/5ec7b6aa6b8e200c50350d08a76df9cb.jpg',
        price: 39,
        stock: 35,
        categoryId: categoryMap['Headset']
    },

    // Shoes — 3 products
    {
        name: 'Nike Air Max 270',
        image: 'https://5.imimg.com/data5/SELLER/Default/2022/3/VJ/BW/EO/99520798/tyson-11-black-golden-mens-shoes-500x500.jpg',
        price: 150,
        stock: 28,
        categoryId: categoryMap['Shoes']
    },
    {
        name: 'Adidas Ultraboost 22',
        image: 'https://5.imimg.com/data5/SELLER/Default/2022/3/VJ/BW/EO/99520798/tyson-11-black-golden-mens-shoes-500x500.jpg',
        price: 180,
        stock: 20,
        categoryId: categoryMap['Shoes']
    },
    {
        name: 'Puma RS-X',
        image: 'https://5.imimg.com/data5/SELLER/Default/2022/3/VJ/BW/EO/99520798/tyson-11-black-golden-mens-shoes-500x500.jpg',
        price: 99,
        stock: 32,
        categoryId: categoryMap['Shoes']
    },

    // Watch — 3 products
    {
        name: 'Sonata Classic',
        image: 'https://www.sonatawatches.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw7b993993/images/Sonata/Catalog/7152QM01_1.jpg?sw=600&sh=600',
        price: 59,
        stock: 25,
        categoryId: categoryMap['Watch']
    },
    {
        name: 'Titan Edge',
        image: 'https://www.sonatawatches.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw7b993993/images/Sonata/Catalog/7152QM01_1.jpg?sw=600&sh=600',
        price: 129,
        stock: 18,
        categoryId: categoryMap['Watch']
    },
    {
        name: 'Casio G-Shock',
        image: 'https://www.sonatawatches.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw7b993993/images/Sonata/Catalog/7152QM01_1.jpg?sw=600&sh=600',
        price: 99,
        stock: 22,
        categoryId: categoryMap['Watch']
    }
]

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log('MongoDB connected')

        // Clear existing data
        await CategoryData.deleteMany()
        await ProductData.deleteMany()
        console.log('Cleared existing categories and products')

        // Insert categories
        const insertedCategories = await CategoryData.insertMany(categories)
        console.log(`Inserted ${insertedCategories.length} categories`)

        // Build a name → _id map
        const categoryMap = {}
        insertedCategories.forEach(cat => {
            categoryMap[cat.name] = cat._id
        })

        // Insert products
        const products = getProducts(categoryMap)
        const insertedProducts = await ProductData.insertMany(products)
        console.log(`Inserted ${insertedProducts.length} products`)

        console.log('Seed completed successfully')
        process.exit(0)

    } catch (err) {
        console.log('Seed failed', err)
        process.exit(1)
    }
}

seed()
