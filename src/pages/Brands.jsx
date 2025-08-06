import '@styles/brands.scss'

import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import HeroSection from "@components/common/HeroSection"
import SimplifyContentCreationSection from "@components/common/SimplifyContentCreationSection"
import AwardsAndRecognitionSection from "@components/common/AwardsSection"
import CommonCarouselSection from "@components/common/CommonCarouselSection"
import ContactUsSection from "@components/common/ContactUsSection"
import PartnerSection from "@components/common/PartnerSection"
import FAQsSection from "@components/common/FAQsSection"

import brandsHeroSectionImg from '@images/brands-hero-img.png'
import craftingStoryImg from '@images/crafting-story-brands.png'
import reliabilityImg from '@images/reliability-brands.png'

import { useState } from 'react'
import { Helmet } from 'react-helmet'

const BrandsPage = () => {

    const [activeTab, setActiveTab] = useState(0)

    const tabs = [
        {
            title: "Building Brand Authority",
            content: "Content Writing Pulse helps brands establish thought leadership and build a strong online presence through high-quality, informative, and engaging content that positions them as experts in their industry.",
        },
        {
            title: "Driving Brand Visibility",
            content: "We create content that increases brand visibility and reach. Our strategies include SEO optimization, social media content creation, and targeted campaigns designed to attract the attention of your ideal audience and expand your brand's online footprint.",
        },
        {
            title: "Enhancing Brand Storytelling",
            content: "Content Writing Pulse goes beyond simple marketing copy. We help brands tell compelling stories that resonate with their target audience, build emotional connections, and foster lasting relationships. Our focus is on crafting narratives that authentically reflect your brand's values and differentiate you from the competition.",
        },
    ];

    const faqs = [
        {
            q: 'What does a branded content writer do?',
            a: "Branded content writers craft compelling narratives that align with a specific brand's voice and values. They create engaging content like website copy, blog posts, and social media posts to build brand awareness and achieve marketing goals.",
        },
        {
            q: 'How to make content for brands?',
            a: "Start by deeply understanding the brand, its target audience, and its unique selling proposition. Conduct thorough research, develop a content strategy, and craft high-quality, original content that resonates with the audience and achieves the brand's objectives.",
        },
        {
            q: 'How much does branded content cost?',
            a: "The cost of branded content varies significantly based on factors such as the project's scope, the writer's experience, the length and complexity of the content, and the desired turnaround time."
        },
        {
            q: 'How do I find content creators for my brand?',
            a: "Explore online platforms like Upwork and Fiverr, consider partnering with reputable content marketing agencies like Content Writing Pulse, and seek recommendations from other businesses or industry contacts."
        },
        {
            q: 'How much do brands pay for content creation?',
            a: 'It depends on the type of content, complexity, and expertise required. Pricing depends on the scope of the project and quality expectations, with options ranging from affordable to premium levels.'
        },
    ]

    return (
        <div className="brands-page">
            <Helmet>
                <title>Professional Content Writing Services for Brands</title>
                <meta name="description" content="Content writers for brands bring your unique personality to life, crafting content that meets technical standards and shines with editorial excellence" />
                <link rel="canonical" href="https://contentwritingpulse.com/brands" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="Professional Content Writing Services for brands" />
                <meta property="og:description" content="Content writers for brands bring your unique personality to life, crafting content that meets technical standards and shines with editorial excellence" />
                <meta property="og:url" content="https://contentwritingpulse.com/brands" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-22T06:49:19+00:00" />
            </Helmet>

            <Header />

            {/* Hero section */}
            <HeroSection
                heading={(
                    <>
                        Professional <span className="green-font">Content Writing</span> Services for <span className="green-font">Brands</span>
                    </>
                )}

                leftColumnData={{
                    heading: "Professional Content Creation: Boost Your Brand's Story and Impact",
                    content: [
                        "Experience the power of professional content creation for brands. In today's competitive market, compelling content is crucial for brand success. As a content provider for brands, we understand the importance of crafting impactful narratives that resonate with your target audience. Our skilled content writer for brands specializes in creating high-quality, engaging content that elevates your brand story and drives meaningful results.",
                        "We offer a comprehensive suite of services for content creation for brands, including website copy, blog posts, social media content, marketing collateral, and more. We work closely with you to understand your brand voice, target audience, and marketing objectives, ensuring that every piece of content aligns with your unique brand identity and drives measurable results.",
                    ],
                }}

                rightColumnData={{
                    image: brandsHeroSectionImg,
                    imgAlt: "Professional Content Creation: Boost Your Brand's Story and Impact",
                }}
            />

            {/* Content creation section */}
            <SimplifyContentCreationSection />

            {/* Crafting Your Story Section */}
            <section className="craft-story-section">
                <div className="container">
                    <h2 className="gray-font fw-bold text-center text-uppercase">
                        Our Expertise: <span className="green-font">Content Writing Services</span> for <span className="green-font">Brands</span>
                    </h2>

                    <p className="gray-font text-center mb-4">We specialize in delivering high-quality content writing services that help brands connect with their audience, enhance engagement, and achieve their marketing goals.</p>

                    <div className="row">
                        <div className="order-2 order-lg-1 col-lg-6">
                            <div className="d-flex h-100 align-items-center">
                                <div>
                                    <div className='mb-4'>
                                        <h3 className="fw-semibold green-font text-uppercase">Brand Storytelling Expertise</h3>
                                        <h5 className="gray-font fw-normal">We are more than just writers; we are brand storytellers. Our deep understanding of Content Writing Services for brands allows us to craft compelling narratives that effectively communicate your brand's unique value proposition. We work closely with you to understand your target audience, your brand voice, and your marketing objectives.</h5>
                                    </div>

                                    <div className='mb-4'>
                                        <h3 className="fw-semibold green-font text-uppercase">Creating Content That Connects</h3>
                                        <h5 className="gray-font fw-normal">This in-depth knowledge allows us to create content that resonates with your audience, builds brand loyalty, and drives conversions. Whether it's crafting persuasive website copy, engaging social media posts, or impactful marketing materials, we ensure that your brand story is effectively communicated and your message is heard.</h5>
                                    </div>

                                    <button className="btn custom-btn-primary-outline" data-bs-toggle='modal' data-bs-target='#popupForm'>DISCOVER MORE</button>
                                </div>
                            </div>
                        </div>

                        <div className="order-1 order-lg-2 col-lg-6">
                            <div className="d-flex h-100 align-items-center justify-content-center justify-content-lg-end">
                                <img src={craftingStoryImg} alt="Content Writing Services For Brands" className="img-fluid mb-4 mb-lg-0" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards & Recognition section */}
            <AwardsAndRecognitionSection />

            {/* Reliability section */}
            <section className="reliability-section">
                <div className="container">
                    <h3 className="fw-bold gray-font text-center text-uppercase">Why Choose <span className="green-font">Our Content Providers</span> for <span className="green-font">Your Brand</span></h3>

                    <div className="main-container">
                        <div className="row">
                            <div className="col-lg-7">
                                <div className="text-end">
                                    <img src={reliabilityImg} alt="Why Choose Our Content Providers For Your Brand" className="img-fluid" />
                                </div>
                            </div>

                            <div className="col-lg-5">
                                <div className="d-flex h-100 align-items-center">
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
                                            <div className='mt-3 mt-md-5'>
                                                <button className="btn custom-btn-primary-outline" data-bs-toggle='modal' data-bs-target='#popupForm'>DISCOVER MORE</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brands carousel Section */}
            <CommonCarouselSection
                heading="BRANDS"
                slides={[
                    {
                        title: 'EVENT BRANDS',
                        description: 'Partnered with concert promoters, festival organizers, and more, creating content for events.',
                    },
                    {
                        title: 'SERVICE BRANDS',
                        description: 'Collaborated with healthcare, education, finance, and tech service brands, helping them communicate their value.',
                    },
                    {
                        title: 'PRODUCT BRANDS',
                        description: 'Worked with consumer goods and tech startups, creating compelling content to showcase products and drive sales.',
                    },
                    {
                        title: 'EVENT BRANDS',
                        description: 'Partnered with concert promoters, festival organizers, and more, creating content for events.',
                    },
                    {
                        title: 'SERVICE BRANDS',
                        description: 'Collaborated with healthcare, education, finance, and tech service brands, helping them communicate their value.',
                    },
                    {
                        title: 'PRODUCT BRANDS',
                        description: 'Worked with consumer goods and tech startups, creating compelling content to showcase products and drive sales.',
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

export default BrandsPage
