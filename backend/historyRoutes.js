import express from 'express'
const router = express.Router();


let searchHistory = [];

// add a city to history
router.post('/history', (req,res) => {
    const { city } = req.body;

    if(city){
        searchHistory.push(city)
    }
    res.json({history:searchHistory});
})

// get all of them
router.get('/history', (req,res) => {
    res.json(searchHistory);
})


export default router;