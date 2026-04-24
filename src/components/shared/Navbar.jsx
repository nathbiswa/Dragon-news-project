import Link from 'next/link';
import avatarUser from "@/assets/user.png";
import Image from 'next/image';
import NavLink from './NavLink';

const Navbar = () => {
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
            <div className='flex items-center gap-4'>
                <Image src={avatarUser} alt="User" width={50} height={50} />
                <button className='btn bg-pink-500 text-white'>Login</button>
            </div>
        </div >
    );
};

export default Navbar;