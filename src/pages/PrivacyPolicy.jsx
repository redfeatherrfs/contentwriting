import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import { Helmet } from "react-helmet"

const PrivacyPolicyPage = () => {

    return (
        <div className="privacy-policy-page">
            <Helmet>
                <title>Privacy policy | Content Writing Pulse</title>
                <meta name="description" content="Content Writing Pulse is dedicated to protecting the privacy of our website visitors, members, and partners." />
                <link rel="canonical" href="https://contentwritingpulse.com/privacy-policy" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="Privacy policy | Content Writing Pulse" />
                <meta property="og:description" content="Content Writing Pulse is dedicated to protecting the privacy of our website visitors, members, and partners." />
                <meta property="og:url" content="https://contentwritingpulse.com/privacy-policy" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-20T07:39:16+00:00" />
            </Helmet>

            <Header />

            <section className="content py-5">
                <div className="container">
                    <div className="text-center mb-5">
                        <h1 className="green-font">Content Writing Pulse Privacy Policy</h1>
                    </div>

                    <p>This Privacy Policy explains how Content Writing Pulse collects, uses, and discloses information about you when you visit our website, <a href="https://contentwritingpulse.com" target="_blank" className="green-font">contentwritingpulse.com</a> or interact with our services.</p>

                    <div className="gray-font">
                        <h2 className="">1. Information We Collect</h2>
                        <h3>Information You Provide:</h3>
                        <ul>
                            <li>Contact information (name, email address, phone number)</li>
                            <li>Information you provide when contacting us (e.g., inquiries, feedback)</li>
                            <li>Information you provide when subscribing to our newsletter or requesting a demo</li>
                        </ul>
                        <h3>Information Automatically Collected:</h3>
                        <ul>
                            <li>Browser and device information (e.g., IP address, browser type, operating system)</li>
                            <li>Website usage information (e.g., pages visited, time spent on site, referring website)</li>
                            <li>Cookies and similar technologies (see "Cookies" section below)</li>
                        </ul>


                        <h2>2. How We Use Your Information</h2>
                        <p>We use the collected information for various purposes, including:</p>
                        <ul>
                            <li><b>Providing and improving our services:</b> This includes delivering content, responding to inquiries, and improving the user experience on our website.</li>
                            <li><b>Communicating with you:</b> We may use your contact information to send you updates, newsletters, marketing communications, and other relevant information. You can opt out of receiving marketing communications at any time.</li>
                            <li><b>Personalizing your experience:</b> We may use information about your website usage to personalize your experience on our site, such as displaying relevant content or recommendations.</li>
                            <li><b>Analyzing website traffic:</b> We analyze website usage data to understand how visitors interact with our site and make improvements accordingly.</li>
                            <li><b>Complying with legal obligations:</b> We may use your information to comply with legal and regulatory requirements.</li>
                        </ul>


                        <h2>3. Cookies</h2>
                        <p>We use cookies and similar technologies to collect information about your website usage. Cookies are small text files that are stored on your device. You can control the use of cookies through your browser settings.</p>


                        <h2>4. Data Security</h2>
                        <p>We take reasonable measures to protect the security of your personal information. However, no method of transmission over the Internet or method of electronic storage is completely secure.</p>



                        <h2>5. Third-Party Services</h2>
                        <p>We may share your information with third-party service providers who assist us in providing our services, such as email marketing platforms and website hosting providers.</p>



                        <h2>6. Children's Privacy</h2>
                        <p>Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13.</p>



                        <h2>7. Changes to this Privacy Policy</h2>
                        <p>We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the updated policy on our website.</p>



                        <h2>8. Contact Us</h2>
                        If you have any questions about this Privacy Policy, please contact us at <a href="mailto:info@contentwritingpulse.com" className="green-font">info@contentwritingpulse.com</a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default PrivacyPolicyPage
