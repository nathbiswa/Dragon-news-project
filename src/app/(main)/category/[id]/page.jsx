import CardNews from '@/components/Homepage/news/CardNews';
import LeftSideBar from '@/components/Homepage/news/leftsidebar';
import Rightsidbar from '@/components/Homepage/news/Rightsidbar';
import { getCategories, getNews } from '@/lib/data';
import React from 'react';

// async function getCategories() {
//     const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
//     const data = await res.json();
//     return data.data.news_category;
// }

// async function getNews(category_id) {
//     const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${category_id}`);
//     const data = await res.json();
//     return data.data;
// }

const CategotyDeatilsPage = async ({ params }) => {
    const { id } = await params;
    console.log(id);
    const categories = await getCategories();
    const news = await getNews(id);
    return (
        <div className="container mx-auto grid grid-cols-12 gap-3 my-10">
            <div className="col-span-3">
                <LeftSideBar categories={categories} activeId={id} ></LeftSideBar>
            </div>
            <div className=" shadow-2xl col-span-6">
                <h2 className="text-4xl font-bold text-center">News By Categorys</h2>
                <div className="grid grid-cols-1 p-3  gap-5 mt-6">
                    {news.length > 0 ? (
                        news.map((singleNews) => (
                            <CardNews key={singleNews._id} singleNews={singleNews}></CardNews>
                        ))
                    ) : (
                        (
                            <div className='text-center' >
                                <h3 className="text-sm font-bold">No news found for this category</h3>
                            </div>
                        ))}
                </div>
            </div>
            <div className="col-span-3">
                <Rightsidbar></Rightsidbar>
            </div>
        </div >
    );
};

export default CategotyDeatilsPage;