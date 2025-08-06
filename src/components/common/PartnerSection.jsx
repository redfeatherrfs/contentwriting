import '@styles/partnerSection.scss'
import hubspotImg from '@images/hubspot.png'



const PartnerSection = () => {

    return (
        <section className="partner-section my-5">
            <div className="container">
                <div className="row">
                    <div className="col-md-9">
                        <div className="content d-flex align-items-center h-100">
                            <p className='gray-font fw-light m-0'>Content Writing Pulse is a proud HubSpot partner, offering a range of content marketing services to help businesses grow. Our team of experienced writers can create high-quality content that drives traffic, generates leads, and boosts conversions. By leveraging HubSpot's powerful tools and our expertise, we deliver exceptional results for our clients.</p>
                        </div>

                    </div>
                    <div className="col-md-3">
                        <div className="d-flex justify-content-center justify-content-md-end align-items-center h-100">
                            <img src={hubspotImg} alt="Hubspot Partner" className="img-fluid mb-4 mb-md-0" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PartnerSection
