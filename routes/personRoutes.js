const express = require('express');
const router = express.Router();
const Person = require('../models/person'); // ✅ import model

// POST person
router.post('/', async (req, res) => {
    try {
        const data = req.body;
        const newPerson = new Person(data);
        const response = await newPerson.save();

        console.log('data saved');
        res.status(201).json(response);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// GET all persons
router.get('/', async (req, res) => {
    try {
        const data = await Person.find();
        console.log('data fetch');
        res.status(200).json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// GET person by work type
router.get('/:workType', async (req, res) => {

    try {
        const workType = req.params.workType;
        const allowedTypes = ['chef', 'work', 'waiter'];

        if (!allowedTypes.includes(workType)) {
            return res.status(400).json({ error: 'Invalid work type' });
        }

        const response = await Person.find({ work: workType });
        res.status(200).json(response);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id',async(req,res)=>{
    try{
    const personId = req.params.id;
    const updatePerson = req.body
    
    const response = await Person.findByIdAndUpdate(personId,updatePerson,{
        new:true,
        runValidators:true,
    })
    if(!response){
        return res.status(404).json({error:'person not found'})
    }


    console.log('data saved');
    res.status(200).json(response)

    }catch(err){
    console.error(err);
    res.status(500).json({ error: 'internal server error' });
    }
})

router.delete('/:id',async (req,res)=>{
    try{
        const personId = req.params.id;
    const response = await Person.findByIdAndDelete(personId);
    if(!response){
        return res.status(404).json({error:'person not found'})
    }
    console.log('data delete');
    res.status(200).json({message:'person deleted successfully'})

    }catch(err){
    console.error(err);
    res.status(500).json({ error: 'internal server error' });

    }
})



module.exports = router; // ✅ correct export
