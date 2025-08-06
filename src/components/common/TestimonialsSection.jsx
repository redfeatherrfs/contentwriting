import '@styles/testimonialsSection.scss'

import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'

const TestimonialsSection = () => {
    const testimonials = [
        {
            // avatar: avatarImg,
            content: "Content Writing Pulse has been a game-changer for our business. Their writers consistently deliver high-quality, engaging content that resonates with our audience. We've seen a significant increase in website traffic and conversions since partnering with them.",
            name: 'John Anderson',
            // desgination: 'VLOGGER',
        },
        {
            // avatar: avatarImg,
            content: 'I was impressed by the speed and efficiency of Content Writing Pulse. They were able to quickly turn around a large volume of content without compromising quality. I highly recommend their services to anyone in need of professional content writing.',
            name: 'Emily Clark',
            // desgination: 'VLOGGER',
        },
        {
            // avatar: avatarImg,
            content: "The team at Content Writing Pulse is incredibly talented and easy to work with. They took the time to understand our brand and create content that truly reflects our voice. We're thrilled with the results!",
            name: 'Michael Brown',
            // desgination: 'VLOGGER',
        },
        {
            // avatar: avatarImg,
            content: "Content Writing Pulse has saved us countless hours of time and effort. Their AI writing tools and templates have made content creation a breeze. We're so grateful for their support.",
            name: 'Amanda Wright',
            // desgination: 'VLOGGER',
        },
        {
            // avatar: avatarImg,
            content: "I've used many content writing services, but Content Writing Pulse is by far the best. Their writers are skilled, their prices are affordable, and their customer service is top-notch. I'll definitely be using them again for future projects.",
            name: 'David Johnson',
            // desgination: 'VLOGGER',
        },
    ]

    return (
        <section className="testimonial-section py-4">
            <div className="container">
                <div className="text-center">
                    <p className="green-font fw-normal subheading">TESTIMONIALS</p>

                    <h3 className="gray-font mb-3 fw-semibold mt-4">WHAT THEY SAY ABOUT US?</h3>
                </div>

                <Swiper
                    className="testimonials"
                    modules={[Pagination, Autoplay]}
                    pagination={{
                        el: '.custom-swiper-pagination',
                        clickable: true,
                    }}
                    loop
                    autoplay
                    slidesPerView={3}
                    spaceBetween={60}
                    breakpoints={{
                        320: { slidesPerView: 1, spaceBetween: 60 },
                        768: { slidesPerView: 2, spaceBetween: 30 },
                        1024: { slidesPerView: 2, spaceBetween: 40 },
                        1200: { slidesPerView: 3, spaceBetween: 40 },
                    }}
                >
                    {testimonials.map((testimonial, i) => (
                        <SwiperSlide key={i}>
                            <div className="testimonial-slide">
                                {/* <img src={testimonial.avatar} alt={testimonial.name} className="img-fluid d-block mx-auto" /> */}

                                <div className="d-flex h-100 align-items-center text-center">
                                    <div>
                                        <p className="gray-font fw-light m-0">{testimonial.content}</p>
                                        <p className="mt-3 mb-0 fw-medium text-uppercase ">{testimonial.name}</p>
                                        {/* <p className="m-0 fst-italic">{testimonial.desgination}</p> */}
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className="custom-swiper-pagination d-flex justify-content-center mt-4"></div>
            </div>
        </section>
    )
}

export default TestimonialsSection
