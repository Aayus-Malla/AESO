import { useEffect } from 'react';
import Header from '../components/Header';
import OptimizedImage from '../components/SkeletonImage';
import {motion} from 'motion/react';

export default function aboutus(){
    // AI-Made
    useEffect(() => {
        const el = document.getElementById('aboutusCarousel');
        if (!el || typeof window === 'undefined' || !window.bootstrap) return;

        let carousel = window.bootstrap.Carousel.getOrCreateInstance(el);
        carousel.cycle();

        return () => {
            if (carousel && carousel.dispose) {
                carousel.dispose();
            }
        };
    }, []);
    // To here only

    const cellStyle1 = {
        border: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '15px 10px', 
        textAlign: 'center',
        fontWeight: '600',
        fontSize: '1.1rem',
        fontFamily: 'Gruppo, sans-serif',
        opacity: '80%'
    }

    const cellStyle = {
        border: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '15px 10px', 
        textAlign: 'center',
        fontWeight: '500',
        fontSize: '0.9rem',
        fontFamily: "Source Code Pro, monospace"
    }

    const cellStyle2 = {
        border: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '15px 10px', 
        textAlign: 'center',
        fontWeight: '500',
        fontSize: '0.8rem',
        fontFamily: "Source Code Pro, monospace",
        opacity: '60%'
    }
 
    return(
        <>
        <Header activePage="aboutus" />

        <div className="m container mt-5">
            <div className="row">
                <div className="col-md-6">
                    <motion.div 
                    initial={{ opacity: 0, x: -130 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                    className="a">
                        <div id="aboutusCarousel" className="mingos carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
                            <div className="carousel-inner">
                                <div className="mins carousel-item active" style={{position: 'relative'}}>
                                    <OptimizedImage src="/lo4.webp" className="d-block w-100" alt="AESO Perfume 1" width={1200} height={400} priority />
                                </div>
                                <div className="mins carousel-item" style={{position: 'relative'}}>
                                    <OptimizedImage src="/lo2.webp" className="d-block w-100" alt="AESO Perfume 2" width={1200} height={400} />
                                </div>
                                <div className="mins carousel-item" style={{position: 'relative'}}>
                                    <OptimizedImage src="/lo3.webp" className="d-block w-100" alt="AESO Perfume 3" width={1200} height={400} />
                                </div>
                                <div className="mins carousel-item" style={{position: 'relative'}}>
                                    <OptimizedImage src="/lo1.webp" className="d-block w-100" alt="AESO Perfume 4" width={1200} height={400} />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className='col-md-6'>
                    <motion.div
                    initial={{ opacity: 0, x: 130 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
                    className='ru1'>
                        <div className='ru2 mt-2'>ABOUT AESO</div>
                        <div className='ru3 mt-3'> A Fragrance that becomes part of you.</div>
                        <p className='mt-3'>At AESO, we believe fragrance is more than a scent — it is an expression of identity, emotion, and memory.
                        Inspired by the beauty of individuality, we create fragrances designed to leave an impression long after you have left the room. Every AESO scent is carefully crafted to balance character, elegance, and timeless sophistication.</p>
                        <div className='ru4'>Discover a scent that feels like you.</div>
                    </motion.div>
                </div>
            </div>
        </div>

        <motion.div 
        initial={{ opacity: 0, y: 130 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
        className='m1 container mt-5'>
            <div className='row'>
                <div className='col-md-12'>
                    <div className='po'><span>THE</span> AESO EXPERIENCE</div>
                </div>
            </div>
        </motion.div>

        <div className="love2 container mb-5">
            <div className="row">
                <div className="col-md-4">
                    <motion.div
                    initial={{ opacity: 0, x: -130 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                     className="box1 mt-4 rounded">
                        <div 
                        className="box2">
                          <OptimizedImage src="/about5.webp" className="rounded" alt="di Gioia perfume" width={400} height={300} />
                        </div>
                    </motion.div>
                </div>

                <div className="col-md-4">
                    <motion.div 
                    initial={{ opacity: 0, y: 130 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                    className="box1 mt-4 rounded">
                        <div 
                        className="box2">
                          <OptimizedImage src="/about1.webp" className="rounded" alt="di Gioia perfume" width={400} height={300} />
                        </div>
                    </motion.div>
                </div>

                <div className="col-md-4">
                    <motion.div 
                    initial={{ opacity: 0, x: 130 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                    className="box1 mt-4 rounded">
                        <div
                         className="box2">
                          <OptimizedImage src="/about4.webp" className="rounded" alt="di Gioia perfume" width={400} height={300} />
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>

        <div className='m2 container mt-2 mb-5'>
            <div className='row'>
                <div className='col-md-12'>
                    <div className='gg'>
                        <table border={1} style={{width: '100%', tableLayout: 'fixed'}}>
                            <thead>
                                <tr>
                                    <th colSpan={3} style={cellStyle1}>SHARING SOME <span style={{color: '#C11C84', fontFamily: 'Gruppo, sans-serif'}}>INGREDIENTS TO U</span></th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td style={cellStyle}>Top Notes (First Impression)</td>
                                    <td style={cellStyle}>Heart Notes (The Spirit)</td>
                                    <td style={cellStyle}>Base Notes (The Soul)</td>
                                </tr>

                                <tr>
                                    <td style={cellStyle2}>Bergamot</td>
                                    <td style={cellStyle2}>Damascus Rose</td>
                                    <td style={cellStyle2}>Bourbon Vanilla</td>
                                </tr>

                                <tr>
                                    <td style={cellStyle2}>Zesty Citrus</td>
                                    <td style={cellStyle2}>Sambac Jasmine</td>
                                    <td style={cellStyle2}>Warm Amber</td>
                                </tr>

                                <tr>
                                    <td style={cellStyle2}>Pink Pepper</td>
                                    <td style={cellStyle2}>Orris Root (Iris)</td>
                                    <td style={cellStyle2}>Sandalwood</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>

        <div className='m3 container mb-5'>
            <div className='row'>
                <div className='col-md-12'>
                    <div className='lk5'>
                    <div className='lk2 mt-3'>VALUES</div>
                    <div className='lk1 mt-5'>
                        <div className='lk4 mt-4' >1</div>
                        <div className='lk3'>Quality</div>

                        <div className='lk4 mt-4' >2</div>
                        <div className='lk3'>Authenticity</div>

                        <div className='lk4 mt-4' >3</div>
                        <div className='lk3'>Timelessness</div>
                    </div>

                    <div className='lk6 mt-5'>
                        <div className='lk7'>1)</div>
                        <div className='lk8'>Quality-</div>
                        <div className='lk9'>We focus on creating fragrances with character and refinement.</div>
                    </div>

                    <div className='kl1'>
                        <div className='lk7'>2)</div>
                        <div className='lk8'>Authenticity-</div>
                        <div className='lk9'>We believe fragrance should express who you are, not who you are expected to be.</div>
                    </div>

                    <div className='kl2 mb-4'>
                        <div className='lk7'>3)</div>
                        <div className='lk8'>Timelessness-</div>
                        <div className='lk9'>Trends fade. A beautiful fragrance remains.</div>
                    </div>
                    </div>
                </div>
            </div>
        </div>

        <motion.div
        initial={{ opacity: 0, x: -130 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
         className='m4 container mb-5'>
            <div className='row'>
                <div className='col-md-12'>
                    <div className='ow1'>
                      <img src='/kki2.webp' alt=''/>
                    </div>
                </div>
            </div>
        </motion.div>

        <motion.div
        initial={{ opacity: 0, y: 130 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
         className="love5 container mt-5 mb-1">
            <div className="footer">
                <div className="row">
                    <div className="col-md-3">
                        <div className="futer1 p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-5" style={{color: '#C11C84'}}>Our Essence</div>
                            <p className="mb-2" style={{opacity: '60%', fontFamily: 'Montserrat, sans-serif'}}>Crafting memories through scent. We source the finest ingredients to bring you timeless elegance in every bottle.</p>
                            <div className="for-flex mt-4">
                            <OptimizedImage src="/logo/facebook-2020-1-1.svg" alt="insta logo" width={25} height={25} />
                            <OptimizedImage src="/logo/instagram-2016-5 (1).svg" alt="facebook logo" width={25} height={25} />
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="futer p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-5" style={{color: '#C11C84'}}>Help</div>
                            <p className="mb-2">Contact Us</p>
                            <p className="mb-2">Delivery Information</p>
                            <p className="mb-2">Fragrance Care</p>
                            <p className="mb-2">Return & Exchange</p>
                            <p className="mb-0">FAQs</p>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="futer p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-5" style={{color: '#C11C84'}}>Discover</div>
                            <p className="mb-2">Scent Notes Guide</p>
                            <p className="mb-2">Fragrance Finder Quiz</p>
                            <p className="mb-2">The Perfume Club</p>
                            <p className="mb-2">Brands</p>
                            <p className="mb-0">Store Locator</p>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="futer1 p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-5" style={{color: '#C11C84'}}>STAY FRAGRANT</div>
                            <p className="mb-2" style={{opacity: '60%', fontFamily: 'Montserrat, sans-serif'}}>Join our community for 22% off your first order.</p>
                        </div>
                    </div>
                    <div className="copyright d-flex justify-content-center">
                        <p>&copy; 2026 Aeso. All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </motion.div>
        </>
    )
}