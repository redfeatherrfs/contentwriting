import '@styles/publishers.scss'

import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import HeroSection from "@components/common/HeroSection"
import SimplifyContentCreationSection from "@components/common/SimplifyContentCreationSection"
import AwardsAndRecognitionSection from "@components/common/AwardsSection"
import CommonCarouselSection from "@components/common/CommonCarouselSection"
import ContactUsSection from "@components/common/ContactUsSection"
import PartnerSection from "@components/common/PartnerSection"
import FAQsSection from "@components/common/FAQsSection"

import publishersHeroSectionImg from '@images/publishers-hero-img.png'
import craftingStoryImg from '@images/crafting-story-publishers.png'
import contentCreationImg1 from '@images/content-creation-1.png'
import contentCreationImg2 from '@images/content-creation-2.png'
import contentCreationImg3 from '@images/content-creation-3.png'
import reliabilityImg from '@images/reliability-publishers.png'

import { useState } from 'react'
import { Helmet } from 'react-helmet'



const PublishersPage = () => {

    const [activeTab, setActiveTab] = useState(0)

    const tabs = [
        {
            title: "Digital First Mindset",
            content: "Our writers are very aware of digital content and how to write engaging and shareable copy that works well on social media, search engines, or other digital platforms. They know how to make a text that is easy to adapt depending on the kinds of screens and reading behaviors.",
        },
        {
            title: "Adaptability and Versatility",
            content: "Digitizing means being flexible. Our writers can write an article, a blog post, an update for social media, a script for a web video, or even interactive content. A fast learner who can right away incorporate trends and technologies in their line of work entry.",
        },
        {
            title: "Data-Driven Mindset",
            content: "Our writers know that data is everything in the world of digital. They can recite many metrics like engagement, click-through rates, and time on pages. And most importantly, they use data in their writing decisions while making constant and real-time improvements to create content that speaks to their intended audience.",
        },
    ];

    const faqs = [
        {
            q: 'What does a digital content writer do?',
            a: 'Digital content writers create engaging and informative content for online platforms. This includes blog posts, articles, website copy, social media posts, email campaigns, and more. They research topics, write compelling narratives, and optimize content for search engines.'
        },
        {
            q: 'What is the difference between copywriting and content writing?',
            a: 'Copywriting focuses on persuasive language to drive sales or conversions, often for marketing and advertising materials. Content writing aims to inform, educate, and engage the audience, building brand awareness and authority.'
        },
        {
            q: 'Which pays more, content writing or copywriting?',
            a: 'Generally, copywriting, especially in specialized areas like advertising and marketing, tends to have higher earning potential due to its focus on direct results and conversions. However, experienced and highly skilled content writers can also command competitive salaries.'
        },
        {
            q: 'What type of copywriting is most in demand?',
            a: "SEO copywriting is highly in demand as businesses strive for better search engine rankings."
        },
        {
            q: 'What is SEO copywriting?',
            a: 'SEO copywriting focuses on creating content that ranks well in search engine results pages (SERPs). It involves researching relevant keywords, optimizing content for search engines, and building high-quality backlinks to improve search engine rankings.'
        },
    ]

    return (
        <div className="publishers-page">
            <Helmet>
                <title>ContentWritingPulse: Bulk Content Writing Service for Publishers</title>
                <meta name="description" content="Whether you have 1 website or 100, ContentWritingPulse provides professional content writing services for publishers who need high-performing content." />
                <link rel="canonical" href="https://contentwritingpulse.com/publishers" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="ContentWritingPulse: Bulk Content Writing Service for Publishers" />
                <meta property="og:description" content="Whether you have 1 website or 100, ContentWritingPulse provides professional content writing services for publishers who need high-performing content." />
                <meta property="og:url" content="https://contentwritingpulse.com/publishers" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-20T07:35:23+00:00" />
            </Helmet>

            <Header />

            {/* Hero section */}
            <HeroSection
                heading={(
                    <>
                        <span className="green-font">Content Writing</span> Services for <span className="green-font">Digital Publishers</span>
                    </>
                )}

                leftColumnData={{
                    heading: 'Content Provider For Publishers',
                    content: [
                        "Content Writing Pulse knows that there are special content needs of the digital publisher. We provide quality Professional Content Writing Services for publishers that weave themselves into the frantic speed of online spaces. Our expertise extends beyond traditional content creation to include bulk content writing services for publishers to meet the high-volume demands of online publishing platforms.",
                        "Content Writing Pulse is a one-stop-shop service amalgamation of solutions meant to fulfill the preferences of all digital publishers. We create high-quality, showing content that hooks up users into their spaces. Our professional writers would handle almost all types of content, such as articles, blogs, social media updates, etc, to keep your online platforms complemented with fresh and informative content fluidly.",
                    ]
                }}

                rightColumnData={{
                    image: publishersHeroSectionImg,
                    imgAlt: 'Content Provider For Publishers'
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
            <div className="craft-story-section py-5">
                <div className="container">
                    <div className="row">
                        <div className="order-2 order-lg-1 col-lg-7">
                            <div className="d-flex h-100 align-items-center">
                                <div>
                                    <h2 className="fw-bold gray-font text-uppercase">
                                        Custom Content Solutions For <span className="green-font">Publishers</span>
                                    </h2>

                                    {/* <p className="gray-font">Nibh enim habitant dictum interdum egestas nostra ornare aliquam ultrices curae
                                        imperdiet. A pretium etiam
                                    </p> */}

                                    <div className="content-container">
                                        <div className='mb-4'>
                                            <h3 className="fw-semibold green-font text-uppercase">Content Writing Pulse helps publishers thrive in the competitive media landscape.</h3>
                                            <h5 className="gray-font fw-normal">We deliver high-quality, engaging content that resonates with their audience, from articles and reports to multimedia experiences.</h5>
                                        </div>

                                        <div className='mb-4'>
                                            <h3 className="fw-semibold green-font text-uppercase">Partner with Content Writing Pulse to elevate your publishing.</h3>
                                            <h5 className="gray-font fw-normal">We understand your unique needs and deliver content that aligns with your brand and editorial guidelines, driving reader engagement and expanding your reach.</h5>
                                        </div>

                                        <button className="btn custom-btn-primary-outline" data-bs-toggle='modal' data-bs-target='#popupForm'>DISCOVER MORE</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="order-1 order-lg-2 col-lg-5">
                            <div className="d-flex h-100 align-items-center justify-content-center">
                                <div className='mb-4 mb-lg-0'>
                                    <img src={craftingStoryImg} alt="Custom Content Solutions For Publishers" className="img-fluid" />
                                </div>
                            </div>
                            {/* <div className="text-end">
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Awards & Recognition section */}
            <AwardsAndRecognitionSection />

            {/* Reliability section */}
            <section className="reliability-section">
                <div className="container">
                    <h3 className="fw-bold gray-font text-center text-uppercase">Key Traits of <span className="green-font">Effective Digital Content Writers</span></h3>

                    <div className="main-container">
                        <div className="row">
                            <div className="order-2 order-lg-1 col-lg-6">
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
                                            <div className='mt-5'>
                                                <button className="btn custom-btn-primary-outline" data-bs-toggle='modal' data-bs-target='#popupForm'>DISCOVER MORE</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="order-1 order-lg-2 col-lg-6">
                                <div className="d-flex h-100 align-items-center justify-content-center">
                                    <div>
                                        <img src={reliabilityImg} alt="Key Traits Of Effective Digital Content Writers" className="img-fluid" />
                                    </div>
                                </div>
                                {/* <div className="text-end">
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Publishers carousel Section */}
            <CommonCarouselSection
                heading="PUBLISHERS"
                slides={[
                    {
                        title: 'Financial News Outlets',
                        description: 'Financial News Outlets provide up-to-the-minute news and analysis on financial markets, targeting investors and professionals.',
                    },
                    {
                        title: 'Lifestyle Magazines',
                        description: 'Lifestyle Magazines cover a range of topics related to everyday life and interests, targeting a general audience with a focus on leisure and lifestyle trends.',
                    },
                    {
                        title: 'Trade Publications',
                        description: 'Trade Publications cater to specific industries, providing news and insights relevant to professionals within that field.',
                    },
                    {
                        title: 'Financial News Outlets',
                        description: 'Financial News Outlets provide up-to-the-minute news and analysis on financial markets, targeting investors and professionals.',
                    },
                    {
                        title: 'Lifestyle Magazines',
                        description: 'Lifestyle Magazines cover a range of topics related to everyday life and interests, targeting a general audience with a focus on leisure and lifestyle trends.',
                    },
                    {
                        title: 'Trade Publications',
                        description: 'Trade Publications cater to specific industries, providing news and insights relevant to professionals within that field.',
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

export default PublishersPage
