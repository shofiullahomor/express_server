import express, {NextFunction, Request, Response } from "express";

import initDB, { pool } from "./config/db";
import logger from "./middleware/logger";
import { userRoutes } from "./modules/user/user.routes";
import { todoRoutes } from "./modules/todos/todo.routes";
import { authRoutes } from "./modules/auth/auth.routes";


const app = express();

// parser;

app.use(express.json());
// app.use(express,urlencoded())

// initialize DB
initDB();
// logger midleware

app.get('/', logger, (req:Request, res:Response) => {
  res.send('Hello Next Level Developers')
})

// users CRUD
app.use("/users", userRoutes);

// todos crud
app.use("/todos", todoRoutes)
// auth routes
app.use("/auth", authRoutes);

app.use((req, res)=>{
    res.status(404).json({
        success: false,
        message: "Route not found",
        path:req.path,
    })
} )
export default app;