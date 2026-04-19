const express=require("express");
const mongoose=require("mongoose");
const dotenv=require("dotenv");
const cors=require("cors");
const authRoutes=require("./routes/authRoutes");
const todoRoutes=require("./routes/todoRoutes");
const errorHandler=require("./middlewares/errorHandler");
const { swaggerUi, swaggerSpec } = require('./configs/swagger');
const redisClient = require('./configs/redisClient');

dotenv.config();
const app=express();
app.use(express.json());
app.use(cors());

const PORT=process.env.PORT || 6000;


mongoose.connect(process.env.MONGODB_URI)
.then(()=>console.log("Mongodb connnected"))
.catch((err)=>console.log("Error connecting to MongoDb",err))

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/auth",authRoutes)
app.use("/api/todo",todoRoutes)

app.get('/test', (req, res) => {
    res.json({ message: 'Server is working!' });
});
app.use(errorHandler);

app.listen(PORT,async()=>{
    console.log(`Server running on port ${PORT}`)
})

