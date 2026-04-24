
import Marquee from 'react-fast-marquee';

const BreakingNews = () => {
    const news = [
        { id: 1, title: "Global Markets Show Signs of Recovery" },
        { id: 2, title: "New Technology Trends Emerging in 2026" },
        { id: 3, title: "Climate Change Initiatives Gain Momentum Worldwide" }
    ];
    return (
        <div className='container mx-auto flex bg-gray-300 p-2 rounded-lg'>
            <button className='btn text-white bg-pink-500'>Latest</button>
            <Marquee pauseOnHover>
                {news.map(item => (<span key={item.id} className='mx-4 text-lg font-semibold'>{item.title}</span>))}
            </Marquee>
        </div>
    );
};

export default BreakingNews;