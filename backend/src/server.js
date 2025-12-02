import express from 'express'

const app = express();


app.get('/api/health', (req, res) => {
    res.status(200).json({message: 'suscess'})
})

app.listen(3000, () => {
    console.log("Server run on ok 3000")
})