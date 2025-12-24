const express = require('express')
const router = express.Router();
const menu = require('../models/menu');


router.post('/', async (req, res) => {
    try {
        const data = req.body;
        const newmenu = new menu(data);
        const response = await newmenu.save();

        console.log('data added');
        res.status(201).json(response);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const data = await menu.find();
        res.status(200).json(data);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

router.get('/:taste', async (req, res) => {
    try {
        const foodTaste = req.params.taste;

        if (foodTaste == "sweet" || foodTaste == "spicy" || foodTaste == "sour") {
            const response = await menu.find({ taste: foodTaste });
            res.status(200).json(response);
        } else {
            res.status(400).json({ error: "Invalid taste" });
        }

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const menuId = req.params.id;
        const updatedMenu = req.body;

        const response = await menu.findByIdAndUpdate(menuId, updatedMenu ,{
            new:true,
            runValidators:true,
        });
        if (!response) {
            return res.status(404).json({ error: 'not found ' })
        }
        res.status(200).json(response)
        console.log('data saved')
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'internal server error' });
    }

})

router.delete('/:id',async(req,res)=>{
    try{
    const menuId = req.params.id;
    const response = await menu.findByIdAndDelete(menuId)
    if(!response){
        return res.status(404).json({error:'invalid data' })
    }
    console.log('data deleted')
    res.status(200).json({message:'deleted'})

    }catch(err){
        console.error(err);
    res.status(500).json({ error: 'internal server error' });
    }
    
})

module.exports = router
