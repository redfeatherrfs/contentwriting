import '@styles/aboutUs.scss'

import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import AwardsAndRecognitionSection from "@components/common/AwardsSection"
import ContactUsSection from "@components/common/ContactUsSection"
import PartnerSection from "@components/common/PartnerSection"

import storyImg1 from '@images/story-1.png'
import storyImg2 from '@images/story-2.png'
import storyImg3 from '@images/story-3.png'
import coreValueImg1 from '@images/core-values-1.png'
import coreValueImg2 from '@images/core-values-2.png'
import coreValueImg3 from '@images/core-values-3.png'
import coreValueImg4 from '@images/core-values-4.png'
import ourPeopleImg from '@images/our-people.png'
import ourPeopleImg1 from '@images/our-people-1.png'
import ourPeopleImg2 from '@images/our-people-2.png'
import ourPeopleImg3 from '@images/our-people-3.png'
import { Helmet } from 'react-helmet'




const AboutUsPage = () => {
    const storyPoints = [
        {
            img: storyImg1,
            title: 'Rise of Content Writing Pulse',
            description: 'Content Writing Pulse was founded to address the surging demand for high-quality content, aiming to revolutionize business content creation.',
        },
        {
            img: storyImg2,
            title: 'Building a Foundation of Excellence',
            description: 'Content Writing Pulse prioritized excellence, assembling a skilled team, and investing heavily in research and development to stay ahead of content marketing, SEO, and digital communication trends.',
        },
        {
            img: storyImg3,
            title: 'Solutions for Everyone',
            description: 'Recognizing diverse client needs, Content Writing Pulse expanded its services, offering specialized solutions for agencies, brands, marketers, and digital publishers to cater to businesses of all sizes.',
        },
        {
            img: storyImg1,
            title: 'Shaping the Future of Content Marketing',
            description: 'Content Writing Pulse, a leading provider, continues to innovate, delivering cutting-edge solutions that focus on client satisfaction and impactful storytelling. This ensures its position at the forefront of content marketing.',
        },
    ]

    const coreValuesPoints = [
        {
            img: coreValueImg1,
            title: 'Excellence in Every Word',
            description: 'At Content Writing Pulse, we are committed to delivering the highest quality of work in every piece of content we create. We strive for clarity, precision, and impact in every sentence, ensuring that our content is informative but also engaging and persuasive. We believe that excellence is not just a goal but an ongoing pursuit, and we constantly strive to improve our skills and refine our craft.',
        },
        {
            img: coreValueImg2,
            title: 'Client-Centric Approach',
            description: 'Our clients are at the heart of everything we do. We understand that every client has unique needs and goals, and we work closely with them to understand their vision and translate it into compelling content. We prioritize open communication, transparency, and building long-term, mutually beneficial relationships with our clients.',
        },
        {
            img: coreValueImg3,
            title: 'Innovation and Adaptability',
            description: 'The digital landscape is constantly evolving, and we believe in staying ahead of the curve. We embrace new technologies and methodologies, continuously exploring innovative ways to create engaging and effective content. We are adaptable and responsive to the changing needs of our clients and the evolving demands of the digital world.',
        },
        {
            img: coreValueImg4,
            title: 'Passion for Storytelling',
            description: 'We believe that every piece of content has the potential to tell a compelling story. We are passionate about crafting narratives that resonate with audiences, evoke emotions, and inspire action. We strive to bring creativity and imagination to every project, transforming information into engaging and memorable experiences.',
        },
    ]

    const ourPeoplePoints = [
        {
            img: ourPeopleImg1,
            title: 'Collaborative and Supportive Environment',
            description: 'We foster a collaborative and supportive work environment where everyone feels valued and respected.'
        },
        {
            img: ourPeopleImg2,
            title: 'Personal and Professional Growth',
            description: 'We encourage continuous learning and encourage our team members to explore new skills and expand their knowledge base.'
        },
        {
            img: ourPeopleImg3,
            title: 'Work-Life Balance',
            description: 'We encourage flexible work arrangements where possible and promote a culture of respect for personal time and commitments.'
        },
    ]

    return (
        <div className="about-us-page">
            <Helmet>
                <title>About Us - Content Writing Pulse</title>
                <meta name="description" content="The Content Writing Pulse story. We're here to make content creation efficient and effective for your organization." />
                <link rel="canonical" href="https://contentwritingpulse.com/about-us" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="About Us - Content Writing Pulse" />
                <meta property="og:description" content="The Content Writing Pulse story. We're here to make content creation efficient and effective for your organization." />
                <meta property="og:url" content="https://contentwritingpulse.com/about-us" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-20T07:34:29+00:00" />
            </Helmet>

            <Header />

            {/* Story section */}
            <section className="story-section mb-5 mb-xl-0 py-5">
                <div className="container">
                    <h1 className="gray-font text-uppercase text-center fw-semibold">About us</h1>
                    <div className="row justify-content-center g-4">
                        {storyPoints.map((point, index) => (
                            <div className="col-sm-6 col-lg-6 col-xl-3" key={index}>
                                <div className={`box box-${index + 1} position-relative`}>
                                    <div className="icon-container d-flex align-items-center justify-content-center">
                                        <div className="icon d-flex align-items-center justify-content-center">
                                            <img src={point.img} alt={point.title} />
                                        </div>
                                    </div>

                                    <div className="content-container d-flex align-items-center h-100">
                                        <div>
                                            <h2 className="fw-semibold gray-font text-uppercase">{point.title}</h2>

                                            <p className="gray-font fw-light">{point.description}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core values section */}
            <section className="core-values-section py-5">
                <div className="container">
                    <div className="text-center">
                        <h2 className="fw-bold gray-font mb-md-5">OUR CORE <span className="green-font">VALUES</span></h2>
                    </div>

                    {coreValuesPoints.map((point, index) => (
                        <div className="row g-0" key={index}>
                            <div className="col-12">
                                <div className="core-values-container">
                                    <div className="row g-0">
                                        <div className="col-md-3 col-lg-2">
                                            <div className="icon d-flex h-100 justify-content-center align-items-center">
                                                <img src={point.img} alt={point.title} />
                                            </div>
                                        </div>

                                        <div className="col-md-9 col-lg-10">
                                            <div className="content">
                                                <h3 className="gray-font fw-bold text-uppercase">
                                                    {point.title}
                                                </h3>

                                                <p className="gray-font fw-light m-0">{point.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Awards & Recognition section */}
            <AwardsAndRecognitionSection />

            {/* Our people section */}
            <section className="our-people-section">
                <div className="container">
                    <div className="text-center">
                        <h4 className="gray-font fw-bold mb-4">
                            OUR <span className="green-font">PEOPLE</span> AND <span className="green-font">CULTURE</span>
                        </h4>
                    </div>

                    <div className="row">
                        <div className="order-2 order-lg-1 col-lg-6">
                            <div className="points-container d-flex h-100 align-items-center">
                                <div>
                                    {ourPeoplePoints.map((point, index) => (
                                        <div className={`d-flex gap-3 ${index !== ourPeoplePoints.length - 1 ? 'mb-3' : ''}`} key={index}>
                                            <div>
                                                <img src={point.img} alt={point.title} />
                                            </div>
                                            <div>
                                                <h5 className="green-font fw-semibold m-0 text-uppercase">{point.title}</h5>
                                                <p className="gray-font m-0">{point.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="order-1 order-lg-2 col-lg-6">
                            <div className="d-flex h-100 align-items-center">
                                <img src={ourPeopleImg} alt="Our People and Culture" className="img-fluid" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact us section */}
            <ContactUsSection />

            {/* Partner Section */}
            <PartnerSection />

            <Footer />
        </div>
    )
}

export default AboutUsPage
