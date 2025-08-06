import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import { Helmet } from "react-helmet"

const TermsAndConditionsPage = () => {

    return (
        <div className="terms-and-conditions-page">
            <Helmet>
                <title>Terms and Conditions | Content Writing Pulse</title>
                <meta name="description" content="By continuing to use our services, you agree to our Terms of Service." />
                <link rel="canonical" href="https://contentwritingpulse.com/terms-and-conditions" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="Terms and Conditions | Content Writing Pulse" />
                <meta property="og:description" content="By continuing to use our services, you agree to our Terms of Service." />
                <meta property="og:url" content="https://contentwritingpulse.com/terms-and-conditions" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-20T07:37:16+00:00" />
            </Helmet>

            <Header />

            <section className="content py-5">
                <div className="container">
                    <div className="text-center mb-5">
                        <h1 className="green-font">Content Writing Pulse Terms & Conditions</h1>
                    </div>

                    <div className="gray-font">
                        <h2 className="">1. Agreement</h2>
                        <p className="">This Agreement sets forth the terms and conditions governing the provision of services by Content Writing Pulse to the client. By engaging our services, you agree to be bound by these Terms & Conditions.</p>


                        <h2 className="">2. Services</h2>
                        <p className="">We provide a range of content writing services, including but not limited to:</p>

                        <ul className="">
                            <li>Content strategy development</li>
                            <li>Content creation (articles, blog posts, website copy, etc.)</li>
                            <li>Content editing and proofreading</li>
                            <li>SEO optimization</li>
                            <li>Social media content creation</li>
                            <li>Content marketing campaigns</li>
                            <li>Content for Agencies</li>
                            <li>Content for Brands</li>
                            <li>Content for Marketers</li>
                            <li>Content for Enterprise</li>
                            <li>Content for Publishers</li>
                        </ul>

                        <p>The specific services to be provided will be outlined in a separate service agreement or proposal.</p>


                        <h2>3. Client Responsibilities</h2>
                        <ul>
                            <li>Provide us with accurate and complete information regarding your project requirements.</li>
                            <li>Review and approve all drafts and deliverables on time.</li>
                            <li>Provide timely feedback and address any concerns promptly.</li>
                            <li>Ensure that all content provided by us complies with all applicable laws and regulations.</li>
                        </ul>


                        <h2>4. Intellectual Property</h2>
                        <ul>
                            <li>All content created by us shall remain our intellectual property unless otherwise agreed upon in writing.</li>
                            <li>You will be granted a non-exclusive, non-transferable license to use the content for your business purposes.</li>
                            <li>We retain the right to use the content for promotional or portfolio purposes unless otherwise agreed upon in writing.</li>
                        </ul>


                        <h2>5. Confidentiality</h2>
                        <p>Both parties agree to maintain the confidentiality of all information disclosed during this agreement, except for information that:</p>
                        <ul>
                            <li>Is already publicly known.</li>
                            <li>Is independently developed by the receiving party without the use of any confidential information.</li>
                            <li>Is lawfully required to be disclosed by law.</li>
                        </ul>


                        <h2>6. Disclaimer of Warranties</h2>
                        <p>We do not warrant that the services will be error-free or uninterrupted. We disclaim all warranties, express or implied, including but not limited to warranties of merchantability and fitness for a particular purpose.</p>


                        <h2>7. Limitation of Liability</h2>
                        <p>In no event shall we be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to this agreement, regardless of the form of action, even if advised of the possibility of such damages. Our total liability to you for any claim arising out of or relating to this agreement shall not exceed the fees paid by you to us under this agreement.</p>



                        <h2>8. Termination</h2>
                        <p>This agreement may be terminated by either party upon written notice to the other party for any reason or no reason at all.</p>



                        <h2>9. Governing Law</h2>
                        <p>This agreement shall be governed by and construed by the laws of [Your State/Jurisdiction].</p>



                        <h2>10. Dispute Resolution</h2>
                        <p>Any dispute arising out of or relating to this agreement shall be resolved through [Negotiation/Mediation/Arbitration] as a first resort. If such efforts are unsuccessful, the parties may resort to litigation in the courts of [Your Jurisdiction].</p>



                        <h2>11. Amendments</h2>
                        <p>These Terms & Conditions may be amended from time to time by us. Any changes will be posted on our website. Your continued use of our services following any such changes shall constitute your acceptance of such changes.</p>



                        <h2>12. Severability</h2>
                        <p>If any provision of this agreement is held to be invalid or unenforceable, such provision shall be struck and the remaining provisions shall remain in full force and effect.</p>



                        <h2>13. Entire Agreement</h2>
                        <p>This agreement constitutes the entire agreement between the parties concerning the subject matter hereof and supersedes all prior or contemporaneous communications, representations, or agreements, whether oral or written.</p>



                        <h2>14. Contact Information</h2>
                        <p>Contact us at <a href="mailto:info@contentwritingpulse.com" className="green-font">info@contentwritingpulse.com</a> with any questions regarding these Terms & Conditions.</p>




                    </div>


                </div>
            </section>

            <Footer />
        </div>
    )
}

export default TermsAndConditionsPage
