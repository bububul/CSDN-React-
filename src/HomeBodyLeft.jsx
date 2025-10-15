import './App.css'
import { FaChevronRight } from 'react-icons/fa';
import { AiOutlineTrophy, AiOutlineEye } from 'react-icons/ai';
import { BiLike } from 'react-icons/bi';
import { BsBookmark } from 'react-icons/bs';
import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { bannerImage, texts, projectItems, articleMsg } from './data.js'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import {Autoplay, Navigation, Pagination} from "swiper/modules";
function Advertisement(){
    const [width, setWidth] = useState(0);
    const adRef = useRef(null);
    useEffect(() => {
        if (!adRef.current) return;
        const observer = new ResizeObserver((entries) => {
            for (let entry of entries){
                setWidth(entry.contentRect.width);
            }
        });
        observer.observe(adRef.current);
        return () => {observer.disconnect();};
    }, []);
    return (
      <div  ref={adRef} className="ad" style={{height: width > 700? '150px' : '80px'}}>
          <img src={'/image/6903e9ab2d3d42338e126d8c238dc9e7.png'} alt={''}></img>
          <div className="ad-text">
              <span>广告</span>
              <div></div>
          </div>
      </div>
    );
}
export function HomeTitle({title, message}) {
    return (
        <div className="home-top">
            <span>{title}</span>
            <p>{message}</p>
        </div>
    );
}
function BannerImage({bannerImage}){
    return (
        <div className="banner-image">
            {bannerImage.map((bannerImage, index) => (
                <div key={index} style={{backgroundImage: `url(${bannerImage.imageUrl})`}} onClick={() => {window.location.href = bannerImage.url;}}>
                    <p><span>{bannerImage.title}</span></p>
                </div>
            ))}
        </div>
    );
}
function HeadLine({texts}) {
    return (
        <div className="head-line">
            {texts.map((texts, index) => (
                <a  key={index} href={texts.url}><span></span><span>{texts.description}</span></a>
            ))}
        </div>
    );
}
function Banner({bannerImage, texts}) {
    return(
        <div style={{marginBottom:'32px'}}>
            <HomeTitle title={'资讯头条'} message=<>更多资讯  <FaChevronRight /></> />
            <BannerImage bannerImage={bannerImage}/>
            <HeadLine texts={texts} />
        </div>
    );
}
function Item ({items}){
    return (
        <div className="item-box">
            {items.map((item, index) => (
                <a key={index} className="item" href={item.url}>
                    <div className="item-image" style={{backgroundImage: `url(${item.imageUrl})`}}></div>
                    <div className="item-right">
                        <p className="item-title">{item.title}</p>
                        <div className="item-info">
                            <div className="item-details">
                                {item.type !== '' && <p className="item-type"><span style={{backgroundColor: item.color}}></span><p>{item.type}</p></p>}
                                {item.popularity !== '' && <p className="item-popularity"><img src={'/image/2058afcbeafe439aaa75f6227614d33e.png'} alt={''}/><p>{item.popularity}</p></p>}
                            </div>
                            <p className="item-btn">查看详情 <img src={'/image/72201a9d1fb140d18a305ec0ce381aca.png'} alt={''}/></p>
                        </div>
                    </div>
                </a>
            ))}
        </div>
    );
}
function ProjectItem(){
    return (
        <div style={{overflow: 'visible'}}>
            <Swiper
                style={{height: '240px'}}
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={30}
                slidesPerView={1}
                loop={true}
                autoplay={{delay: 5000}}
                pagination={{ clickable: true, el: '.my-swiper-pagination', }}
            >
                <SwiperSlide><Item items={projectItems}/></SwiperSlide>
                <SwiperSlide><Item items={projectItems}/></SwiperSlide>
                <SwiperSlide><Item items={projectItems}/></SwiperSlide>
                <SwiperSlide><Item items={projectItems}/></SwiperSlide>
            </Swiper>
            <div className="my-swiper-pagination"></div>
        </div>
    );
}
function Project(){
    return(
        <div style={{marginBottom: '32px'}}>
            <HomeTitle title={'开源项目'} message=<>更多开源项目  <FaChevronRight /></> />
            <ProjectItem />
        </div>
    );
}
function Article({articleMsg}){
     return(
        <div className="article-box">
            <a href={articleMsg.authorUrl} className="author-msg">
                <img src={articleMsg.authorImg} alt={''} />
                <span>{articleMsg.authorName}</span>
            </a>
            <div className="article-msg">
                <div className="article-msg-left">
                    <a href={articleMsg.url}><span>{articleMsg.title}</span></a>
                    <a href={articleMsg.url}><span>{articleMsg.content}</span></a>
                    <div className="article-msg-details">
                        <p><span><AiOutlineEye /></span>阅读{articleMsg.readNum}</p>
                        <p><span><BiLike /></span>{articleMsg.loveNum}赞</p>
                        <p><span><BsBookmark /></span>收藏{articleMsg.collectNum}</p>
                    </div>
                </div>
                <div className="article-msg-right">
                    <a href={articleMsg.url}>
                        <img src={articleMsg.imgUrl} alt={''}/>
                    </a>
                </div>
            </div>
        </div>
     );
}
function Articles(){
    const loadingRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [items, setItems] = useState(
        Array.from({length: 10},() => articleMsg)
    );
    const loadMore = async ()  => {
        if (loading) return;
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setItems( prev => [
            ...prev,
            ...Array.from({length: 3},() => articleMsg)
            ]
        )
        setLoading(false);
    }
    useEffect(() => {
        if (!loadingRef.current) return;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !loading) {
                    loadMore();
                }
            })
        });
        observer.observe(loadingRef.current);
        return () => {observer.disconnect();};
    }, []);
    return(
        <div>
            <HomeTitle title={'精选博客'} message=<><AiOutlineTrophy />排行榜</> />
            {
                items.map((item, index) => (
                    <Article key={index} articleMsg={item}  />
                ))
            }
            <div ref={loadingRef}></div>
            {loading && <div className="loading">加载中...</div>}
        </div>
    );
}
export default function HomeBodyLeft(){
    return (
        <div>
            <Advertisement/>
            <Banner bannerImage={bannerImage} texts={texts} />
            <Project />
            <Articles />
        </div>
    );
}