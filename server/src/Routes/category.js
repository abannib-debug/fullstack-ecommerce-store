const router = require('express').Router();
const { prisma } = require('../db/prismaClient');
const  auth  = require('../middleware/auth');
const admin = require('../middleware/admin');

//Get all categories

router.get('/', async (req, res) => {
    try {
        const categories = await prisma.category.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(categories);
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ message: 'An error occurred while fetching categories' });
    }
});

//Create new category only admin

router.post('/', auth, admin, async (req, res) => {
    try {
        const { name } = req.body;  

        if (!name) {
            return res.status(400).json({ message: 'Category name is required' });
        }

        const newCategory = await prisma.category.create({
            data: { name }
        });
        res.status(201).json(newCategory);
    }
    catch (error) {
        console.error('Error creating category:', error);
        res.status(500).json({ message: 'An error occurred while creating the category' });
    }
});

module.exports = router;