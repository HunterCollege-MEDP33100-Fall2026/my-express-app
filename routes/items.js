var express = require('express');
var router = express.Router();
const fs = require('fs');
const Items = require('../models/items');
const { route } = require('.');

/* GET users listing. */
router.get('/', async function (req, res, next) {
    try {
        const items = await Items.find();
        res.json(items);
    } catch (error) {
        console.log(error);
        res.statusCode = 400;
        res.send('Something went wrong: ', error);
    }
});

router.get('/:id', async function (req, res, next) {
    try {
        console.log(req.params.id);
        const item = await Items.findOne({
            _id: req.params.id
        });
        res.json(item);
    } catch (error) {
        console.log(error);
        res.statusCode = 400;
        res.send('Something went wrong: ', error);
    }
})

router.post('/', async function(req, res, next) {
    console.log(req.body);

    try {
        await Items.create({
            content: req.body.content,
            completed: req.body.completed,
            image_url: req.body.image_url,
            createdAt: new Date()
        });
        res.send("successfully created item")
    } catch (error) {
        console.log(error);
        res.statusCode = 400;
        res.send('Something went wrong: ', error);
    }
});

router.put('/', async function(req, res, next) {
    console.log(req.body);
    
    try {
        await Items.updateOne(
            { _id: req.body.id },
            { $set: { completed: req.body.completed } },
        );
        res.send('Successfully updated item')
    } catch (error) {
        console.log(error);
        res.statusCode = 400;
        res.send('Something went wrong: ', error);
    }
});

router.delete('/id', async function(req, res, next) {
    try {
        await Items.deleteOne({ _id: req.params.id});
        res.send('successfully deleted item')
    }catch (error ) {
        console.log(error); 
        res.statusCode = 400;
        res.send('Something went wrong: ', error);
    }
});

module.exports = router;
