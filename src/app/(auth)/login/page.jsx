"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye } from "react-icons/fa";
import { IoIosEyeOff } from "react-icons/io";


const LoginPage = () => {
    const [isShowPassword, setIsShowPassword] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const onSubmit = async (data) => {
        const { email, password } = data;
        const { data: res, error } = await authClient.signIn.email({
            email: email, // required
            password: password, // required
            callbackURL: "/",
        })
        console.log(res, error);
    };

    return (
        <div className="flex justify-center items-center w-8/12 mx-auto bg-slate-200 h-[90vh] rounded-lg">

            <div className="p-8 bg-white roundex-lg space-y-4">
                <h1 className="text-3xl font-bold">Login your account</h1>
                <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend text-2xl font-bold">Email adress</legend>
                        <input {...register("email", { required: "Email is required" })} type="email" className="email-input text-semibold bg-gray-200 p-3" placeholder="Enter your email address" />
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
                    <button type="submit" className="submit-button mt-4 bg-[#403F3F] w-full text-white rounded-xl cursor-pointer">Login</button>
                    <div>
                        <p className="text-sm mt-4">Don't have an account? <Link href={"/register"} className=" text-red-500">Register</Link ></p>
                    </div>
                </form>
            </div >
        </div >
    );
};

export default LoginPage; 