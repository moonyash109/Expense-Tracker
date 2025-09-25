import React ,{ useContext, useState } from "react";
import Authlayout from "../../componants/layouts/Authlayout";
import { Link, useNavigate } from "react-router-dom";
import { validateEmail } from "../../utils/helper";

import Input from "../../componants/inputs/Input";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/ApiPath";
import { UserContext } from "../../context/UserContext";



function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const  {updateUser } = useContext(UserContext);
    const navigate = useNavigate();
    
    // handles login onSubmit
    const handleLogin = async (e) => {
        e.preventDefault();
        //console.login("Enter in function");
        if (!validateEmail(email)) {
            setError("Please enter a valid email");
            return;
        }
        if (!password) {
            setError("Please enter a valid password");
            return;
        }

        setError("");
          // API call
        try{
            const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN , {email,password});
            const {token,user} = response.data;
            if(token){
                localStorage.setItem("token",token);
                updateUser(user);
                navigate("/dashboard")
            }
        }    
        catch(error){
            if(error.response && error.response.data.message){
                setError(error.response.data.message)
            }
            else{
                setError("Something went wrong .. please try again later");
            }
        }      
    };

    return (
        <Authlayout>

            <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center">
                <h3 className="text-xl font-semibold text-black">Welcome Back</h3>
                <p className="text-xs text-slate-700 mt-[5px] mb-6">Please Enter your Login details</p>
                <form onSubmit={handleLogin}>
                    <Input
                        value={email}
                        type="text"
                        placeholder="jhon@email.com"
                        label="Email Address"
                        onChange={({ target }) => setEmail(target.value)}
                    />
                    <Input
                        value={password}
                        type="password"
                        placeholder="MINIMUM 8 CHARACTERS"
                        label="Password"
                        onChange={({ target }) => setPassword(target.value)}
                    />

                    {error && <p className="text-red-500 text-xs pb-2.5 ">{error}</p>}

                    <button  className="btn-primary">Login</button>
                    
                    
                    <p className="text-[13px] text-slate-800 mt-3 ">
                        Don't have an Account ?    {"  "}
                        <Link className="font-medium text-primary bg-purple underline" to="/signup" >SignUp</Link>
                    </p>

                </form>
            </div>
        </Authlayout>
    );
}

export default Login;