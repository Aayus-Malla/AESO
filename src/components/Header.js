'use client'

import Link from 'next/link';
import {motion} from 'motion/react';

export default function Header({ activePage }) { 
    return (
        <motion.div
        initial={{ opacity: 0, y: -100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
        className="site-navbar">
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
        </motion.div>
    );
}