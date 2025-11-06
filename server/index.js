import express from 'express'
import cors from 'cors'
import todoRouter from './routers/todoRouter.js'
import userRouter from './routers/userRouter.js'

const port = process.env.PORT || 3001;

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use('/tasks',todoRouter)
app.use('/user',userRouter)

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.use((err,req,res,next) => {
    const statusCode = err.status || 500
    res.status(statusCode).json({
        error: {
            message: err.message, status: statusCode
        }
    })
})

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

//Remember to start backend server again, when working again (npm run devStart).