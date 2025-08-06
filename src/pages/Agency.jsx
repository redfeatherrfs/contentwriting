import '@styles/agency.scss'

import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import AwardsAndRecognitionSection from "@components/common/AwardsSection"
import ContactUsSection from "@components/common/ContactUsSection"
import PartnerSection from "@components/common/PartnerSection"
import HeroSection from "@components/common/HeroSection"
import SimplifyContentCreationSection from "@components/common/SimplifyContentCreationSection"
import CommonCarouselSection from "@components/common/CommonCarouselSection"
import FAQsSection from "@components/common/FAQsSection"

import agencyHeroSectionImg from '@images/agency-hero-img.png'
import craftingStoryImg from '@images/crafting-story.png'
import reliabilityImg from '@images/reliability.png'

import { useState } from 'react'
import { Helmet } from 'react-helmet'



const AgencyPage = () => {

    const [activeTab, setActiveTab] = useState(0)

    const tabs = [
        {
            title: "MEET YOUR DEADLINES",
            content: "Deadlines are important, and our team will always stay on top of your project. First-rate work will come within time through productive workflows and proactive communication in order to minimize stress and hindrances.",
        },
        {
            title: "FLEXIBLE TO MATCH YOUR NEEDS",
            content: "Every project is different. That's the reason we offer options flexible enough to cover your precise needs and timelines. Whether it's a flash turnaround for urgent projects or a more flexible time for long-term campaigns, we can dovetail into your schedule to produce outstanding results.",
        },
        {
            title: "DEDICATED PROJECT TEAM",
            content: "It's personal with us. You have a project-based team that will work entirely with you all through the project. Thus, communication flows and project management are very clear, and there's a seamless feel from start to finish.",
        },
    ]

    const faqs = [
        {
            q: 'Do you provide content written entirely by humans?',
            a: 'Yes, we provide content written entirely by human writers.'
        },
        {
            q: 'Why is Content Writing Pulse different?',
            a: 'Content Writing Pulse differentiates itself by focusing on high-quality, human-written content, strategic content planning, and a deep understanding of client needs.'
        },
        {
            q: 'What does a content writing agency do?',
            a: 'A content writing agency creates high-quality written content for businesses, such as website copy, blog posts, social media posts, and marketing materials.'
        },
        {
            q: 'What services does a Content Writer provide?',
            a: "Content writers provide a range of services, including writing, editing, proofreading, and content strategy development."
        },
        {
            q: 'What is the most trusted online writing service?',
            a: 'Look for agencies with strong client testimonials, proven experience, and a focus on high-quality, original content. Content Writing Pulse is a highly regarded agency known for its commitment to excellence and client satisfaction.'
        },
    ]

    return (
        <div className="agency-page">
            <Helmet>
                <title>Content Writing Services for Digital Marketing Agencies</title>
                <meta name="description" content="The top content provider for agencies! Whether you serve a few clients or many, impress them all with premium-quality content." />
                <link rel="canonical" href="https://contentwritingpulse.com/agencies" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="Content Writing Services for Digital Marketing Agencies" />
                <meta property="og:description" content="The top content provider for agencies! Whether you serve a few clients or many, impress them all with premium-quality content." />
                <meta property="og:url" content="https://contentwritingpulse.com/agencies" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-23T06:56:32+00:00" />
            </Helmet>

            <Header />

            {/* Hero section */}
            <HeroSection
                heading={(
                    <>
                        Professional <span className="green-font">Content Writing</span> Services for <span className="green-font">Agencies</span>
                    </>
                )}

                leftColumnData={{
                    heading: 'Streamlined Content Writing Services for Agencies: Enhance Efficiency and Deliver Excellence',
                    content: [
                        "Content Writing Pulse understands every agency's peculiar problems in delivering high-quality content for clients. It can be very challenging to have multiple projects, tight deadlines, and the need to prove the worth they can get through content marketing. As a content provider for agencies, we offer a complete suite of content creation for agencies to streamline your agency workflow and improve your deliverables to clients.",
                        "Our skilled content writers for agencies would know how to make writing compelling but also very effective content in every format-from website copy to blog posts, social media content, marketing materials, etc. Deadlines are a big part of our life; we understand that in every intersection with consistent quality so that you can focus on real business growth, while we lift the significant pinch of work by writing content for you.",
                        "You will get a dependable, high-quality content provider on your part for today with Content Writing Pulse to agencies, which could improve your efficiency and effectiveness. Our influence would be putting problems aside so that you deliver to clients what is beyond their expectations. Amazement strengthens its bond with you as an agency and achieves that much affordability in growing and earning you profit as an agency."
                    ],
                }}

                rightColumnData={{
                    image: agencyHeroSectionImg,
                    imgAlt: 'Streamlined Content Writing Services for Agencies: Enhance Efficiency and Deliver Excellence'
                }}
            />

            {/* Content creation section */}
            <SimplifyContentCreationSection />

            {/* Crafting Your Story Section */}
            <section className="craft-story-section py-5">
                <div className="container">
                    <h2 className="gray-font fw-bold text-center text-uppercase">
                        Content Writer for <span className="green-font">Agencies</span>
                    </h2>

                    <p className="gray-font text-center mb-4">By partnering with Content Writing Pulse content writers, agencies can:</p>

                    <div className="row">
                        <div className="col-lg-7 col-xl-8 ">
                            <div className="d-flex h-100 align-items-center justify-content-center">
                                <div>
                                    <img src={craftingStoryImg} alt="Content Writer For Agencies" className="img-fluid" />
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5 col-xl-4 ">
                            <div className="d-flex h-100 align-items-center">
                                <div>
                                    <div className='mb-4'>
                                        <h3 className="fw-semibold green-font text-uppercase">Enhance Client Deliverables</h3>
                                        <h5 className="gray-font fw-normal">Agencies can enhance client deliverables by consistently producing high-quality, engaging, and impactful content that meets and exceeds client expectations.</h5>
                                    </div>

                                    <div className='mb-4'>
                                        <h3 className="fw-semibold green-font text-uppercase">Streamline Workflows & Increase Efficiency</h3>
                                        <h5 className="gray-font fw-normal">Agencies can streamline workflows and significantly increase efficiency. Our team of skilled writers seamlessly integrates into your agency's processes, delivering high-quality content on time and within budget.</h5>
                                    </div>

                                    <button className="btn custom-btn-primary-outline" data-bs-toggle='modal' data-bs-target='#popupForm'>DISCOVER MORE</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards & Recognition section */}
            <AwardsAndRecognitionSection />

            {/* Reliability section */}
            <section className="reliability-section py-5">
                <div className="container">
                    <h3 className="fw-bold text-white text-center">RELIABILITY YOU CAN COUNT ON</h3>

                    <div className="main-container">
                        <div className="row">
                            <div className="order-2 order-lg-1 col-lg-6">
                                <div className="d-flex h-100 align-items-center">
                                    <div className="tabs-section">
                                        <div className="tabs">
                                            {tabs.map((tab, index) => (
                                                <div key={index}>
                                                    <button
                                                        className={`tab-button ${activeTab === index ? "active" : ""}`}
                                                        onClick={() => setActiveTab(index)}
                                                    >
                                                        {tab.title}
                                                    </button>

                                                    {activeTab === index && (
                                                        <div className="tab-content">
                                                            <p className="tab-description">{tabs[activeTab].content}</p>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                            <div className='mt-3 mt-md-5'>
                                                <button className="btn custom-btn-primary border border-white" data-bs-toggle='modal' data-bs-target='#popupForm'>DISCOVER MORE</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="order-1 order-lg-2 col-lg-6">
                                <div className="d-flex h-100 align-items-center justify-content-center justify-content-lg-end">
                                    <div>
                                        <img src={reliabilityImg} alt="RELIABILITY YOU CAN COUNT ON" className="img-fluid" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Agencies carousel Section */}
            <CommonCarouselSection
                heading="AGENCIES"
                slides={[
                    {
                        title: 'ADVERTISING AGENCIES',
                        description: 'We have successfully partnered with numerous leading advertising agencies, providing high-quality content for a wide range of campaigns.',
                    },
                    {
                        title: 'CREATIVE AGENCIES',
                        description: 'We collaborate closely with creative agencies to bring their innovative ideas to life through compelling and impactful content.',
                    },
                    {
                        title: 'PR AGENCIES',
                        description: 'We work closely with PR agencies to develop and execute effective public relations campaigns.',
                    },
                    {
                        title: 'ADVERTISING AGENCIES',
                        description: 'We have successfully partnered with numerous leading advertising agencies, providing high-quality content for a wide range of campaigns.',
                    },
                    {
                        title: 'CREATIVE AGENCIES',
                        description: 'We collaborate closely with creative agencies to bring their innovative ideas to life through compelling and impactful content.',
                    },
                    {
                        title: 'PR AGENCIES',
                        description: 'We work closely with PR agencies to develop and execute effective public relations campaigns.',
                    },
                ]}
            />

            {/* Contact us section */}
            <ContactUsSection />

            {/* FAQs section */}
            <FAQsSection faqs={faqs} />

            {/* Partner Section */}
            <PartnerSection />

            <Footer />
        </div>
    )
}

export default AgencyPage
