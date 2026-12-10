const fs = require('fs');
var express = require('express');
var router = express.Router();
const Items = require('../models/items');

/* GET home page. */
router.get('/', async function(req, res, next) {
    // Get items from the "items" collection
    try {
        const items = await Items.find();

        // render the index.hbs
        // return the index.hbs template with items
        res.render('index', { 
            title: 'Todo list',
            // todoItems: items,
        });
    } catch (error) {
        console.log(error);
        res.send('Something went wrong');
    }

    
});

module.exports = router;
