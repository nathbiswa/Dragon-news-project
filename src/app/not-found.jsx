import Link from 'next/link';
import React from 'react';

const NotFoundPage = () => {
    return (
        <div className='h-min-[80vh] w-8/12 grid grid-cols text-center mt-20 items-center justify-center mx-auto  gap-4'>
            <h2 className='text-4xl text-green-500'>Page Not Found</h2>
            <p className='text-gray-400 font-semibold'>The page you are looking for does not exist.</p>
            <Link href="/"         >
                <button className='btn btn-secondary'>Go Back to Home</button>
            </Link>
        </div>
    );
};

export default NotFoundPage;