import '@styles/home.scss'

import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import AwardsAndRecognitionSection from "@components/common/AwardsSection"
import PartnerSection from "@components/common/PartnerSection"
import FAQsSection from "@components/common/FAQsSection"
import TestimonialsSection from "@components/common/TestimonialsSection"

import heroBgImg from '@images/Hero-Banner-Image.png'
import whoWeAreImg from '@images/right-img.png'
import categoryImg1 from '@images/category-1.png'
import categoryImg2 from '@images/category-2.png'
import categoryImg3 from '@images/category-3.png'
import categoryImg4 from '@images/category-4.png'
import categoryImg5 from '@images/category-5.png'
import categoryImg6 from '@images/category-6.png'
import whyChooseUsBgImg from '@images/why-choose-us-bg.png'
import whyChooseUsImg from '@images/why-choose-us-img.png'
import whyChooseUsImg1 from '@images/why-choose-us-img-1.png'
import whyChooseUsImg2 from '@images/why-choose-us-img-2.png'
import whyChooseUsImg3 from '@images/why-choose-us-img-3.png'
import NeedMoreHelpBgImg from '@images/need-more-help.png'
import consultationImg from '@images/consultation.png'
import ticketImg from '@images/ticket.png'
import insightImg from '@images/insight.png'
import chooseYourPackageImg from '@images/choose-ur-package.png'

import { Helmet } from 'react-helmet'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Swal from 'sweetalert2'
import { createLeadOnCRM } from '@utils/crm'



const HomePage = () => {

    const categories = [
        {
            title: 'Website Content',
            description: 'We create engaging and informative website content that captivates your audience.',
            image: categoryImg1,
        },
        {
            title: 'SEO Content',
            description: 'Our SEO-optimized content is designed to rank higher in search engine results.',
            image: categoryImg2,
        },
        {
            title: 'SEO Articles',
            description: 'We create High-quality, SEO-optimized articles to rank higher on Google.',
            image: categoryImg3,
        },
        {
            title: 'Product Descriptions',
            description: 'Compelling product descriptions can significantly boost sales.',
            image: categoryImg4,
        },
        {
            title: 'Social Media Content',
            description: 'Engaging social media content to capture your audience and drive engagement.',
            image: categoryImg5,
        },
        {
            title: 'Podcasts Content',
            description: 'Informative and entertaining podcast scripts to captivate your audience.',
            image: categoryImg6,
        },
    ]

    // const packages = [
    //     {
    //         title: 'STARTER',
    //         subtitle: 'Lorem ipsum dolor sit amet, conse ctetur adipiscing elit.',
    //         price: '$99',
    //         features: [
    //             '5 Articles',
    //             '300 Words/Article',
    //             '3 Days Delivery',
    //             'SEO Optimize',
    //             '1 Keyword Featured',
    //             'Free 1 Article',
    //         ],
    //     },
    //     {
    //         title: 'PREMIUM',
    //         subtitle: 'Lorem ipsum dolor sit amet, conse ctetur adipiscing elit.',
    //         price: '$199',
    //         features: [
    //             '5 Articles',
    //             '300 Words/Article',
    //             '3 Days Delivery',
    //             'SEO Optimize',
    //             '1 Keyword Featured',
    //             'Free 1 Article',
    //         ],
    //     },
    //     {
    //         title: 'ENTERPRISE',
    //         subtitle: 'Lorem ipsum dolor sit amet, conse ctetur adipiscing elit.',
    //         price: '$299',
    //         features: [
    //             '5 Articles',
    //             '300 Words/Article',
    //             '3 Days Delivery',
    //             'SEO Optimize',
    //             '1 Keyword Featured',
    //             'Free 1 Article',
    //         ],
    //     },
    // ]

    // const testimonials1 = [
    //     "Content Writing Pulse has been a game-changer for our business. Their writers consistently deliver high-quality, engaging content that resonates with our audience. We've seen a significant increase in website traffic and conversions since partnering with them.",
    //     "I was impressed by the speed and efficiency of Content Writing Pulse. They were able to quickly turn around a large volume of content without compromising quality. I highly recommend their services to anyone in need of professional content writing.",
    //     "The team at Content Writing Pulse is incredibly talented and easy to work with. They took the time to understand our brand and create content that truly reflects our voice. We're thrilled with the results!",
    //     "Content Writing Pulse has saved us countless hours of time and effort. Their AI writing tools and templates have made content creation a breeze. We're so grateful for their support.",
    //     "I've used many content writing services, but Content Writing Pulse is by far the best. Their writers are skilled, their prices are affordable, and their customer service is top-notch. I'll definitely be using them again for future projects.",
    // ]

    const needMoreHelp = [
        {
            imgData: {
                img: consultationImg,
                width: 51,
                height: 51,
            },
            title: 'FREE CONSULTATION',
            description: 'Need expert advice on your content strategy? Schedule a free consultation with our team to discuss your project goals and explore how we can help.',
            buttonText: 'GET FREE CONSULTATION',

        },
        {
            imgData: {
                img: ticketImg,
                width: 38,
                height: 51,
            },
            title: 'TICKET SUPPORT',
            description: "Have a question or need assistance? Our dedicated support team is available to answer your queries promptly. Submit a ticket and we'll get back to you within 24 hours.",
            buttonText: 'SEND TICKET',
        },
        {
            imgData: {
                img: insightImg,
                width: 66,
                height: 51,
            },
            title: 'INSIGHT',
            description: 'Stay updated on the latest industry trends and best practices with our insightful blog posts and articles. Learn how to create compelling content that engages your audience and drives results.',
            buttonText: 'READ ARTICLE',
            buttonLink: '/blogs'
        },
    ]

    const faqs = [
        {
            q: 'Which is the best company for content writing?',
            a: 'The best content writing company depends on your specific needs and budget. Consider factors like experience, quality, pricing, and customer service when making your decision.'
        },
        {
            q: 'How much does it cost to hire a Content Writer?',
            a: 'The cost of hiring a content writer varies based on factors such as experience, project complexity, content type, and whether you hire a freelancer or agency. Generally, rates range from $25 to $100+ per hour or per word.'
        },
        {
            q: 'What services does a Content Writer provide?',
            a: 'Content writers offer a range of services, including blog posts, articles, website copy, product descriptions, social media content, email marketing, SEO content, technical writing, and copywriting.'
        },
        {
            q: 'How much does content writing cost?',
            a: "The cost of content writing depends on various factors, including the writer's experience, project complexity, and content type."
        },
        {
            q: 'How do I hire a content writer?',
            a: 'You can hire a content writer through content writing agencies, word-of-mouth recommendations, or social media. Clearly communicate your project requirements, deadlines, and budget when hiring.'
        },
    ]

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        industry: '',
        service: '',
        message: "",
    });

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const validateFormFields = (formFieldName = null) => {
        let isValid = true
        const regexes = {
            name: /^[A-Za-z][A-Za-z\s]{0,49}$/,
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            phone: /^\+?\d{10,15}$/,
            message: /^(?!\s+$)[^\s].{0,1999}$/,
            industry: /^[A-Za-z][A-Za-z\s]{0,49}$/,
            service: /^[A-Za-z][A-Za-z\s]{0,49}$/,
        }

        if (formFieldName) {
            isValid = regexes[formFieldName].test(formData[formFieldName])
            if (!isValid)
                document.querySelector(formFieldName !== 'message' ? `.hero-section input[name=${formFieldName}]` : `.hero-section textarea[name=${formFieldName}]`).classList.add('is-invalid')
            else
                document.querySelector(formFieldName !== 'message' ? `.hero-section input[name=${formFieldName}]` : `.hero-section textarea[name=${formFieldName}]`).classList.remove('is-invalid')
        } else {
            for (const key in regexes) {
                if (Object.prototype.hasOwnProperty.call(regexes, key)) {
                    const regex = regexes[key];
                    const fieldIsValid = regex.test(formData[key]);

                    // Update validity of the form
                    if (!fieldIsValid) isValid = false;

                    // Add or remove the "is-invalid" class
                    const selector = key !== 'message'
                        ? `.hero-section input[name=${key}]`
                        : `.hero-section textarea[name=${key}]`

                    const fieldElement = document.querySelector(selector)

                    if (fieldElement) {
                        if (!fieldIsValid)
                            fieldElement.classList.add('is-invalid')
                        else
                            fieldElement.classList.remove('is-invalid')
                    }
                }
            }

            // Return the overall validity
            return isValid;
        }
    }

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Email & phone validation
        if (!validateFormFields())
            return

        setLoading(true);

        await fetch(/*'http://localhost:9090/index2.php'*/"https://contentwritingpulse.com/php_mailer/index2.php", {
            method: "POST",
            body: JSON.stringify(formData),
        })
            .then((r) => r.json())
            .then(({ success, message }) => {
                const { industry, service, ...data } = formData
                createLeadOnCRM(data)

                setLoading(false);
                if (success) {
                    navigate("/thank-you");
                } else {
                    Swal.fire("Error", message, "error");
                }
            })
            .catch(() => setLoading(false))
    };


    return (
        <div className="home-page">
            <Helmet>
                <title>ContentWritingPulse: Affordable Content Writing Services in USA</title>
                <meta name="description" content="Hire content writers across industries! We manage thousands of freelancers creating blogs, articles, eCommerce content, white papers, and more." />
                <link rel="canonical" href="https://contentwritingpulse.com" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="ContentWritingPulse: Affordable Content Writing Services in USA" />
                <meta property="og:description" content="Hire content writers across industries! We manage thousands of freelancers creating blogs, articles, eCommerce content, white papers, and more." />
                <meta property="og:url" content="https://contentwritingpulse.com/" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-22T12:09:56+00:00" />
            </Helmet>

            <Header />

            {/* Hero Section */}
            <section className="hero-section py-5" style={{ backgroundImage: `url(${heroBgImg})` }}>
                <div className="container">
                    <div className="hero-section-content">
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="d-flex align-items-center h-100">
                                    <div className="mb-4 mb-lg-0">
                                        <h1>
                                            <div className="content fw-light">Affordable Content</div>
                                            <div className="content fw-semibold">Writing Services</div>
                                            <div className="font-photograph green-font">in USA</div>
                                        </h1>

                                        <p>Need high-quality content without breaking the bank? Our affordable content writing services in the USA deliver exceptional results.</p>

                                        <div className="text-center text-lg-start">
                                            <button className="btn custom-btn-primary px-4" data-bs-toggle='modal' data-bs-target='#popupForm'>GET A QUOTE</button>
                                        </div>
                                    </div>
                                </div>
                            </div>


                            <div className="col-lg-6">
                                <div className="right-column">
                                    <p className='fw-semibold'>Need Engaging Content? Get In Touch!</p>

                                    <form action="#" method="post" onSubmit={handleSubmit}>
                                        <div className="row">
                                            <div className="col-12">
                                                <div className="mb-4">
                                                    <input type="text" name="name" className="form-control focus-ring focus-ring-success" placeholder="Full Name*" onChange={handleChange} maxLength="51" onKeyUp={() => validateFormFields('name')} required />
                                                    <div className="invalid-feedback">
                                                        Not allowed more than 50 characters and it must be alphabetic
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="col-6">
                                                <div className="mb-4">
                                                    <input type="email" name="email" className="form-control focus-ring focus-ring-success" placeholder="Email*" onChange={handleChange} onKeyUp={() => validateFormFields('email')} required />
                                                    <div className="invalid-feedback">
                                                        Invalid Email address
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="mb-4">
                                                    <input type="tel" name="phone" className="form-control focus-ring focus-ring-success" placeholder="Phone*" onChange={handleChange} onKeyUp={() => validateFormFields('phone')} required />
                                                    <div className="invalid-feedback">
                                                        Phone number must be between 10 to 15 digits and can include "+" symbol.
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="col-12">
                                                <div className="mb-4">
                                                    <input type="text" name="industry" className="form-control focus-ring focus-ring-success" placeholder="Industry*" onChange={handleChange} required onKeyUp={() => validateFormFields('industry')} />
                                                    <div className="invalid-feedback">
                                                        Not allowed more than 50 characters and it must be alphabetic
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="col-12">
                                                <div className="mb-4">
                                                    <input type="text" name="service" className="form-control focus-ring focus-ring-success" placeholder="Service*" onChange={handleChange} required onKeyUp={() => validateFormFields('service')} />
                                                    <div className="invalid-feedback">
                                                        Not allowed more than 50 characters and it must be alphabetic
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="col-12">
                                                <div className="mb-4">
                                                    <textarea name="message" className="form-control focus-ring focus-ring-success" placeholder="Message*" onChange={handleChange} rows="2" required onKeyUp={() => validateFormFields('message')}></textarea>
                                                    <div className="invalid-feedback">
                                                        Whitespaces are not allowed in beginning & message should not be more than 2000 characters.
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="col-12">
                                                <div className="text-center">
                                                    <button type="submit" className="btn px-5 py-2" disabled={loading}>
                                                        {loading ? (
                                                            <>
                                                                <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                                                                <span role="status">SUBMITTING...</span>
                                                            </>
                                                        ) : 'SUBMIT'}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Count Section */}
            <section className="count-section">
                <div className="container">
                    <div className="main-container mx-auto">
                        <div className="row">
                            <div className="col-3 px-0">
                                <div className="box">
                                    <p className='count'>14K+</p>
                                    <p className='description'>Articles Published</p>
                                </div>
                            </div>
                            <div className="col-3 px-0">
                                <div className="box">
                                    <p className='count'>5K+</p>
                                    <p className='description'>Happy Clients</p>
                                </div>
                            </div>
                            <div className="col-3 px-0">
                                <div className="box">
                                    <p className='count'>4.8</p>
                                    <p className='description'>Customer Rating</p>
                                </div>
                            </div>
                            <div className="col-3 px-0">
                                <div className="box">
                                    <p className='count'>10+</p>
                                    <p className='description'>Years Of Experience</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who we are section */}
            <section className="who-we-are-section py-4 py-sm-5">
                <div className="container">
                    <div className="main-container">
                        <div className="row">
                            <div className="col-md-6">
                                <div className="d-flex h-100 align-items-center">
                                    <img src={whoWeAreImg} alt="Hire The Perfect Content Writer" className="img-fluid" />
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="d-flex align-items-center h-100">
                                    <div>
                                        <p className="green-font fw-normal subheading">WHO WE ARE</p>

                                        <h2 className="gray-font fw-semibold">Hire The Perfect Content Writer</h2>

                                        <p className="mb-xl-5 mb-lg-4">Content Writing Pulse connects you with professional content writers who can craft compelling content tailored to your specific needs. From blog posts and articles to product descriptions and website copy, we have the perfect writer for your project.</p>

                                        <button className="btn custom-btn-primary" data-bs-toggle='modal' data-bs-target='#popupForm'>DISCOVER MORE</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories section */}
            <section className="categories-section pb-4 pb-sm-5">
                <div className="container">
                    <div className="main-container">
                        <div className="text-center">
                            <p className="green-font fw-normal subheading">CATEGORIES</p>

                            <h2 className="gray-font mb-4">CONTENT WRITING SERVICES</h2>
                        </div>
                        <div className="row g-4">
                            {categories.map((category, index) => (
                                <div className="col-sm-6 col-lg-4" key={index}>
                                    <div className={`box box-${index + 1}`}>
                                        <div className="d-flex">
                                            <img src={category.image} alt={category.title} width={40} height={32} />

                                            <div className="ms-3 gray-font">
                                                <h3 className="">{category.title}</h3>
                                                <p className="m-0">{category.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            {/* Why choose us section */}
            <section className="why-choose-us-section py-4" style={{ backgroundImage: `url(${whyChooseUsBgImg})` }}>
                <div className="container">
                    <div className="row">
                        <div className="col-md-8">
                            <p className="green-font fw-normal subheading">WHY CHOOSE US</p>

                            <h2 className="gray-font fw-semibold">Simplify Your Content Creation Process</h2>

                            <p className="gray-font m-0 description">Simplify your content creation process with our content strategy and creation services. Our platform offers a suite of tools to streamline your workflow, enhance your content, and facilitate seamless collaboration with your team and clients.</p>

                            <hr />

                            <div className="points-container">
                                <div className="d-flex">
                                    <img src={whyChooseUsImg1} alt="Streamline Your Workflow" width={34} height={34} />
                                    <div className="ms-3">
                                        <h3 className="gray-font fw-semibold">Streamline Your Workflow</h3>
                                        <p className="gray-font">Streamline your content creation process with our pre-designed templates, AI writing assistance, and efficient content calendar.</p>
                                    </div>
                                </div>
                                <div className="d-flex">
                                    <img src={whyChooseUsImg2} alt="Enhance Your Content" width={34} height={34} />
                                    <div className="ms-3">
                                        <h3 className="gray-font fw-semibold">Enhance Your Content</h3>
                                        <p className="gray-font">Elevate your content with expert editing and proofreading, SEO optimization, and engaging visuals.</p>
                                    </div>
                                </div>
                                <div className="d-flex">
                                    <img src={whyChooseUsImg3} alt="Collaborate Seamlessly" width={34} height={34} />
                                    <div className="ms-3">
                                        <h3 className="gray-font fw-semibold">Collaborate Seamlessly</h3>
                                        <p className="gray-font">Collaborate seamlessly with your team and clients using our real-time collaboration tools, version control system, and easy client sharing options.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="d-flex image align-items-center justify-content-center mt-3 mt-md-0">
                                <img src={whyChooseUsImg} alt="Simplify Your Content Creation Process" className="img-fluid" />
                            </div>
                        </div>
                    </div>


                </div>
            </section>

            {/* Packages section */}
            <section className="packages-section my-4 my-sm-5">
                <div className="row g-0">
                    <div className="col-md-6">
                        <div className="left-column">
                            <img src={chooseYourPackageImg} alt="Ready To Publish Content" className="w-100 h-100 object-fit-cover" />
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="right-column">
                            <div className="content-container">
                                <div>
                                    {/* <h5 className="green-font fw-normal">Choose your package</h5> */}

                                    <h2 className="gray-font fw-semibold">Ready To Publish Content</h2>

                                    <p className="gray-font">You need more than just generic, uninteresting content to rank when Google has cut half of your traffic. Our skilled staff will oversee teams of professional writers to provide authoritative, on-brand content that makes you stand out.</p>

                                    <button className="btn custom-btn-primary" data-bs-toggle='modal' data-bs-target='#popupForm'>GET A QUOTE</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <section className="packages-section py-4 py-sm-5">
                <div className="container">
                    <div className="text-center headings">
                        <h5 className="green-font fw-normal">CHOOSE YOUR PACKAGE</h5>

                        <h2 className="gray-font mb-3 fw-semibold mt-4">FLEXIBLE PRICING TO MATCH YOUR CONTENT WRITING NEEDS</h2>
                    </div>

                    <div className="pricing-container">
                        <div className="row justify-content-center">
                            {packages.map((pckg, index) => (
                                <div className="col-md-6 col-lg-4" key={index}>
                                    <div className={`pricing-card pricing-card-${index + 1} p-3`}>
                                        <div className="heading-container mb-3">
                                            <h2>{pckg.title}</h2>
                                            <p>{pckg.subtitle}</p>
                                        </div>

                                        <div className="text-center price">
                                            <h2 className="green-font fw-semibold mb-0">{pckg.price}</h2>

                                            <p className="gray-font">/PACKAGE</p>
                                        </div>

                                        <div className="features-container">
                                            {pckg.features.map((feature, index) => (
                                                <div key={index}>
                                                    <div className="d-flex align-items-center">
                                                        <i className="fa-solid fa-circle-check green-font"></i>
                                                        <span className="gray-font ms-2">{feature}</span>
                                                    </div>
                                                    <hr className="my-2" />
                                                </div>

                                            ))}
                                        </div>

                                        <div className="text-center">
                                            <button className={`btn px-5 my-5 ${index === 1 ? 'custom-btn-primary-outline' : 'custom-btn-primary'}`}>GET STARTED</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section> */}

            {/* Testimonial section */}
            <TestimonialsSection />

            {/* Awards & Recognition section */}
            <AwardsAndRecognitionSection />

            {/* Need more help section */}
            <section className="need-more-help-section pt-5" style={{ backgroundImage: `url(${NeedMoreHelpBgImg})` }}>
                <div className="container">
                    <div className="heading text-center">
                        <p className="green-font fw-medium subheading">NEED MORE HELP</p>

                        <h4 className="gray-font mb-3 fw-semibold">LET US KNOW HOW WE CAN HELP</h4>

                        <p className="fw-light gray-font">Have a content writing project in mind? Ready to elevate your brand's online presence? We Offer</p>
                    </div>
                </div>
            </section>
            <div className="boxes-container">
                <div className="container">
                    <div className="row g-4 justify-content-center">
                        {needMoreHelp.map((point, index) => (
                            <div className="col-sm-6 col-lg-4" key={index}>
                                <div className={`box box-${index + 1}`}>
                                    <div className="text-center">
                                        <img src={point.imgData.img} alt={point.title} className="img-fluid mb-3 mb-lg-4" width={point.imgData.width} height={point.imgData.height} />

                                        <p className="fw-medium mb-1 title">{point.title}</p>

                                        <p className="gray-font fw-light description">{point.description}</p>

                                        {point.buttonLink ? (
                                            <Link className="btn custom-btn-primary" to={point.buttonLink}>{point.buttonText}</Link>
                                        ) : (
                                            <button className="btn custom-btn-primary" data-bs-toggle='modal' data-bs-target='#popupForm'>{point.buttonText}</button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* FAQs section */}
            <FAQsSection faqs={faqs} />

            {/* Partner Section */}
            <PartnerSection />

            <Footer />
        </div>
    )
}

export default HomePage
