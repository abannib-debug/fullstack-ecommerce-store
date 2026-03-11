const router  = require('express').Router();
const {prisma} = require('../db/prismaClient');
const auth = require('../middleware/auth');


router.get('/profile', auth, async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: {id: req.user.userId},
            select: {id: true, name: true, email: true, role: true, createdAt: true}
        });
        res.json({user});
    } catch (error) {
        res.status(500).json({message: 'Internal server error'});
    }
});

module.exports = router;