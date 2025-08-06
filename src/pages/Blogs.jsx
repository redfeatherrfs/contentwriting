import '@styles/blogs.scss';
import Header from "@components/common/Header";
import Footer from "@components/common/Footer";
import PartnerSection from "@components/common/PartnerSection";
import { Helmet } from 'react-helmet';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { API_URL, BRAND } from '@utils/api';
import { Link } from 'react-router-dom';



const BlogsPage = () => {
    const [featuredBlogs, setFeaturedBlogs] = useState([]);
    const [blogs, setBlogs] = useState([]);
    const [page, setPage] = useState(1);
    const [isFetchingBlogs, setIsFetchingBlogs] = useState(false);
    const [isLastPage, setIsLastPage] = useState(false);

    useEffect(() => {
        axios.get(`${API_URL}/blogs/${BRAND}?featured`).then((response) => {
            setFeaturedBlogs(response.data.data);
        });

        // Fetch initial blogs (6 blogs)
        loadMoreBlogs(); // Pass `page = 1` and `perPage = 6` for the first load
    }, []);

    // Load more blogs on button click
    const loadMoreBlogs = (currentPage = page, perPage = 6) => {
        if (isFetchingBlogs || isLastPage) return; // Prevent multiple calls or fetching if last page reached

        setIsFetchingBlogs(true);

        axios.get(`${API_URL}/blogs/${BRAND}`, { params: { page: currentPage, perPage } })
            .then((response) => {
                setBlogs((prevBlogs) => [...prevBlogs, ...response.data.data]);

                // Check if this is the last page
                if (response.data.last_page === currentPage)
                    setIsLastPage(true);
                else
                    setPage(currentPage + 1); // Increment the page for the next fetch

                setIsFetchingBlogs(false);
            })
            .catch(() => {
                setIsFetchingBlogs(false);
            });
    };

    return (
        <div className="blogs-page">
            <Helmet>
                <title>The Content Writing Pulse blog - Insights & Tips</title>
                <meta name="description" content="Explore content creation tips for agencies, SEO best practices, and guides for freelance writers." />
                <link rel="canonical" href="https://contentwritingpulse.com/blogs" />
                <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
                <meta property="og:locale" content="en_US" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content="The Content Writing Pulse blog - Insights & Tips" />
                <meta property="og:description" content="Explore content creation tips for agencies, SEO best practices, and guides for freelance writers." />
                <meta property="og:url" content="https://contentwritingpulse.com/blogs" />
                <meta property="og:site_name" content="ContentWritingPulse" />
                <meta property="article:publisher" content="https://www.facebook.com/Contentwritingpulse/" />
                <meta property="article:modified_time" content="2024-08-20T07:39:16+00:00" />
            </Helmet>

            <Header />

            {/* Herosection */}
            <section className="hero-section py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-5">
                            <h1 className="gray-font fw-semibold text-uppercase">The Content Writing Pulse Blog</h1>
                        </div>
                        <div className="col-lg-7">
                            <p className="gray-font fw-light">Welcome to the Content Writing Pulse blog, your go-to resource for insights and inspiration on all things content marketing. We share valuable tips, strategies, and best practices to help you create high-quality content that resonates with your audience and drives results.</p>
                        </div>
                    </div>

                    <div className="row mt-5">
                        <div className="col-12">
                            <div className="blog-container mb-4">
                                <Link to={`/${featuredBlogs[0]?.slug}`}>
                                    <div className="row">
                                        <div className="col-12">
                                            <img src={featuredBlogs[0]?.image_url} alt={featuredBlogs[0]?.title} className="img-fluid d-block mx-auto" />
                                        </div>
                                        <div className="col-12">
                                            <div className="d-flex h-100 align-items-center">
                                                <div>
                                                    <h3 className="gray-font fw-semibold text-uppercase mt-3">{featuredBlogs[0]?.title}</h3>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="blog-container blog-container-2 h-100 mb-4 mb-lg-0">
                                <Link to={`/${featuredBlogs[1]?.slug}`}>
                                    <img src={featuredBlogs[1]?.image_url} alt={featuredBlogs[1]?.title} className="img-fluid" />
                                    <h3 className="gray-font fw-semibold text-uppercase mt-3">{featuredBlogs[1]?.title}</h3>
                                </Link>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="blog-container blog-container-3 h-100">
                                <Link to={`/${featuredBlogs[2]?.slug}`}>
                                    <img src={featuredBlogs[2]?.image_url} alt={featuredBlogs[2]?.title} className="img-fluid" />
                                    <h3 className="gray-font fw-semibold text-uppercase mt-3">{featuredBlogs[2]?.title}</h3>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Latest Article section */}
            <section className="latest-article-section py-5">
                <div className="container">
                    <h3 className="gray-font fw-semibold text-uppercase mb-5">Latest article</h3>

                    <div className="row g-4">
                        {blogs.map((blog, index) => (
                            <div className="col-lg-6 col-xl-4" key={index}>
                                <div className="article-container">
                                    <Link to={`/${blog.slug}`}>
                                        <img src={blog.image_url} alt={blog.title} className='img-fluid' />
                                        <h3 className="gray-font fw-semibold text-uppercase mt-3">{blog.title}</h3>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {!isLastPage && (
                        <div className="text-center mt-4">
                            <button className="btn custom-btn-primary text-uppercase" disabled={isFetchingBlogs} onClick={() => loadMoreBlogs()}>
                                {isFetchingBlogs ? (
                                    <div className='d-flex align-items-center'>
                                        <div className="spinner-border text-success me-2" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </div>
                                        loading...
                                    </div>
                                ) : 'load more'}
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Partner Section */}
            <PartnerSection />

            <Footer />
        </div>
    );
};

export default BlogsPage;
