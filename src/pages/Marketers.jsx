import '@styles/marketers.scss'

import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import HeroSection from "@components/common/HeroSection"
import SimplifyContentCreationSection from "@components/common/SimplifyContentCreationSection"
import AwardsAndRecognitionSection from "@components/common/AwardsSection"
import CommonCarouselSection from "@components/common/CommonCarouselSection"
import ContactUsSection from "@components/common/ContactUsSection"
import PartnerSection from "@components/common/PartnerSection"
import FAQsSection from "@components/common/FAQsSection"

import marketersHeroSectionImg from '@images/marketers-hero-img.png'
import contentCreationImg1 from '@images/content-creation-1.png'
import contentCreationImg2 from '@images/content-creation-2.png'
import contentCreationImg3 from '@images/content-creation-3.png'
import craftingStoryImg from '@images/crafting-story-marketers.png'
import reliabilityImg from '@images/reliability-marketers.png'

import { useState } from 'react'
import { Helmet } from 'react-helmet'



const MarketersPage = () => {

    const [activeTab, setActiveTab] = useState(0)

    const tabs = [
        {
            title: "Content That Converts",
            content: "We specialize in creating content that drives results. Our Content Writing Services for Marketers include SEO-optimized website copy, engaging blog posts, persuasive landing pages, and targeted email campaigns designed to convert website visitors into leads and customers.",
        },
        {
            title: "A Full Suite of Marketing Content Services",
            content: "We offer a comprehensive suite of Content Writing Services for Marketers to fuel your marketing efforts. From website copy and blog posts to social media content and email campaigns, we provide a wide range of services to meet all your content marketing needs.",
        },
        {
            title: "Driving Results with Content",
            content: "We believe that content is a powerful marketing tool. Our Content Writing Services for Marketers help you achieve your marketing goals by creating high-quality, engaging content that resonates with your audience, builds brand awareness, and drives conversions.",
        },
    ];

    const faqs = [
        {
            q: 'What does a marketing content writer do?',
            a: 'A marketing content writer creates engaging and persuasive written materials to promote products, services, or brands.'
        },
        {
            q: 'Who writes marketing content?',
            a: 'Marketing content can be written by in-house teams, freelance writers, copywriters, and content marketing agencies.'
        },
        {
            q: 'What is the difference between a content marketer and a copywriter?',
            a: 'A content marketer focuses on creating valuable and relevant content to attract and engage an audience, while a copywriter focuses on persuasive language to drive conversions.'
        },
        {
            q: 'What type of content writing is in demand?',
            a: "Content writing in demand includes SEO-optimized articles, social media posts, video scripts, email marketing campaigns, and website copy."
        },
        {
            q: 'Do marketers create content?',
            a: 'Yes, marketers are heavily involved in content creation, either by writing it themselves or overseeing the work of writers.'
        },
    ]

    return (
        <div className="marketers-page">
            <Helmet>
                <title>Content Writing Services for Marketers - Content Writing Pulse</title>
                <meta name="description" content="Our professional content writing services for marketers are the perfect solution for companies. Hire ContentWritingPulse today." />
                <link rel="canonical" href="https://contentwritingpulse.com/marketers" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="Content Writing Services for Marketers - Content Writing Pulse" />
                <meta property="og:description" content="Our professional content writing services for marketers are the perfect solution for companies. Hire ContentWritingPulse today." />
                <meta property="og:url" content="https://contentwritingpulse.com/marketers" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-20T07:36:14+00:00" />
            </Helmet>

            <Header />

            {/* Hero section */}
            <HeroSection
                heading={(
                    <>
                        Professional <span className="green-font">Content Writing</span> Services for <span className="green-font">marketers</span>
                    </>
                )}

                leftColumnData={{
                    heading: "Overcoming Digital Marketing Challenges with Effective Content Strategy",
                    content: [
                        "Marketers face numerous challenges in today's dynamic digital landscape, including fierce competition, evolving consumer behavior, and the ever-changing digital landscape. Standing out from the noise requires a robust content strategy that delivers impactful results. Content Writing Pulse understands these challenges and empowers marketers with the tools and expertise they need to succeed. We recognize that compelling content is the cornerstone of any successful marketing campaign, driving brand awareness, generating leads, nurturing customer relationships, and ultimately achieving key business objectives like increased revenue and customer loyalty. Our team of experienced content writers for marketers is skilled at crafting high-impact content that resonates with your target audience, delivers key messages effectively, and drives measurable results across all channels. By leveraging our Professional Content Writing Services for marketers, you can achieve your marketing goals and gain a competitive edge in the digital world.",
                    ],
                }}

                rightColumnData={{
                    image: marketersHeroSectionImg,
                    imgAlt: "Overcoming Digital Marketing Challenges with Effective Content Strategy",
                }}
            />

            {/* Content creation section */}
            <SimplifyContentCreationSection
                heading={(
                    <>WE SIMPLIFY <span className="green-font">CONTENT CREATION</span></>
                )}
                points={[
                    {
                        img: contentCreationImg1,
                        title: 'Easy to use',
                        description: 'Nibh enim habitant dictum interdum egestas nostra ornare aliquam ultrices curae imperdiet. A pretium etiam',
                    },
                    {
                        img: contentCreationImg2,
                        title: 'Fast turnaround',
                        description: 'Nibh enim habitant dictum interdum egestas nostra ornare aliquam ultrices curae imperdiet. A pretium etiam',
                    },
                    {
                        img: contentCreationImg3,
                        title: 'Exceptional Quality',
                        description: 'Nibh enim habitant dictum interdum egestas nostra ornare aliquam ultrices curae imperdiet. A pretium etiam',
                    },
                ]}
            />

            {/* Crafting Your Story Section */}
            <section className="craft-story-section">
                <div className="container">
                    <h2 className="gray-font fw-bold text-center text-uppercase">
                        Why Choose Our <span className="green-font">Expert Content Writing Team</span>
                    </h2>

                    <p className="gray-font text-center mb-4">Discover how our skilled content writers can elevate your marketing strategy with high-impact content that drives results.</p>

                    <div className="row">
                        <div className="order-2 order-lg-1 col-lg-6 col-xl-5">
                            <div className="d-flex h-100 align-items-center">
                                <div>
                                    <div className='mb-4'>
                                        <h3 className="fw-semibold green-font text-uppercase">The Value of a Skilled Content Writer for Marketers</h3>
                                        <h5 className="gray-font fw-normal">There is nothing more precious than a well-skilled content writer for marketers in the digital world today. This person can tell stories that are so riveting and relatable to a target audience that there's engagement and, eventually, marketing goals are met.</h5>
                                    </div>

                                    <div className='mb-4'>
                                        <h3 className="fw-semibold green-font text-uppercase">Partnering with Top Content Writers for Marketers</h3>
                                        <h5 className="gray-font fw-normal">Professional content writers are a boon for marketers as they help in the creation of high-quality, high-impact content with the necessary results. A good content writer knows the tricks of the trade in marketing and can therefore create beautiful write-ups that become messages from one corner of the world to the other.</h5>
                                    </div>

                                    <button className="btn custom-btn-primary-outline" data-bs-toggle='modal' data-bs-target='#popupForm'>DISCOVER MORE</button>
                                </div>
                            </div>
                        </div>

                        <div className="order-1 order-lg-2 col-lg-6 col-xl-7">
                            <div className="d-flex h-100 align-items-center justify-content-center">
                                <div className='mb-4 mb-lg-0'>
                                    <img src={craftingStoryImg} alt="Why Choose Our Expert Content Writing Team" className="img-fluid" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards & Recognition section */}
            <AwardsAndRecognitionSection />

            {/* Reliability section */}
            <section className="reliability-section text-white">
                <div className="row g-0">
                    <div className="col-xl-6 col-xxl-5">
                        <div className="left-column">
                            <div className="d-flex h-100 align-items-center">
                                <div>
                                    <h3 className="fw-bold text-uppercase">Comprehensive Content Solutions That Drive Conversions and Results</h3>
                                    <div className="tabs-section">
                                        <div className="tabs">
                                            {tabs.map((tab, index) => (
                                                <div key={index}>
                                                    <button
                                                        className={`tab-button text-uppercase ${activeTab === index ? "active" : ""}`}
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
                                            <div className='mt-5'>
                                                <button className="btn custom-btn-primary-outline" data-bs-toggle='modal' data-bs-target='#popupForm'>DISCOVER MORE</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-6 col-xxl-7">
                        <div className="right-column" style={{ backgroundImage: `url(${reliabilityImg})` }}></div>
                    </div>
                </div>
            </section>

            {/* Marketers carousel Section */}
            <CommonCarouselSection
                heading="MARKETERS"
                slides={[
                    {
                        title: 'Digital Marketers',
                        description: 'Focuses on online marketing channels like social media, search engine optimization (SEO), and email marketing.',
                    },
                    {
                        title: 'Content Marketers',
                        description: 'Creates valuable and relevant content to attract and engage a target audience.',
                    },
                    {
                        title: 'Social Media Marketers',
                        description: "Manages a brand's presence on social media platforms to build relationships and drive engagement.",
                    },
                    {
                        title: 'Digital Marketers',
                        description: 'Focuses on online marketing channels like social media, search engine optimization (SEO), and email marketing.',
                    },
                    {
                        title: 'Content Marketers',
                        description: 'Creates valuable and relevant content to attract and engage a target audience.',
                    },
                    {
                        title: 'Social Media Marketers',
                        description: "Manages a brand's presence on social media platforms to build relationships and drive engagement.",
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

export default MarketersPage
