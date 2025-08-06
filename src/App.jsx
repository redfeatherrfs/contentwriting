import { BrowserRouter as Router, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import HomePage from '@pages/Home';
import BlogsPage from '@pages/Blogs';
import BlogPage from '@pages/Blog';
import IndustriesPage from '@pages/Industries';
import AboutUsPage from '@pages/AboutUs';
import ContactUsPage from '@pages/ContactUs';
import WhatWeDoPage from '@pages/WhatWeDo';
import AgencyPage from '@pages/Agency';
import BrandsPage from '@pages/Brands';
import MarketersPage from '@pages/Marketers';
import EnterprisePage from '@pages/Enterprise';
import PublishersPage from '@pages/Publishers';
import TermsAndConditionsPage from '@pages/TermsAndConditions';
import PrivacyPolicyPage from '@pages/PrivacyPolicy';
import ThankYouPage from '@pages/ThankYou';
import NotFoundPage from '@pages/404';

// Utility to remove trailing slashes
const RemoveTrailingSlash = ({ children }) => {
    const location = useLocation()

    if (location.pathname !== '/' && location.pathname.endsWith('/')) {
        const newPath = location.pathname.slice(0, -1) + location.search
        return <Navigate to={newPath} replace />
    }

    return children
}


function App() {

    return (
        <Router>
            <RemoveTrailingSlash>
                <Routes>
                    <Route path="" element={<HomePage />} />
                    <Route path="blogs" element={<BlogsPage />} />
                    <Route path=":slug" element={<BlogPage />} />
                    <Route path="industries" element={<IndustriesPage />} />
                    <Route path="about-us" element={<AboutUsPage />} />
                    <Route path="contact-us" element={<ContactUsPage />} />
                    <Route path="what-we-do" element={<WhatWeDoPage />} />
                    <Route path="agencies" element={<AgencyPage />} />
                    <Route path="brands" element={<BrandsPage />} />
                    <Route path="marketers" element={<MarketersPage />} />
                    <Route path="enterprises" element={<EnterprisePage />} />
                    <Route path="publishers" element={<PublishersPage />} />
                    <Route path="terms-and-conditions" element={<TermsAndConditionsPage />} />
                    <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
                    <Route path="thank-you" element={<ThankYouPage />} />
                    <Route path="404" element={<NotFoundPage />} />
                </Routes>
            </RemoveTrailingSlash>
        </Router>
    )
}

export default App
