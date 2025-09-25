import { use, useState } from "react";
import Authlayout from "../../componants/layouts/Authlayout";
import { Link, useNavigate } from "react-router-dom";
import { validateEmail } from "../../utils/helper";
import Input from "../../componants/inputs/Input";
import ProfilePhotoSelector from "../../componants/inputs/ProfilePhotoSelector";
import axiosInstance  from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/ApiPath";
import { UserContext } from "../../context/UserContext";
import { useContext } from "react";
import uploadImage from "../../utils/uploadImage";
//import upload from "../../../../../backend/middleware/uploadMiddleware";



function SignUp() {
    const [profilePic, setProfilePic] = useState(null);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const {updateUser} = useContext(UserContext);

    const handleSignup = async (e) => {
        e.preventDefault();
        //console.log("Enter in function");
        let profileImageUrl = "";
        if(!fullName){
            setError("Please enter a full name");
            return;
        }
        if(!validateEmail(email)){
            setError("Please enter valid email");
            return;
        }
        if(!password){
            setError("Please enter valid password");
            return;
        }
        
        setError("");
        // signUp API call
        try{
            // upload image if present
            if(profilePic){
                const imgUploadRes = await uploadImage(profilePic);
                profileImageUrl  = imgUploadRes.imageUrl || "";
            }

            const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER , {
                fullName,email,password,profileImageUrl
            });
            const {token,user} = response.data;
            if(token){
                localStorage.setItem("token",token);
                updateUser(user);
                navigate("/dashboard");
            }
        }
        catch(error){
            if(error.response && error.response.data.message){
                setError(error.response.data.message);
            }
            else{
                setError("Sometthing went wrong , try again")
            }
        }

    }
    return (
        <Authlayout>
            <div className="lg-w[100%] h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center">
                <h3 className="text-xl font-semibold text-black">Create an Account</h3>
                <p className="text-xs text-slate-700 mt-[5px] md-6 ">Join us today by entering your details below </p>
                <form onSubmit={handleSignup}>
                    <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            value={fullName}
                            onChange={({ target }) => { setFullName(target.value) }}
                            label="Full Name"
                            placeholder="abc"
                            type="text"

                        />
                        <Input
                            value={email}
                            type="text"
                            placeholder="jhon@email.com"
                            label="Email Address"
                            onChange={({ target }) => setEmail(target.value)}
                        />
                        <div className="col-span-2">
                            <Input
                                value={password}
                                type="password"
                                placeholder="MINIMUM 8 CHARACTERS"
                                label="Password"
                                onChange={({ target }) => setPassword(target.value)}
                            />

                            {error && <p className="text-red-500 text-xs pb-2.5 ">{error}</p>}

                            <button onSubmit={handleSignup} className="btn-primary">SignUp</button>


                            <p className="text-[13px] text-slate-800 mt-3 ">
                                Already have an Account ?    {"  "}
                                <Link className="font-medium text-primary bg-purple underline" to="/login" >Login</Link>
                            </p>
                        </div>

                    </div>
                </form>
            </div>
        </Authlayout>
    );
}

export default SignUp;