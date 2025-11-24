import React from 'react'
import "./Update.css";
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import axios from "axios";
import toast from "react-hot-toast";

const Updateuser = () => {
    const users = {
        name: "",
        email: "",
        address: "",
    };
    const [user,setUser] = useState(users)
    const navigate = useNavigate();
    const { id } = useParams();

    const inputHandler = (e) =>{
        const {name,value} = e.target;
        console.log(name,value);

        setUser({ ...user,[name]: value});
    };

    useEffect(() => {
        axios.get( `http://localhost:8000/api/task/${id}`)
        .then((response) => {
            setUser(response.data);
        })
        .catch((error) => {
            console.log(error);
        });
    },[id]);

    const submitForm = async(e) => {
        e.preventDefault();
        await axios.post("http://localhost:8000/api/task",user)
        .then((response) => {
            toast.success(response.data.message,{position:"top-right"});
            navigate("/");
        })
        .catch((error) => {
            console.log(error);
        });
    };

  return (
    <div className="addUser">
       <Link to="/" type="button" class="btn btn-secondary">
        <i class="fa-solid fa-backward"></i> Back
       </Link>

      <h3> Update User</h3>
      <form className="addUserForm" onSubmit={submitForm}>
        <div className="inputGroup">
            <label htmlFor="name">Name: </label>
            <input type="text" id="name" onChange={inputHandler} name="name" autoComplete="off" placeholder="Enter your name" />
        </div>
        <div className="inputGroup">
            <label htmlFor="email">E-mail: </label>
            <input type="email" id="email" onChange={inputHandler} name="email" autoComplete="off" placeholder="Enter your email" />
        </div>
        <div className="inputGroup">
            <label htmlFor="address">Address: </label>
            <input type="text" id="address" onChange={inputHandler} name="address" autoComplete="off" placeholder="Enter your address" />
        </div>
        <div className="inputGroup">
            <button type="submit" class="btn btn-primary">
                Submit
            </button>
        </div>
      </form>
    </div>
  )
}

export default Updateuser;
