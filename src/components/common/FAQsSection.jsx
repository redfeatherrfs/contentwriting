import '@styles/FAQsSection.scss'

import FAQImg from '@images/faq-img.png'

const FAQsSection = ({ faqs }) => {

    return (
        <section className="faqs-section pt-5">
            <div className="container">
                <div className="row">
                    <div className="col-md-6">
                        <div className="d-flex align-items-center h-100">
                            <div>
                                <p className="green-font fw-medium subheading">NEED MORE HELP</p>

                                <h5 className="gray-font mb-3 fw-semibold text-uppercase">Frequently asked questions</h5>

                                <p className="fw-light gray-font description">Answers to some of the most frequently asked questions are provided below. Want more details? Reach out to us!</p>

                                <img src={FAQImg} alt='FAQ' className="img-fluid" />
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="accordion" id="faqs">
                            {faqs.map((faq, index) => (
                                <div className="accordion-item" key={index}>
                                    <h6 className="accordion-header">
                                        <button className={`accordion-button green-font ${index !== 0 ? 'collapsed' : ''}`} type="button" data-bs-toggle="collapse" data-bs-target={`#faq-${index + 1}`}>
                                            {faq.q}
                                        </button>
                                    </h6>
                                    <div id={`faq-${index + 1}`} className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`} data-bs-parent="#faqs">
                                        <div className="accordion-body gray-font fw-light py-4">{faq.a}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FAQsSection
