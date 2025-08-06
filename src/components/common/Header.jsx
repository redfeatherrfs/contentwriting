import '@styles/header.scss'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '@images/logo.png'

const Header = () => {
    const location = useLocation();

    // Define the paths in the dropdown menu
    const dropdownPaths = [
        '/brands',
        '/agencies',
        '/enterprises',
        '/marketers',
        '/publishers',
    ];

    // Check if the current path matches any dropdown path
    const isDropdownActive = dropdownPaths.includes(location.pathname);

    return (
        <nav className="navbar navbar-expand-lg mx-auto navbar-section" >
            <div className="container">
                <Link to='/' className='navbar-brand'>
                    <img src={logo} alt="Content Writing Pulse Logo" height={45} width={145} />
                </Link>
                <button className="navbar-toggler focus-ring focus-ring-success" type="button" data-bs-toggle="collapse" data-bs-target="#navbarToggler" aria-controls="navbarToggler" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarToggler">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        <li className="nav-item position-relative">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold' : ''}`} to='/'>Home</NavLink>
                        </li>
                        <li className="nav-item position-relative">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold' : ''}`} to='/about-us'>About Us</NavLink>
                        </li>
                        <li className="nav-item dropdown">
                            <a className={`nav-link dropdown-toggle focus-ring-none ${isDropdownActive ? 'active' : ''}`} href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Services
                            </a>
                            <ul className="dropdown-menu">
                                <li>
                                    <NavLink className={({ isActive }) => `dropdown-item ${isActive ? 'active fw-bold' : ''}`} to='/brands'>For Brands</NavLink>
                                </li>
                                <li>
                                    <NavLink className={({ isActive }) => `dropdown-item ${isActive ? 'active fw-bold' : ''}`} to='/agencies'>For Agencies</NavLink>
                                </li>
                                <li>
                                    <NavLink className={({ isActive }) => `dropdown-item ${isActive ? 'active fw-bold' : ''}`} to='/enterprises'>For Enterprises</NavLink>
                                </li>
                                <li>
                                    <NavLink className={({ isActive }) => `dropdown-item ${isActive ? 'active fw-bold' : ''}`} to='/marketers'>For Marketers</NavLink>
                                </li>
                                <li>
                                    <NavLink className={({ isActive }) => `dropdown-item ${isActive ? 'active fw-bold' : ''}`} to='/publishers'>For Publishers</NavLink>
                                </li>
                                {/* <li><a className="dropdown-item" href="#">Another action</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Something else here</a></li> */}
                            </ul>
                        </li>
                        {/* <li className="nav-item position-relative">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold' : ''}`} to='/services'>Services</NavLink>
                        </li> */}
                        <li className="nav-item position-relative">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold' : ''}`} to='/contact-us'>Contact Us</NavLink>
                        </li>
                        <li className="nav-item mt-3 mt-lg-0">
                            <button className='btn custom-btn-primary' data-bs-toggle='modal' data-bs-target='#popupForm'>
                                GET A QUOTE
                            </button>
                        </li>
                    </ul>
                </div>

            </div>
        </nav>
    )
}

export default Header
