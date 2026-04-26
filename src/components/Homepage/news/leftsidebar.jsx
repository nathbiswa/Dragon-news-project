import Link from 'next/link';
import React from 'react';

const LeftSideBar = ({ categories, activeId }) => {
    console.log(categories);
    return (
        <div>
            <h2 className="text-4xl font-bold text-center">AllCategories</h2>
            <ul>
                {categories.map((category) => (
                    <li key={category.category_id} className={`${activeId === category.category_id ? 'bg-slate-200' : ''} flex flex-col gap-2  text-center justify-center text-2xl font-bold mt-6 rounded-md`} >

                        <Link className="block p-2" href={`/category/${category.category_id}`}> {category.category_name}</Link>
                    </li>
                ))}
            </ul>
        </div >
    );
};

export default LeftSideBar;