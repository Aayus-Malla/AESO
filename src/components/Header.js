import Link from 'next/link';

export default function Header({ activePage }) { 
    return (
        <div className="site-navbar">
            <div className="container">
                <nav className="navbar navbar-expand-lg bg-body-tertiary mt-5">
                    <div className="container-fluid">
                        <a className="text navbar-brand" href="#">Ae<span>so</span></a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="mintu navbar-nav mb-2 mb-lg-0">
                                <li className="nav-item">
                                <Link className={`hoverme nav-link ${activePage === 'home' ? 'active' : ''}`} href="/">Home</Link>
                                </li>
                                <li className="nav-item">
                                <Link className={`hoverme1 nav-link ${activePage === 'collections' ? 'active' : ''}`} href="/collections">Collections</Link>
                                </li>
                                <li className="nav-item">
                                <Link className={`hoverme3 nav-link ${activePage === 'aboutus' ? 'active' : ''}`} href="/aboutus">About Us</Link>
                                </li>
                                <li className="nav-item">
                                <Link className={`hoverme3 nav-link ${activePage === 'contactus' ? 'active' : ''}`} href="/contactus">Contact Us</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
        </div>
    );
}