"use client";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye } from "react-icons/fa";
import { IoIosEyeOff } from "react-icons/io";


const RegisterPage = () => {
    const [isShowPassword, setIsShowPassword] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const onSubmit = async (data) => {
        console.groupEnd(data, "data");
        const { name, email, password, photo } = data;
        console.log(name, photo, email, password);

        const { data: res, error } = await authClient.signUp.email({
            name: name, // required
            email: email, // required
            password: password, // required
            image: photo,
            callbackURL: "/login",
        })
        console.log(res, error);
        if (error) {
            alert(error.message);
        }
        if (res) {
            alert('SignUp Successfull');
        }
    };

    return (
        <div className="flex justify-center items-center w-8/12 mx-auto bg-slate-200 h-[80vh] rounded-lg py-8 mb-8">

            <div className="w-5/12 p-10 bg-white rounded-lg space-y-2">
                <h1 className="text-xl font-bold">Register your account</h1>
                <form className="space-y-1" onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend text-sm font-bold"> Enter Your Name</legend>
                        <input {...register("name", { required: "Name is required" })} type="text" className="name-input text-sm bg-gray-200 p-1" placeholder="Enter your name" />
                        {errors.name && <p className="text-red-500">{errors.name.message}</p>}
                    </fieldset>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend text-sm font-bold"> Enter Photo URL</legend>
                        <input {...register("photo", { required: "Photo URL is required" })} type="text" className="name-input text-sm bg-gray-200 p-1" placeholder="Enter your photo URL" />
                        {errors.photo && <p className="text-red-500">{errors.photo.message}</p>}
                    </fieldset>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend text-sm font-bold">Email adress</legend>
                        <input {...register("email", { required: "Email is required" })} type="email" className="email-input text-sm bg-gray-200 p-1" placeholder="Enter your email address" />
                        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
                    </fieldset>
                    <fieldset className="fieldset relative cursor-pointer">
                        <legend className="fieldset-legend text-2xl font-bold">Password</legend>
                        <input {...register("password", { required: "Password is required" })}
                            type={isShowPassword ? "text" : "password"} className="password-input text-semibold bg-gray-200 p-3" placeholder="Enter your password" />
                        <span className="absolute text-xl top-4 right-3" onClick={() => setIsShowPassword(!isShowPassword)}>
                            {isShowPassword ? < FaEye /> : <IoIosEyeOff />}
                        </span>
                        {errors.password && <p className="text-red-500">{errors.password.message}</p>}

                    </fieldset>
                    <button type="submit" className="submit-button mt-4 bg-[#403F3F] w-full text-white rounded-xl">Register</button>
                    <div>
                        <p className="text-sm mt-4">Already have an account? <Link href={"/login"} className=" text-red-500">Login</Link ></p>
                    </div>
                </form>
            </div >
        </div >
    );
};

export default RegisterPage; 