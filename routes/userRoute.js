import express from "express"
import { create ,getAllUsers, getUserByID, update, deleteUser


 }      from "../controller/userController.js";
const route = express.Router();

route.post("/task",create);
route.get("/tasks",getAllUsers);
route.get("/task/:id",getUserByID);
route.put("/update/task/:id",update);
route.delete("/delete/task/:id",deleteUser);

export default route;