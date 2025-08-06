import Header from "@components/common/Header";
import Footer from "@components/common/Footer";
import { useLocation } from "react-router-dom";

const NotFoundPage = () => {
    const { state: { message } } = useLocation()

    return (
        <div className="not-found-page">
            <Header />

            <section className="not-found-section" style={{ paddingTop: '200px', paddingBottom: '200px' }}>
                <div className="container">
                    <div className="text-center">
                        <h1 className="green-font fw-semibold display-1">404</h1>
                        <h3>{message}</h3>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default NotFoundPage
