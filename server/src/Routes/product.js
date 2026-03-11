const router = require('express').Router();
const { prisma } = require('../db/prismaClient');
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

// Get all products
router.get('/', async (req, res) => {
    try {
        const products = await prisma.product.findMany({
            include: { category: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'An error occurred while fetching products' });
    }
});


    // Create new product only admin
router.post('/',auth, admin ,async (req, res) => {
    const { title, description, price,imageURL, categoryId } = req.body;
    try{
        const newProduct = await prisma.product.create({
            data: {
                title,
                description,
                price: Number(price),
                imageURL,
                categoryId
            }
        });
        res.status(201).json(newProduct);   

    }catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({ message: 'An error occurred while creating the product' });
    }   
});


// get product by id
router.get('/:id', async (req, res) => {
    try{
        const { id } = req.params;
        const product = await prisma.product.findUnique({
            where: { id }
        });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({ message: 'An error occurred while fetching the product' });
    }
  });


// update product   
  router.put('/:id',admin, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, price,imageURL } = req.body;

        const updatedProduct = await prisma.product.update({
            where: { id },
            data: {title, description, price,imageURL }
        });
        res.json(updatedProduct);
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'An error occurred while updating the product' });
    }
    });

// delete product
router.delete('/:id', admin, async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.product.delete({
            where: { id }
        });
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'An error occurred while deleting the product' });
    }
    });

module.exports = router;