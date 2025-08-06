import '@styles/heroSection.scss'

const HeroSection = ({ heading, leftColumnData, rightColumnData }) => {

    return (
        <section className="hero-section-common my-3 my-md-5">
            <div className="container">
                <div className="text-center">
                    <h1 className="gray-font fw-bold mx-auto text-uppercase">
                        {heading}
                    </h1>
                </div>

                <div className="main-container">
                    <div className="row">
                        <div className="col-lg-7 col-xl-8">
                            <div className="left-column h-100 d-flex align-items-center">
                                <div className="content-container">
                                    <h2 className="mb-4">{leftColumnData.heading}</h2>

                                    {leftColumnData.content.map((c, i) => (
                                        <p key={i} className={i === leftColumnData.content.length - 1 ? 'm-0' : ''}>{c}</p>
                                    ))}

                                    {/* <ul>
                                        {leftColumnData.points.map((point, index) => (
                                            <li className={`point point-${index + 1} mb-3`} key={index}>
                                                <h3 className="">{point.title}</h3>
                                                <p className='m-0'>{point.description}</p>
                                            </li>
                                        ))}
                                    </ul> */}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5 col-xl-4">
                            <div className='right-column' style={{ backgroundImage: `url(${rightColumnData.image})` }}></div>
                            {/* <img src={rightColumnData.image} alt={rightColumnData.imgAlt} className="img-fluid" /> */}
                        </div>
                    </div>
                </div>
            </div>
        </section >
    )
}

export default HeroSection
