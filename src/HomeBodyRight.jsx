import { Swiper, SwiperSlide } from 'swiper/react';
import './App.css'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import {Autoplay, Navigation, Pagination} from "swiper/modules"
import { HomeTitle } from "./HomeBodyLeft.jsx";
import {FaChevronRight} from "react-icons/fa";
import { blockList, liveItems, calenderList, courseList } from "./data.js";
function SwiperAds () {
    return (
        <div className="swiper-ads">
            <Swiper
                style={{height: '380px'}}
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={30}
                slidesPerView={1}
                loop={true}
                autoplay={{delay: 3000}}
                pagination={{ clickable: true, el: '.swiper-ads-pagination'}}
                navigation={{
                    nextEl: '.swiper-ads-button-next',
                    prevEl: '.swiper-ads-button-prev',
                }}
            >
                <SwiperSlide><a href="https://mall.csdn.net/vip?utm_source=251024_vip_sylb&utm_medium=ad.590"><img src="/image/700bb390991c4fefaa92035b658931d8.png" alt="" /></a></SwiperSlide>
                <SwiperSlide><a href="https://mall.csdn.net/vip?utm_source=251024_vip_sylb&utm_medium=ad.590"><img src="/image/700bb390991c4fefaa92035b658931d8.png" alt="" /></a></SwiperSlide>
                <SwiperSlide><a href="https://mall.csdn.net/vip?utm_source=251024_vip_sylb&utm_medium=ad.590"><img src="/image/700bb390991c4fefaa92035b658931d8.png" alt="" /></a></SwiperSlide>
                <SwiperSlide><a href="https://mall.csdn.net/vip?utm_source=251024_vip_sylb&utm_medium=ad.590"><img src="/image/700bb390991c4fefaa92035b658931d8.png" alt="" /></a></SwiperSlide>
                <SwiperSlide><a href="https://mall.csdn.net/vip?utm_source=251024_vip_sylb&utm_medium=ad.590"><img src="/image/700bb390991c4fefaa92035b658931d8.png" alt="" /></a></SwiperSlide>
                <div className="ad-text">
                    <span>广告</span>
                    <div></div>
                </div>
            </Swiper>
            <div className="swiper-ads-pagination"></div>
            <div className="swiper-button-prev"></div>
            <div className="swiper-button-next"></div>
        </div>
    );
}
function ContentBlock () {
    return (
        <div className="content-block">
            <HomeTitle title="社区推荐" message=<>更多  <FaChevronRight /></> />
            <div className="block-list">
                {blockList.map((item, index) => (
                    <a href={item.url}  key={index} className="block-item">
                        <div className="block-item-left">
                            <img src={item.imgUrl} alt="" />
                            <span>{item.title}</span>
                        </div>
                        <FaChevronRight style={{color: '#999'}} />
                    </a>
                ))}
            </div>
        </div>
    );
}
function ContentLive () {
    return (
        <div className="content-live">
            <HomeTitle title="直播" message=<>更多  <FaChevronRight /></> />
            <div className="live-list">
                {liveItems.map((item, index) => (
                    <a href={item.url} key={index} className="live-item">
                        <div className="live-img">
                            <img src={'/image/live-icon.06f65449.png'} alt="" />
                        </div>
                        <div className="live-text">
                            <h3>{item.title}</h3>
                            <p>
                                <span>{item.timeHot}</span>
                                {
                                    !item.timeHot?.includes('热度') &&
                                    <>
                                        <img src={'/image/livemake.ed2b6426.png'} alt="" />
                                        <span>直播预约</span>
                                    </>
                                }
                            </p>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
}
function ContentCalender () {
    return (
      <div className="content-calender">
          <HomeTitle title="活动日历" message=<>更多  <FaChevronRight /></> />
          <div className="calender-list">
              {
                  calenderList.map((item, index) => (
                      <div className="calender-item" key={index} >
                          <div>
                              <p>{item.day}</p>
                              <p>{item.month}</p>
                          </div>
                          <a href={item.url}>
                              <span>{item.title}</span>
                              <span>{item.place}</span>
                          </a>
                      </div>
                  ))
              }
          </div>
      </div>
    );
}
function ContentCourse () {
     return (
         <div className="content-course">
             <HomeTitle title="精品课程" message=<>更多 <FaChevronRight />  </> />
             <div className="course-list">
                 {
                     courseList.map((item, index) => (
                         <a href={item.url} key={index} className="course-item">
                             <div className="course-img">
                                 <img src={item.imgUrl} alt="" />
                                 <p>VIP</p>
                             </div>
                             <div className="course-text">
                                 <p>{item.title}</p>
                                 <p>{item.author}</p>
                                 <p>共 {item.content} 节 · {item.learnNum} 人学习</p>
                             </div>
                         </a>
                     ))
                 }
             </div>
         </div>
     );
}
export default function  HomeBodyRight (){
    return(
        <div>
            <SwiperAds />
            <ContentBlock />
            <ContentLive />
            <ContentCalender />
            <ContentCourse />
        </div>
    );
};