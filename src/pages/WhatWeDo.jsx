import '@styles/whatWeDo.scss'

import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import AwardsAndRecognitionSection from "@components/common/AwardsSection"
import PartnerSection from "@components/common/PartnerSection"
import TestimonialsSection from "@components/common/TestimonialsSection"


import whatWeDoImg from '@images/what-we-do-hero-img.png'
import contentStrategyImg1 from '@images/content-strategy-1.png'
import contentStrategyImg2 from '@images/content-strategy-2.png'
import contentStrategyImg3 from '@images/content-strategy-3.png'
import contentStrategyImg4 from '@images/content-strategy-4.png'
import contentStrategyImg5 from '@images/content-strategy-5.png'
import contentStrategyImg6 from '@images/content-strategy-6.png'
import contentStrategyImg7 from '@images/content-strategy-7.png'
import contentStrategyImg8 from '@images/content-strategy-8.png'
import knowledgeImg1 from '@images/knowledge-img-1.png'
import knowledgeImg2 from '@images/knowledge-img-2.png'
import knowledgeImg3 from '@images/knowledge-img-3.png'
import { Helmet } from 'react-helmet'

const WhatWeDoPage = () => {

    const contentStrategyPoints = [
        {
            img: contentStrategyImg1,
            title: 'SOCIAL MEDIA STRATEGY',
            description: 'We develop winning social media strategies aligned with your brand and target audience. We analyze, set KPIs, and create a roadmap for success.',
        },
        {
            img: contentStrategyImg2,
            title: 'ANALYTICS AND REPORTING',
            description: "We track your content's performance with in-depth analytics and reporting. Our reports include key metrics like website traffic, social media engagement, and ROI.",
        },
        {
            img: contentStrategyImg3,
            title: 'PROJECT BRIEF CREATION',
            description: 'Clear project briefs are crucial for successful content creation. We excel at crafting detailed briefs outlining scope, target audience, desired outcomes, key messages, and deadlines.',
        },
        {
            img: contentStrategyImg4,
            title: 'CONTENT GUIDE CREATION',
            description: 'We develop comprehensive content guides for your team. These guides provide a centralized resource for your brand voice, style guide, target audience personas, content pillars, and editorial calendar.',
        },
        {
            img: contentStrategyImg5,
            title: 'CONTENT AUDITS',
            description: 'Content audits assess your existing content. We analyze your website, blogs, and social media to identify areas for improvement like outdated info, and optimize your content.',
        },
        {
            img: contentStrategyImg6,
            title: 'CONTENT PLANNING',
            description: 'We create effective content plans aligned with your goals. Our process includes theme identification, editorial calendars, and cross-channel scheduling.',
        },
        {
            img: contentStrategyImg7,
            title: 'SEO STRATEGY',
            description: 'We boost your SEO with keyword research, optimized content, and high-quality backlinks. Our goal: drive organic traffic and increase your online visibility.',
        },
        {
            img: contentStrategyImg8,
            title: 'BRAND MESSAGING',
            description: 'We craft compelling brand messaging that resonates. We define your brand voice, values, and USPs. This consistent message drives a cohesive and impactful brand experience.',
        },
    ]

    // const clientSuccessCards = [
    //     {
    //         img: clientSuccessImg1,
    //         title: 'MASTERING CONTENT WRITING',
    //     },
    //     {
    //         img: clientSuccessImg2,
    //         title: 'MASTERING CONTENT WRITING',
    //     },
    //     {
    //         img: clientSuccessImg3,
    //         title: 'MASTERING CONTENT WRITING',
    //     },
    // ]

    const knowledgePoints = [
        {
            img: knowledgeImg1,
            imgAlt: 'Visualize It',
            title: (<><span className="green-font">VISUALIZE</span> IT</>),
            description: 'This is the initial strategy phase. We sit down with you to understand your business goals, target audience, and competitive landscape. Think of it as sketching the blueprint for a house - we need to know the foundation, the desired number of rooms, and the overall style before we start building.'
        },
        {
            img: knowledgeImg2,
            imgAlt: 'Write It',
            title: (<><span className="green-font">WRITE</span> IT</>),
            description: "This is where the magic happens! Our skilled writers get to work, crafting compelling content that aligns with your brand voice and resonates with your target audience. It's like constructing the house itself - brick by brick, we build a strong foundation of engaging and informative content."
        },
        {
            img: knowledgeImg3,
            imgAlt: 'Publish It',
            title: (<><span className="green-font">PUBLISH</span> IT</>),
            description: "Once the content is polished and perfected, it's time to share it with the world! We carefully publish your content across the right channels, ensuring it reaches the eyes of your ideal audience. It's like unveiling the finished house, ready for people to admire and enjoy."
        },
    ]

    return (
        <div className="what-we-do-page">
            <Helmet>
                <title>ContentWritingPulse: Content Writing for All Industries</title>
                <meta name="description" content="Offering content writing for all industries, we craft high-quality blogs, articles, eCommerce content, and more to elevate your brand and engage audiences." />
                <link rel="canonical" href="https://contentwritingpulse.com/what-we-do" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="ContentWritingPulse: Content Writing for All Industries" />
                <meta property="og:description" content="Offering content writing for all industries, we craft high-quality blogs, articles, eCommerce content, and more to elevate your brand and engage audiences." />
                <meta property="og:url" content="https://contentwritingpulse.com/what-we-do" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-20T07:58:47+00:00" />
            </Helmet>

            <Header />

            {/* Hero section */}
            <section className="hero-section mt-3 mb-5 my-xl-5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="text-center">
                                <img src={whatWeDoImg} alt="Want Content Solutions? Here's What We Do" className='img-fluid' />
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="d-flex h-100 align-items-center mt-4 mt-lg-0">
                                <div>
                                    <h1 className="fw-semibold gray-font">Want Content Solutions? Here's What We Do</h1>

                                    <p className="gray-font">Content Writing Pulse is a professional writing company that tends to all aspects of content writing. From strategy, development, execution, and analysis to even any combination of the above, Content Writing Pulse is capable of halfway decent writing. It works closely with the client to find out what the unique business objectives of the client are, their target audience, and the competition they are up against, which then formulates a content strategy that maximizes ROI. Our team of professional writers provides top-quality content across different platforms: blog posts, website copy, social media content, and even more. While focusing on maintaining a consistent brand and image, these content users should also ensure quality control. The key metrics upon which we report regularly show how our content greets audience-friendly results concerning your business goal as part of the completely managed service, leaving each part of your content creation needs.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content strategy section */}
            <section className="content-strategy-section py-5">
                <div className="container">
                    <div className="text-center">
                        <h2 className="gray-font fw-bold mx-auto mb-3 text-uppercase">
                            What <span className="green-font">Content Strategy</span> and <span className="green-font">Creation Services</span> Does <span className="green-font">Content Writing Pulse</span> Provide?
                        </h2>

                        <p className="gray-font">A comprehensive range of content writing & marketing solutions is offered by Content Writing Pulse. We provide clear project briefs, track performance with comprehensive analytics, and create effective social media strategies.</p>
                    </div>

                    <div className="points-container">
                        <div className="row justify-content-center g-4 g-md-5">
                            {contentStrategyPoints.map((point, index) => (
                                <div className="col-sm-6 col-lg-4 col-xl-3" key={index}>
                                    <div className={`box box-${index + 1} position-relative`}>
                                        <div className="icon-container d-flex align-items-center justify-content-center">
                                            <div className="icon d-flex align-items-center justify-content-center">
                                                <img src={point.img} alt={point.title} />
                                            </div>

                                        </div>
                                        <h3 className="fw-semibold gray-font">{point.title}</h3>

                                        <p className="gray-font fw-light">{point.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards & Recognition section */}
            <AwardsAndRecognitionSection />

            {/* Client success section */}
            {/* <section className="client-success-section mt-5">
                <div className="container">
                    <div className="text-center">
                        <h2 className="gray-font fw-bold text-uppercase">
                            Our <span className="green-font">Client Success</span> Stories
                        </h2>

                        <p className="gray-font">Explore our Client Success Stories to see real-world examples of our impact and learn how we can help you achieve similar results.</p>
                    </div>

                    <div className="main-container mt-4">
                        <div className="row justify-content-center g-4">
                            {clientSuccessCards.map((card, index) => (
                                <div className="col-md-6 col-lg-4" key={index}>
                                    <div className="box">
                                        <img src={card.img} alt={card.title} className="img-fluid mb-3" />

                                        <h3 className="fw-semibold gray-font">{card.title}</h3>

                                        <a href="#" className="d-flex align-items-center gap-3 green-font fw-light text-decoration-none">
                                            Full Story
                                            <img src={rightArrowImg} alt="Right arrow" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section> */}
            {/* Testimonials section */}
            <TestimonialsSection />

            {/* Knowledge & experience section */}
            <section className="knowledge-section pt-5">
                <div className="container">
                    <div className="text-center">
                        <h4 className="fw-bold gray-font text-uppercase">
                            The <span className="green-font">Content Writing Pulse</span> Process in <span className="green-font">Writing</span>
                        </h4>

                        <p className="gray-font">At Content Writing Pulse, we follow a structured approach to ensure the creation of high-quality content that delivers results.</p>
                    </div>

                    <div className="main-container">
                        <div className="row g-0">
                            {knowledgePoints.map((point, index) => (
                                <div className="col-md-4" key={index}>
                                    <div className={`box box-${index + 1}`}>
                                        <div className="text-center">
                                            <img src={point.img} alt={point.imgAlt} className='mb-4' />

                                            <h5 className="gray-font fw-bold">
                                                {point.title}
                                            </h5>

                                            <p className="gray-font m-0">{point.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Partner Section */}
            <PartnerSection />

            <Footer />
        </div>
    )
}

export default WhatWeDoPage
