import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import '@styles/industries.scss'
import medicalImg from '@images/medical.png'
import automotiveImg from '@images/automotive.png'
import travelImg from '@images/travel.png'
import legalImg from '@images/legal.png'
import educationImg from '@images/education.png'
import financeImg from '@images/finance.png'
import businessImg from '@images/business.png'
import ecommerceImg from '@images/ecommerce.png'
import techImg from '@images/tech.png'
import marketingImg from '@images/marketing.png'
import fashionImg from '@images/fashion.png'
import masteringContentWritingImg from '@images/mastering-content-writing.png'
import contentWritingImg1 from '@images/content-writing-1.png'
import contentWritingImg2 from '@images/content-writing-2.png'
import contentWritingImg3 from '@images/content-writing-3.png'
import AwardsAndRecognitionSection from "@components/common/AwardsSection"
import ContactUsSection from "@components/common/ContactUsSection"
import PartnerSection from "@components/common/PartnerSection"
import { Helmet } from "react-helmet"




const IndustriesPage = () => {

    const industries = [
        {
            title: 'MEDICAL',
            img: medicalImg
        },
        {
            title: 'AUTOMOTIVE',
            img: automotiveImg
        },
        {
            title: 'TRAVEL',
            img: travelImg
        },
        {
            title: 'LEGAL',
            img: legalImg
        },
        {
            title: 'EDUCATION',
            img: educationImg
        },
        {
            title: 'FINANCE',
            img: financeImg
        },
        {
            title: 'BUSINESS',
            img: businessImg
        },
        {
            title: 'REAL ESTATE',
            img: legalImg
        },
        {
            title: 'ECOMMERCE',
            img: ecommerceImg
        },
        {
            title: 'TECH',
            img: techImg
        },
        {
            title: 'MARKETING',
            img: marketingImg
        },
        {
            title: 'FASHION',
            img: fashionImg
        },
    ]

    const masteringContentWritingPoints = [
        {
            img: contentWritingImg1,
            title: 'Industry Specific Knowledge',
            description: 'We leverage deep industry knowledge to create accurate, informative, and industry-resonant content.'
        },
        {
            img: contentWritingImg2,
            title: 'Adaptable Content Strategies',
            description: "We tailor our strategies to each industry's unique characteristics, considering audience, competition, and communication styles.",
        },
        {
            img: contentWritingImg3,
            title: 'Demonstrated Success',
            description: "Our proven track record and diverse portfolio showcase our ability to effectively address clients' needs across various sectors."
        },
    ]

    return (
        <div className="industries-page">
            <Helmet>
                <title>Industry Specific Copywriting - Expert Content For Your Niche</title>
                <meta name="description" content="Whether you're looking for a native or a plastic injection molding expert, Content Writing Pulse delivers industry-specific content that hits the mark." />
                <link rel="canonical" href="https://contentwritingpulse.com/industries" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="Industry Specific Copywriting - Expert Content For Your Niche" />
                <meta property="og:description" content="Whether you're looking for a native or a plastic injection molding expert, Content Writing Pulse delivers industry-specific content that hits the mark." />
                <meta property="og:url" content="https://contentwritingpulse.com/industries" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-20T07:31:49+00:00" />
            </Helmet>

            <Header />

            {/* Industries section */}
            <section className="industries-section py-3 py-md-5">
                <div className="container">
                    <h1 className="gray-font fw-semibold text-uppercase text-center mb-5">Industries we <span className="green-font">serve</span></h1>
                    <div className="row g-3 g-md-5">
                        {industries.map((industry, index) => (
                            <div className="col-6 col-md-4 col-xl-3" key={index}>
                                <div className={`box box-${index + 1} text-center`}>
                                    <img src={industry.img} alt={industry.title} className="img-fluid" /*width={125} height={100} */ />
                                    <h2 className="green-font fw-semibold mt-3">{industry.title}</h2>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mastering content writing section */}
            <section className="mastering-content-writing-section my-3 my-md-5 position-relative">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 py-4 py-md-5 my-xl-5">
                            {masteringContentWritingPoints.map((point, index) => (
                                <div className={`d-flex gap-3 pe-2 ${index !== masteringContentWritingPoints.length - 1 ? 'mb-3' : ''}`} key={index}>
                                    <div>
                                        <img src={point.img} alt={point.title} />
                                    </div>
                                    <div>
                                        <h2 className="fw-semibold text-white text-uppercase">{point.title}</h2>
                                        <p className="m-0 text-white">{point.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="col-lg-6">
                            <div className="right-column text-white" style={{ backgroundImage: `url(${masteringContentWritingImg})` }}>
                                <div className="d-flex h-100 align-items-center">
                                    <div className="border border-white border-5">
                                        <h3 className="fw-semibold">
                                            UNEXPECTEDLY INTERESTING PROJECTS
                                        </h3>

                                        <p>We've recently tackled some truly unique projects, including:</p>

                                        <ul className="mt-3">
                                            <li className="fw-light">The Ethical Implications of AI-Generated Poetry</li>
                                            <li className="fw-light">The History of Pickleball in Iceland</li>
                                            <li className="fw-light">The Decline of the American Muffin</li>
                                            <li className="fw-light">The Impact of Moon Cycles on Sleep Patterns in Pugs</li>
                                            <li className="fw-light">A Comprehensive Guide to Collecting Vintage Typewriters</li>
                                            <li className="fw-light">The Psychology of Online Shoe Shopping</li>
                                            <li className="fw-light">The Unexpected Benefits of Learning to Juggle</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards & Recognition section */}
            <AwardsAndRecognitionSection />

            {/* Contact us section */}
            <ContactUsSection />

            {/* Partner Section */}
            <PartnerSection />

            <Footer />
        </div>
    )
}

export default IndustriesPage
