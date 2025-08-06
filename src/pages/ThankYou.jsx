import Header from "@components/common/Header"
import Footer from "@components/common/Footer"
import { Link } from "react-router-dom"
import { Helmet } from "react-helmet"

import '@styles/thankYou.scss'

const ThankYouPage = () => {

    return (
        <div className="thank-you-page">
            <Helmet>
                <title>Thank you | Content Writing Pulse </title>
                <meta name="description" content="Thank you for submitting the form! We've received your information and will get back to you shortly. If you have any questions, feel free to reach out. Stay tuned for further updates!" />
                <link rel="canonical" href="https://contentwritingpulse.com/thank-you" />
            </Helmet>

            <Header />

            <section className="content py-5">
                <div className="text-center">
                    <h1 className="display-4 fw-semibold">THANK YOU!</h1>

                    <div className="my-5">
                        <h2>Please check your email for further instructions.</h2>
                        <p>Your brief has been successfully received. We've received it and one of our representatives will be in touch soon to discuss it further and guide you through the next steps.</p>
                        <p>Having trouble? <a href="tel:+1-732-797-9165" className="green-font">Contact us</a></p>
                        <Link className="btn custom-btn-primary" to='/'>Back to Homepage</Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default ThankYouPage
