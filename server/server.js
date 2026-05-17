const express=require("express"); //creates the backend server
const dotenv=require("dotenv"); //loads variables from .env to the app
const cors=require("cors");//allows frontend to talk to backend
const connectDB=require("./src/config/db");
const User=require("./src/models/user.model");
const authRoutes= require("./src/routes/auth.routes");
const { protect }=require("./src/middleware/auth.middleware");
const taskRoutes = require("./src/routes/task.routes");
dotenv.config(); //loads environment variables
console.log("ENV CHECK:", process.env.MONGO_URI);

connectDB();

const app=express(); //this creates server instance (backend starts here)

//Middleware
app.use(cors()); //cors() allows requests from frontend, without this the browser blocks the request
app.use(express.json()); //allows server to understand json data
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

//test route
app.get("/",(req,res)=>{
    res.send("API is running...");
}); //handles GET request, req means request from client, res is the response sent back

app.get("/create-user",async(req,res)=> {
    const user=await User.create({
        name:"Xyz",
        email:"xyz@email.com",
        password:"123456",
    });
    res.json(user);
});
app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user,
  });
});


const PORT=process.env.PORT||5000;

app.listen(PORT, ()=> {
    console.log(`Server running on ${PORT}`);
}); //starts the server and the server waits for incoming requests