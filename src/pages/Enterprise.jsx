import '@styles/enterprise.scss'

import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import HeroSection from "@components/common/HeroSection"
import SimplifyContentCreationSection from "@components/common/SimplifyContentCreationSection"
import AwardsAndRecognitionSection from "@components/common/AwardsSection"
import CommonCarouselSection from "@components/common/CommonCarouselSection"
import ContactUsSection from "@components/common/ContactUsSection"
import PartnerSection from "@components/common/PartnerSection"
import FAQsSection from "@components/common/FAQsSection"

import enterpriseHeroSectionImg from '@images/enterprise-hero-img.png'
import contentCreationImg1 from '@images/content-creation-1.png'
import contentCreationImg2 from '@images/content-creation-2.png'
import contentCreationImg3 from '@images/content-creation-3.png'
import craftingStoryImg from '@images/crafting-story-enterprise.png'
import amazingContentImg from '@images/amazing-content.png'
import tickImg from '@images/tick.png'
import { Helmet } from 'react-helmet'


const EnterprisePage = () => {

    const amazingContentSectionPoints = [
        'Vetted professionals',
        'Affordable Prices',
        'Best Quality',
        'Industry Specific',
        'Providing Quality Content',
        'Affordable Prices',
    ]

    const faqs = [
        {
            q: 'Who is a B2B Content Writer?',
            a: 'A B2B content writer creates content specifically for businesses targeting other businesses.'
        },
        {
            q: 'What are enterprise content services?',
            a: "Enterprise content services manage the creation, storage, delivery, and preservation of an organization's digital content."
        },
        {
            q: 'What is enterprise content strategy?',
            a: 'Enterprise content strategy defines how an organization will create, manage, and govern its content to achieve business goals.'
        },
        {
            q: 'What is B2B and B2C content writing?',
            a: "B2B content writing targets businesses, while B2C content writing targets individual consumers."
        },
        {
            q: 'What are the 7 steps of content creation?',
            a: 'The 7 steps are planning, research, outlining, writing, editing, proofreading, and publishing.'
        },
    ]

    return (
        <div className="enterprise-page">
            <Helmet>
                <title>Enterprise Content Creation Services | Content Writing Pulse</title>
                <meta name="description" content="Our enterprise content writing services are the perfect solution for companies looking for professional content writers. Hire ContentWritingPulse today." />
                <link rel="canonical" href="https://contentwritingpulse.com/enterprises" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="Enterprise Content Creation Services | Content Writing Pulse" />
                <meta property="og:description" content="Our enterprise content writing services are the perfect solution for companies looking for professional content writers. Hire ContentWritingPulse today." />
                <meta property="og:url" content="https://contentwritingpulse.com/enterprises" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-20T07:00:00+00:00" />
            </Helmet>

            <Header />

            {/* Hero section */}
            <HeroSection
                heading={(
                    <>
                        <span className="green-font">Premium</span> Enterprise <span className="green-font">Content Writing</span> Services
                    </>
                )}

                leftColumnData={{
                    heading: 'Fully-Managed Enterprise Content Writing Service',
                    content: [
                        "Content Writing Pulse provides Enterprise Content Writing Services that empower businesses of all sizes to achieve their content marketing goals. We understand the unique challenges of creating high-quality, consistent content at scale. Our expertise extends across Enterprise B2B and B2C Content Writing Services, ensuring your message resonates with your target audience, whether it's other businesses or consumers.",
                        "Experience the power of a Fully-Managed Enterprise Content Writing Service from Content Writing Pulse. We handle every aspect of your content creation needs, from strategy and planning to execution and analysis. Our team of expert content writers for enterprise works closely with you to understand your specific requirements and deliver high-quality content that aligns with your brand voice and drives measurable results. We offer Enterprise Content Solutions tailored to your unique business needs, providing you with the resources and expertise to achieve your content marketing objectives.",
                    ],
                }}

                rightColumnData={{
                    image: enterpriseHeroSectionImg,
                    imgAlt: 'Premium Enterprise Content Writing Services'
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
            <div className="craft-story-section">
                <div className="row g-0">
                    <div className="col-lg-6">
                        <div className="left-column" style={{ backgroundImage: `url(${craftingStoryImg})` }}></div>
                    </div>

                    <div className="col-lg-6">
                        <div className="right-column">
                            <h2 className="gray-font fw-bold text-uppercase">
                                Professional <span className="green-font">Enterprise</span> Content Creation Services
                            </h2>

                            <p className="gray-font mb-4">Expertise in Delivering High-Quality Enterprise Content Creation Services</p>

                            <div className="content-container">
                                <div className='mb-4'>
                                    <h3 className="fw-semibold green-font text-uppercase">Crafting Content That Speaks Your Brand's Language</h3>
                                    <h5 className="gray-font fw-normal">We are highly skilled at developing premium content according to the diverse perspectives of enterprise clients. We understand how critical it is that messaging and brand voice be consistent across all channels and have definitive results.</h5>
                                </div>

                                <div className='mb-4'>
                                    <h3 className="fw-semibold green-font text-uppercase">Streamlining Content Creation for Your Business Success</h3>
                                    <h5 className="gray-font fw-normal">We simplify the working of your content by providing seamless and efficacious workflows in processes. Our skilled teams work closely together with all internal teams to get it right, understand the needs, and create tailor-made content for your business strategy, freeing up internal human resources for other priority tasks.</h5>
                                </div>

                                <button className="btn custom-btn-primary-outline" data-bs-toggle='modal' data-bs-target='#popupForm'>DISCOVER MORE</button>
                            </div>
                            {/* <div className="d-flex h-100 align-items-center">
                                <div>
                                    <h2 className="fw-bold">RELIABILITY YOU CAN COUNT ON</h2>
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
                                            <div className='mt-5'>
                                                <button className="btn custom-btn-primary-outline">DISCOVER MORE</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Awards & Recognition section */}
            <AwardsAndRecognitionSection />

            {/* Amazing content section */}
            <section className="amazing-content-section">
                <div className="container">
                    <div className="row">
                        <h3 className="gray-font fw-semibold mb-4">
                            Industry-Specific Content for <span className="green-font">Exceptional Results</span>
                        </h3>
                        <div className="order-2 order-xl-1 col-xl-6">

                            <p className="gray-font">Content Writing Pulse specializes in delivering results driving Industry Specific Content Writing Services. We connect you with a network of specialized US-based writers experienced in your niche so that they inform and connect with your audience. Another facet of our Account Management, which works as an extension of your marketing team, becomes a single solution point for managing clear workflows and effective communication. Another service is topic generation, keyword research, and pitching all relevant topics to make fresh relevant content.</p>

                            <div className="row g-3">
                                {amazingContentSectionPoints.map((point, index) => (
                                    <div className="col-md-6" key={index}>
                                        <div className="box">
                                            <img src={tickImg} alt="tick" />
                                            <div>{point}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="d-flex gap-5 mt-5 custom-btn-group">
                                <button className="btn btn-lg custom-btn-primary" data-bs-toggle='modal' data-bs-target='#popupForm'>Book Now</button>
                                {/* <button className="btn btn-lg custom-btn-primary-outline" data-bs-toggle='modal' data-bs-target='#popupForm'>Know More</button> */}
                            </div>
                        </div>

                        <div className="order-1 order-xl-2 col-xl-6">
                            <div className="d-flex h-100 align-items-center justify-content-center">
                                <img src={amazingContentImg} alt="Industry-Specific Content For Exceptional Results" className='img-fluid' />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Enterprise carousel Section */}
            <CommonCarouselSection
                heading="ENTERPRISES"
                slides={[
                    {
                        title: 'Event Enterprises',
                        description: 'Businesses that specialize in planning, organizing, and executing events, such as conferences, weddings, festivals, and concerts.',
                    },
                    {
                        title: 'Service Enterprises',
                        description: 'Businesses that provide intangible services to customers, such as consulting, healthcare, education, and financial services.',
                    },
                    {
                        title: 'Product Enterprises',
                        description: 'Businesses that manufacture, produce, or distribute tangible goods, such as automobiles, electronics, clothing, and food.',
                    },
                    {
                        title: 'Event Enterprises',
                        description: 'Businesses that specialize in planning, organizing, and executing events, such as conferences, weddings, festivals, and concerts.',
                    },
                    {
                        title: 'Service Enterprises',
                        description: 'Businesses that provide intangible services to customers, such as consulting, healthcare, education, and financial services.',
                    },
                    {
                        title: 'Product Enterprises',
                        description: 'Businesses that manufacture, produce, or distribute tangible goods, such as automobiles, electronics, clothing, and food.',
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

export default EnterprisePage
