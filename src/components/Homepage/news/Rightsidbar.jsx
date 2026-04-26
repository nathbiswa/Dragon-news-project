"use client"
import { authClient } from '@/lib/auth-client';
import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const Rightsidbar = () => {
    const handleGoogleLogin = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });
        console.log(data);
    }
    const handleGihubLogin = async () => {
        const data = await authClient.signIn.social({
            provider: "github",
        });
        console.log(data);
    }
    return (
        <div>
            <div>
                <h2 className='text-2xl font-bold'>Login With</h2>
                <div className='flex flex-col gap-3 mt-5'>
                    <button className='btn border border-blue-500 text-blue-500' onClick={handleGoogleLogin}>
                        <FaGoogle /> Google</button>
                    <button className='btn' onClick={handleGihubLogin}><FaGithub /> GitHub</button>
                </div>
            </div>

        </div>
    );
};

export default Rightsidbar;