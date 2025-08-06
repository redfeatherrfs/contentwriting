import '@styles/simplifyContentCreationSection.scss'

import contentCreationImg1 from '@images/content-creation-1.png'
import contentCreationImg2 from '@images/content-creation-2.png'
import contentCreationImg3 from '@images/content-creation-3.png'

const SimplifyContentCreationSection = () => {
    const points = [
        { 
            img: contentCreationImg1,
            title: 'Easy to use',
            description: "Effortlessly create great content with our user-friendly platform. Access all the necessary tools, templates, and expert writer support, even if you're not tech-savvy.",
        },
        {
            img: contentCreationImg2,
            title: 'Fast turnaround',
            description: "We know that you need your content quickly. That's why we offer fast turnaround times, so you can get your content published and start seeing results.",
        },
        {
            img: contentCreationImg3,
            title: 'Exceptional Quality',
            description: 'Expect exceptional quality content that is both informative and engaging. Our expert writers create content that resonates with your target audience.',
        },
    ]


    return (
        <section className="content-creation-section my-5">
            <div className="container">
                <div className="text-center">
                    <h2 className="fw-bold gray-font">WE SIMPLIFY <span className="green-font">CONTENT CREATION</span></h2>
                </div>

                <div className="main-container">
                    <div className="row g-4 g-lg-5">
                        {points.map((point, index) => (
                            <div className="col-md-4" key={index}>
                                <div className={`text-center box box-${index + 1}`}>
                                    <img src={point.img} alt={point.title} className='mb-2' height={60} />

                                    <h3 className="green-font">{point.title}</h3>

                                    <p className="m-0 gray-font">{point.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SimplifyContentCreationSection
