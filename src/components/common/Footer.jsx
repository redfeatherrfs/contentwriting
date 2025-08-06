import '@styles/footer.scss'
import { Link } from 'react-router-dom'
import footerLogo from '@images/footer-logo.png'
import PopupForm from "@components/common/PopupForm"
import ScrollToTop from "@components/common/ScrollToTop"



const Footer = () => {
    const currentYear = new Date().getFullYear()
    return (
        <>
            <footer className="footer">
                <div className="container">
                    <div className="main-container py-4 py-sm-5">
                        <div className="row">
                            <div className="col-md-4">
                                <Link to='/'>
                                    <img src={footerLogo} alt='Content Writing Pulse Logo' height={45} width={145} />
                                </Link>

                                <p className='my-4'>Content Writing Pulse is your go-to partner for high-quality content. Let's elevate your brand's online presence together.</p>

                                <div className="d-flex">
                                    <div className='me-3'>
                                        <a href="https://www.facebook.com/Contentwritingpulse/" className='social-icon' target='_blank'>
                                            <i className="fa-brands fa-facebook-f"></i>
                                        </a>
                                    </div>
                                    <div className='me-3'>
                                        <a href="https://www.instagram.com/contentwritingpulse/" className='social-icon' target='_blank'>
                                            <i className="fa-brands fa-instagram"></i>
                                        </a>
                                    </div>
                                    <div className='me-3'>
                                        <a href="https://www.linkedin.com/company/content-writing-pulse/" className='social-icon' target='_blank'>
                                            <i className="fa-brands fa-linkedin-in"></i>
                                        </a>
                                    </div>
                                </div>

                            </div>

                            <div className="col-md-8">
                                <div className="page-links">
                                    <div className="row">
                                        <div className="col-6 col-sm-4">
                                            <h6 className='text-white'>Services</h6>

                                            <Link className='footer-link' to='/brands'>For Brands</Link>
                                            <Link className='footer-link' to='/agencies'>For Agencies</Link>
                                            <Link className='footer-link' to='/enterprises'>For Enterprises</Link>
                                            <Link className='footer-link' to='/marketers'>For Marketers</Link>
                                            <Link className='footer-link' to='/publishers'>For Publishers</Link>
                                        </div>

                                        <div className="col-6 col-sm-4">
                                            <h6 className='text-white'>Help</h6>

                                            <Link className='footer-link' to='/terms-and-conditions'>Terms & Conditions</Link>
                                            <Link className='footer-link' to='/privacy-policy'>Privacy Policy</Link>
                                            <Link className='footer-link' to='/industries'>Industries We Serve</Link>
                                        </div>

                                        <div className="col-6 col-sm-4">
                                            <div className="third-col">
                                                <h6 className='text-white'>Company</h6>

                                                <Link className='footer-link' to='/about-us'>About Us</Link>
                                                <Link className='footer-link' to='/contact-us'>Contact Us</Link>
                                                <Link className='footer-link' to='/what-we-do'>What We Do</Link>
                                                <Link className='footer-link' to='/blogs'>Blogs</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <hr className='m-0 border-white' />

                <div className='copyright'>
                    <div className="container">
                        <p className="mb-0 py-2 text-white">
                            © Copyright {currentYear} Content Writing Pulse.
                        </p>
                    </div>
                </div>

            </footer>

            <PopupForm />

            <ScrollToTop />
        </>
    )
}

export default Footer
