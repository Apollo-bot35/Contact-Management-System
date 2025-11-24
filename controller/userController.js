import task from "../model/userModel.js";


//INSERT DATA
export const create = async(req,res) => {
    try{
        const newUser = new task(req.body);
        const {email} = newUser;

        const userExist = await task.findOne({email});
        if (userExist) {
            return res.status(400).json({mssage: "User already exists."});
        }
        const savedData = await newUser.save(); 
        //res.status(200).json(savedData);
        res.status(200).json ({message: "User created successfully"});


    }catch (error) {
        res.status(500).json({errorMessage:error.message})
    }
};


//RETRIEW DATA
export const getAllUsers = async (req,res) => {
    try{
        const userData = await task.find();
        if (!userData || userData.length === 0){
        return res.status(404).json({message:"User data not found."});
    }  res.status(200).json(userData);
} catch (error) {
        res.status(500).json({ errorMessage: error.message});
    }
};


//GET DATA BY ID
export const getUserByID = async (req, res) => {
    try{
        const id = req.params.id;
        const userExist = await task.findById(id);
        if (!userExist){
            return res.status(404).json({message:"User data not found."});
        }
        res.status(200).json(userExist);
    } catch (error){
        res.status(500).json({errorMessage: error.message});
    }
};

//UPDATE DATA
export const update = async (req,res) => {
    try {
        const id = req.params.id;
        const userExist = await task.findById(id);
        if (!userExist){
            return res.status(404).json({message: "User not found"});
        }
        const updatedData = await task.findByIdAndUpdate(id,req.body,{
            new:true
        });
        res.status(200).json(updatedData);
    } catch (error){
        res.status(500).json({errorMessage: error.message});
    }
};

//DELETE DATA
export const deleteUser = async (req,res) => {
    try{
        const id = req.params.id;
        const userExist = await task.findById(id);
        if (!userExist){
            return res.status(404).json({message:"User not found."});
        }
        await task.findByIdAndDelete(id);
        res.status(200).json({message:"User deleted successfully. "});
    } catch (error) {
        res.status(500).json({errorMessage: error.message});
    }
};