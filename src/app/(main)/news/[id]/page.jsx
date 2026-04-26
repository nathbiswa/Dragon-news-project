import { newsDetails } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { CiBookmark } from 'react-icons/ci';
import { IoMdEye, IoMdStar } from 'react-icons/io';
import { IoShareSocialOutline } from 'react-icons/io5';

const NewsDetailsPage = async ({ params }) => {
    const { id } = await params;

    console.log(id);

    const news = await newsDetails(id);
    console.log(news, "news");

    return (
        <div className='w-6/12 mx-auto'>
            <div className="card bg-base-100  shadow-sm p-2">
                <div className="card-body">
                    <div className='flex justify-between items-center'>
                        <div className='flex items-center gap-2'>
                            <figure className=' '>
                                <Image
                                    src={news.author?.img}
                                    alt={news.author?.name}
                                    width={60}
                                    height={60}
                                    className='p-4 rounded-full'
                                />
                            </figure>
                            <div>
                                <h2 className="text-sm font-bold">{news.author?.name}</h2>
                                <p className="text-xs">{news.author?.published_date}</p>
                            </div>
                        </div>
                        <div className='flex gap-3 items-center'>
                            <CiBookmark />
                            <IoShareSocialOutline />
                        </div>
                    </div>

                    <h2 className="card-title">{news.title}</h2>
                </div>

                <div className="card-footer">
                    <figure className=' '>
                        <Image
                            src={news.image_url}
                            alt={news.title}
                            width={300}
                            height={300}
                            className='w-full'
                        />
                    </figure>
                </div>
                <div className='border-b-2 border-b-gray-200'>
                    <p className=''>{news.details}</p>
                    <Link href={`/category/${news.category_id}`} className="btn btn-primary my-5">See other news for this category <BsArrowRight /></Link>
                </div>

                <div className='flex gap-5 justify-between items-center mt-5'>
                    <p className='text-lg font-bold flex gap-2 items-center'><IoMdStar className="text-yellow-500 text-xl" /> {news.rating?.number}</p>
                    <p className='text-lg font-bold flex gap-2 items-center'><IoMdEye /> {news.total_view}</p>
                </div>

            </div>
        </div>
    );
};

export default NewsDetailsPage;