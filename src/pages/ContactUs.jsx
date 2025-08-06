import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import AwardsAndRecognitionSection from "@components/common/AwardsSection"
import ContactUsSection from "@components/common/ContactUsSection"
import PartnerSection from "@components/common/PartnerSection"

import '@styles/contactUs.scss'

import contactUsImg from '@images/Contact-Us-page 1.png'
import { Helmet } from "react-helmet"


const ContactUsPage = () => {


    return (
        <div className="contact-us-page">
            <Helmet>
                <title>Contact Us - Content Writing Pulse</title>
                <meta name="description" content="We're here to assist! Have questions about our services? Contact us anytime." />
                <link rel="canonical" href="https://contentwritingpulse.com/contact-us" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="Contact Us - Content Writing Pulse" />
                <meta property="og:description" content="We're here to assist! Have questions about our services? Contact us anytime." />
                <meta property="og:url" content="https://contentwritingpulse.com/contact-us" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-20T07:33:16+00:00" />
            </Helmet>

            <Header />

            {/* Hero section */}
            <section className="hero-section mt-5">
                <div className="container">
                    <div className="row">
                        <div className="order-2 order-lg-1 col-lg-5">
                            <div className="d-flex h-100 align-items-center justify-content-center justify-content-lg-end">
                                <div className="">
                                    <img src={contactUsImg} alt="Contact us" className="img-fluid" />
                                </div>
                            </div>
                        </div>

                        <div className="order-1 order-lg-2 col-lg-7">
                            <div className="d-flex h-100 align-items-center">
                                <div>
                                    <h1 className="gray-font fw-semibold text-uppercase">
                                        Have <span className="green-font">Questions</span>?
                                    </h1>

                                    <p className="gray-font fw-light m-0">
                                        Would you like to learn more about how Content Writing Pulse can help you improve your content marketing strategy? Feel free to contact us at
                                        <br />
                                        Email: <a href="mailto:info@contentwritingpulse.com" className="gray-font">info@contentwritingpulse.com</a>
                                        <br />
                                        Phone: <a href="tel:+1-732-797-9165" className="gray-font">+1-732-797-9165</a>
                                        <br />
                                        <br />
                                        Mailing Address
                                        <br />
                                        41 Winthrop Rd,
                                        <br />
                                        Edison, NJ 08817
                                        <br />
                                        We'll be glad to answer all your questions and help you succeed in your content writing & marketing efforts.
                                    </p>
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

export default ContactUsPage
