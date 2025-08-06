import '@styles/commonCarouselSection.scss'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/autoplay'

const CommonCarouselSection = ({ heading, slides }) => {

    return (
        <section className="common-carousel-section my-5">
            <div className="container">
                <h3 className="gray-font fw-bold text-center mb-0 mb-md-4">
                    <span className="green-font">{heading}</span> WE HAVE WORKED WITH
                </h3>

                <div className="main-container">
                    <a className="slider-button slider-button-prev"><i className="fa-solid fa-chevron-left"></i></a>
                    <a className="slider-button slider-button-next"><i className="fa-solid fa-chevron-right"></i></a>
                    <Swiper
                        className='slider-wrapper'
                        modules={[Navigation, Autoplay]}
                        navigation={{ prevEl: '.slider-button-prev', nextEl: '.slider-button-next' }}
                        loop
                        autoplay
                        slidesPerView={3}
                        spaceBetween={60}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1200: { slidesPerView: 3 },

                        }}
                    >
                        {slides.map((slide, index) => (
                            <SwiperSlide key={index}>
                                <div className="slide text-center">
                                    <div className='d-flex align-items-center h-100'>
                                        <div>
                                            <h4 className="green-font fw-semibold text-uppercase">{slide.title}</h4>
                                            <p className="fw-light gray-font m-0">{slide.description}</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}

export default CommonCarouselSection
