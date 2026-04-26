
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmark } from 'react-icons/ci';
import { IoMdEye, IoMdStar } from 'react-icons/io';
import { IoShareSocialOutline } from 'react-icons/io5';

const CardNews = ({ singleNews }) => {
    return (
        <div>
            <div className="card bg-base-100  shadow-sm p-2">
                <div className="card-body">
                    <div className='flex justify-between items-center'>
                        <div className='flex items-center gap-2'>
                            <figure className=' '>
                                <Image
                                    src={singleNews.author?.img}
                                    alt={singleNews.author?.title}
                                    width={60}
                                    height={60}
                                    className='p-4 rounded-full'
                                />
                            </figure>
                            <div>
                                <h2 className="text-sm font-bold">{singleNews.author?.name}</h2>
                                <p className="text-xs">{singleNews.author?.published_date}</p>
                            </div>
                        </div>
                        <div className='flex gap-3 items-center'>
                            <CiBookmark />
                            <IoShareSocialOutline />
                        </div>
                    </div>

                    <h2 className="card-title">{singleNews.title}</h2>
                </div>

                <div className="card-footer">
                    <figure className=' '>
                        <Image
                            src={singleNews.image_url}
                            alt={singleNews.title}
                            width={300}
                            height={300}
                            className='w-full'
                        />
                    </figure>
                </div>
                <div className='border-b-2 border-b-gray-200'>
                    <p className='line-clamp-3'>{singleNews.details}</p>
                    <Link href={`/news/${singleNews._id}`} className="btn btn-primary my-5">Read More</Link>
                </div>

                <div className='flex gap-5 justify-between items-center mt-5'>
                    <p className='text-lg font-bold flex gap-2 items-center'><IoMdStar className="text-yellow-500 text-xl" /> {singleNews.rating?.number}</p>
                    <p className='text-lg font-bold flex gap-2 items-center'><IoMdEye /> {singleNews.total_view}</p>
                </div>

            </div>
        </div >
    );
};

export default CardNews;