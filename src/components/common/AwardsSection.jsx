import '@styles/awardsSection.scss'
import awardsImg1 from '@images/awards-1.png'
import awardsImg2 from '@images/awards-2.png'
import awardsImg3 from '@images/awards-3.png'
import awardsImg4 from '@images/awards-4.png'


const AwardsAndRecognitionSection = () => {

    const awards = [
        {
            img: awardsImg1,
            title: 'Inc.',
            description: "Content Writing Pulse has been honored to be named to the Inc. 5000 list of America's Fastest-Growing Private Companies for 2024. This recognition highlights our commitment to innovation, customer satisfaction, and rapid growth.",
        },
        {
            img: awardsImg2,
            title: 'Clutch',
            description: "We're proud to be recognized as a top-rated content writing company on Clutch. Our clients have praised our exceptional work, timely delivery, and outstanding customer service.",
        },
        {
            img: awardsImg3,
            title: 'Goldman Sachs',
            description: "Content Writing Pulse is a proud graduate of the Goldman Sachs 10,000 Small Businesses program. This prestigious program has provided us with invaluable resources and mentorship to help us scale our business.",
        },
        {
            img: awardsImg4,
            title: 'The Manifest',
            description: "Content Writing Pulse has been listed as one of the top content writing companies on The Manifest. This recognition is a testament to our dedication to providing high-quality content and exceptional customer service.",
        },
    ]

    return (
        <section className="award-recognition-section py-5">
            <div className="container">
                <div className="text-center mb-4">
                    <h4 className='fw-semibold'>
                        <span className="green-font">AWARDS</span> <span className="gray-font">AND</span> <span className="green-font">RECOGNITIONS</span>
                    </h4>
                </div>

                <div className="row g-4">
                    {awards.map((award, index) => (
                        <div className="col-sm-6 col-xl-3" key={index}>
                            <div className={`box box-${index + 1}`}>
                                <img src={award.img} alt={award.title} className='ps-2' />

                                <div className="d-flex h-100 align-items-center">
                                    <div className='pb-2'>
                                        <p className="m-0 fw-light gray-font">{award.description}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default AwardsAndRecognitionSection
