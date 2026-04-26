"use client"
import Link from 'next/link';
import avatarUser from "@/assets/user.png";
import Image from 'next/image';
import NavLink from './NavLink';
import { authClient } from '@/lib/auth-client';


const Navbar = () => {


    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;
    console.log(user, "user");
    return (
        <div className='container mx-auto flex justify-between items-center py-4 mt-5'>
            <div></div>
            <ul className='flex items-center gap-3 text-2xl text-gray-400'>
                <li>
                    <NavLink href="/">Home</NavLink>
                </li>
                <li>
                    <NavLink href="/about">About</NavLink>
                </li>
                <li>
                    <NavLink href="/career">Career</NavLink>
                </li>
            </ul>

            {isPending ? <span className="loading loading-spinner loading-xl"></span> : user ? <div className='flex items-center gap-4'>
                <h2>Hello: {user?.name}</h2>
                <Image className="rounded-full" src={user?.image || avatarUser}
                    alt="user Avatar" width={50} height={50} />
                <button className='btn bg-pink-500 text-white' onClick={async () => await authClient.signOut()}>Logout</button>
            </div> :
                <Link href="/login">
                    <button className='btn bg-pink-500 text-white'>Login</button>
                </Link>
            }
        </div >
    );
};

export default Navbar;