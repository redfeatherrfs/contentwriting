import '@styles/contactUsSection.scss'
import contactUsBgImg from '@images/contact-us.png'
import instagramImg from '@images/instagram.png'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Swal from 'sweetalert2'
import { createLeadOnCRM } from '@utils/crm'


const ContactUsSection = () => {
    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    // Handle form input changes
    const handleChange = e => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const validateFormFields = (formFieldName = null) => {
        let isValid = true
        const regexes = {
            name: /^[A-Za-z][A-Za-z\s]{0,49}$/,
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            phone: /^\+?\d{10,15}$/,
            message: /^(?!\s+$)[^\s].{0,1999}$/,
        }

        if (formFieldName) {
            isValid = regexes[formFieldName].test(formData[formFieldName])
            if (!isValid)
                document.querySelector(formFieldName !== 'message' ? `.contact-us-section input[name=${formFieldName}]` : `.contact-us-section textarea[name=${formFieldName}]`).classList.add('is-invalid')
            else
                document.querySelector(formFieldName !== 'message' ? `.contact-us-section input[name=${formFieldName}]` : `.contact-us-section textarea[name=${formFieldName}]`).classList.remove('is-invalid')
        } else {
            for (const key in regexes) {
                if (Object.prototype.hasOwnProperty.call(regexes, key)) {
                    const regex = regexes[key];
                    const fieldIsValid = regex.test(formData[key]);

                    // Update validity of the form
                    if (!fieldIsValid) isValid = false;

                    // Add or remove the "is-invalid" class
                    const selector = key !== 'message'
                        ? `.contact-us-section input[name=${key}]`
                        : `.contact-us-section textarea[name=${key}]`

                    const fieldElement = document.querySelector(selector)

                    if (fieldElement) {
                        if (!fieldIsValid)
                            fieldElement.classList.add('is-invalid')
                        else
                            fieldElement.classList.remove('is-invalid')
                    }
                }
            }

            // Return the overall validity
            return isValid;
        }
    }

    const handleSubmit = async e => {
        e.preventDefault()

        // Form fields validation
        if (!validateFormFields())
            return

        setLoading(true)

        await fetch("https://contentwritingpulse.com/php_mailer/index.php", {
            method: 'POST',
            body: JSON.stringify(formData)
        })
            .then(r => r.json())
            .then(({ success, message }) => {
                createLeadOnCRM(formData)

                setLoading(false)
                if (success)
                    navigate('/thank-you')
                else
                    Swal.fire('Error', message, 'error')
            })
            .catch(() => setLoading(false))
    }

    return (
        <section className="contact-us-section mt-5">
            <div className="container">
                <div className="main-container">
                    <div className="row">
                        <div className="col-lg-5">
                            <div className="left-column text-white h-100" style={{ backgroundImage: `url(${contactUsBgImg})` }}>
                                <h5 className="fw-bold">Contact Information</h5>

                                <p className="m-0">Say something to start a live chat</p>

                                <div className='contact-information'>
                                    <div className="d-flex gap-3 align-items-center mb-4">
                                        <a href="https://www.google.com/maps?q=41+Winthrop+Rd,+Edison,+NJ+08817" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                                            <i className="fa-solid fa-location-dot"></i>
                                            <span> 41 Winthrop Rd, Edison, NJ 08817</span>
                                        </a>
                                    </div>
                                    <div className="d-flex gap-3 align-items-center mb-4">
                                        <a href="tel:+17327979165" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                                            <i className="fa-solid fa-phone"></i>
                                            <span> +1-732-797-9165</span>
                                        </a>
                                    </div>
                                    <div className="d-flex gap-3 align-items-center">
                                        <a href="mailto:info@contentwritingpulse.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                                            <i className="fa-solid fa-envelope"></i>
                                            <span> info@contentwritingpulse.com</span>
                                        </a>
                                    </div>
                                </div>

                                <div className="social-links">
                                    <div className="d-flex gap-4 align-items-center">
                                        <a href="https://www.facebook.com/Contentwritingpulse/" target='_blank' className='text-white'>
                                            <i className="fa-brands fa-facebook-f"></i>
                                        </a>
                                        <a href="https://www.instagram.com/contentwritingpulse/" target='_blank'>
                                            <img src={instagramImg} alt="Instagram logo" width={22} height={22} />
                                        </a>
                                        <a href="https://www.linkedin.com/company/content-writing-pulse/" target='_blank' className='text-white'>
                                            <i className="fa-brands fa-linkedin-in"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <div className="right-column d-flex h-100 align-items-center px-3 px-lg-5">
                                <form method="post" onSubmit={handleSubmit}>
                                    <h5 className="green-font text-center fw-semibold text-uppercase d-lg-none">contact us</h5>
                                    <div className="row">
                                        <div className="col-12">
                                            <div className="mb-5">
                                                <input type="text" name="name" className="form-control  focus-ring focus-ring-success" placeholder='Full Name*' onChange={handleChange} maxLength="51" onKeyUp={() => validateFormFields('name')} onBlur={() => validateFormFields('name')} />
                                                <div className="invalid-feedback">
                                                    Not allowed more than 50 characters and it must be alphabetic
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="mb-5">
                                                <input type="email" name="email" className="form-control focus-ring focus-ring-success" placeholder="Email*" onChange={handleChange} onKeyUp={() => validateFormFields('email')} onBlur={() => validateFormFields('email')} />
                                                <div className="invalid-feedback">
                                                    Invalid Email address
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="mb-5">
                                                <input type="tel" name="phone" className="form-control focus-ring focus-ring-success" placeholder="Phone Numner*" onChange={handleChange} onKeyUp={() => validateFormFields('phone')} onBlur={() => validateFormFields('phone')} />
                                                <div className="invalid-feedback">
                                                    Phone number must be between 10 to 15 digits and can include "+" symbol.
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-12">
                                            <div className="mb-5">
                                                <textarea name="message" className="form-control focus-ring focus-ring-success" placeholder="Please describe your content needs*" rows='2' onChange={handleChange} onKeyUp={() => validateFormFields('message')} onBlur={() => validateFormFields('message')}></textarea>
                                                <div className="invalid-feedback">
                                                    Whitespaces are not allowed in beginning & message should not be more than 2000 characters.
                                                </div>
                                            </div>
                                        </div>

                                        <div className="text-center text-lg-end">
                                            <button type="submit" className="custom-btn-primary btn py-2 px-5" disabled={loading}>
                                                {loading ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                                                        <span role="status">SUBMITTING...</span>
                                                    </>
                                                ) : 'SUBMIT'}

                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactUsSection
