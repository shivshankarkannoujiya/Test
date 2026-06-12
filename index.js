import express from "express"

const PORT = 3000 ?? 8000

const app = express()

app.use(express.json({limit: "19kb"}))

app.get("/", (_, res) => {
    res.json({
        message: "Hello Ji 1.0",
        ok: true
    })
})

app.listen(PORT, () => { 
    console.log(`Serving at PORT:${PORT}`)
})



