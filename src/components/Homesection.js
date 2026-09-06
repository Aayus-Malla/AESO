import { useEffect } from 'react';
import OptimizedImage from './OptimizedImage';
import Link from 'next/link';
import Swal from 'sweetalert2';

export default function Homesection(){

    const handleBuyClick = () => {
    Swal.fire({
        title: 'Sorry🥲',
        text: 'Cant Access Now',
        icon: 'error',
        background: '#123524',
        color: '#F0E4E3',
        confirmButtonColor: '#d33',
        confirmButtonText: 'Okay',
        showClass: {
        popup: 'animate__animated animate__fadeInDown'
        }
    });
    };

    // ai made
    useEffect(() => {
        const initCarousel = () => {
            if (window.$ && typeof window.$(".owl-carousel").owlCarousel === 'function') {
                window.$(".owl-carousel.love").owlCarousel({
                    loop: true,
                    nav: true,
                    items: 1,
                });
                console.log("Carousel Initialized!");
            } else {
                setTimeout(initCarousel, 100);
            }
        };
        initCarousel();
    }, []); 
    // to upper part only

    return(
        <>
        <div className="mints container">
            <div className="row">
                <div className="col-md-4">
                    <div className="perfume mt-4">
                       <OptimizedImage src="/cover13.jpg" alt="perfume" className="w-100 d-block" width={600} height={448} priority />
                    </div>
                </div>
    
                <div className="col-md-4">
                    <div className="perfume1 mt-4">
                        <OptimizedImage src="/cover1.jpg" alt="perfume1" className="w-100 d-block" width={400} height={200} />
                    </div>
                    <div className="perfume2 mt-5">
                        <OptimizedImage src="/cover6.jpg" alt="perfume2" className="w-100 d-block" width={400} height={200} />
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="perfume3 mt-4">
                    <OptimizedImage src="/cover7.jpg" alt="perfume3" className="w-100 d-block" width={600} height={448} />
                    </div>
                </div>
            </div>
        </div>

        <div className="love container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <div className="owl-carousel love">
                        <div className="mimi">
                           <OptimizedImage src="/p2.jpg" alt="Featured perfume image 1" className="w-100 d-block" width={1200} height={338} />
                        </div>
    
                        <div className="mimi">
                           <OptimizedImage src="/p0.jpg" alt="Featured perfume image 2" className="w-100 d-block" width={1200} height={338} />
                        </div>
    
                        <div className="mimi">
                           <OptimizedImage src="/p3.jpg" alt="Featured perfume image 3" className="w-100 d-block" width={1200} height={338} />
                        </div>
    
                        <div className="mimi">
                           <OptimizedImage src="/p4.jpg" alt="Featured perfume image 4" className="w-100 d-block" width={1200} height={338} />
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="love1 container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <div className="show-text">
                        <h1 className="fw-light fs-2" style={{fontFamily: 'Source Code Pro, monospace'}}> <span>BESTSELLERS</span> OFFERS YOU'LL LOVE<br />OUR MOST LOVED</h1>
                    </div>
                </div>
            </div>
        </div>

        <div className="love2 container mt-2 mb-5">
            <div className="row">
                <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/e1.jpg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-regular fa-star"></i>
                            </div>
                            <Link href="/details/di-gioia" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                            
                        </div>

                        <div className="box5">
                        <h3 className="text text-white fs-5 mx-3">Di Gioia</h3>
                        <div className="mx-3">PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 5,000</div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/e12.jpg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-regular fa-star"></i>
                            </div>
                            <Link href="/details/unice" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                        </div>

                        <div className="box5">
                        <h3 className="text text-white fs-5 mx-3">Unice</h3>
                        <div className="mx-3" style={{ color: '#C2C2A9' }}>PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 10,000</div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/e5.jpg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                            </div>
                            <Link href="/details/aeso-red-rosy" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                        </div>

                        <div className="box5">
                        <h3 className="text text-white fs-5 mx-3">Aeso Red Rosy</h3>
                        <div className="mx-3" style={{ color: '#F2B9C1'}}>PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 12,000</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="love3 container mt-5 mb-5">
            <div className="row">
                <div className="col-md-12">
                    <div className="fashion-layout">  
                        <div className="fashion1-layout p-5">
                            <h2 style={{color: '#F0EBE3'}}>JOIN THOUSANDS WHO PERFUME SMARTER</h2>
                            <p style={{color: '#F0EBE3', opacity: '60%'}}>Access member prices. Earns points to spend. Unlock exclusive perks.</p>
                            <button className="p-2" onClick={handleBuyClick}>FIND OUT MORE</button>
                        </div>
                        
                        <div className="card-wrap">
                            <div className="membership-card">
                                <div className="card-text">
                                <span className="the">THE</span>
                                <span className="club-name">PERFUME<br/>CLUB</span>
                                </div>
                                <div className="card-footer">THE PERFUME SHOP</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="love4 container mt-5 mb-5">
            <div id="carouselId" className="carousel slide" data-bs-ride="carousel"  data-bs-interval="4000">
                <div className="carousel-inner" role="listbox">
                    <div className="lover carousel-item active">
                        <div className="row">
                        <div className="col-md-6">
                        <OptimizedImage src="/new2.jpg" className="w-100 d-block" alt="First slide" width={1200} height={350} />
                        </div>

                        <div className="col-md-6">
                            <div className="center">
                            <h4 className="fs-1">AESO WHITE MINT</h4>
                            <div className="best mt-2 fs-5" style={{fontFamily: 'Lora, serif'}}>A Memory in Every Spray</div>
                            <p className="fs-6 mt-3" style={{opacity: '60%', color: '#F0EBE3', fontFamily: 'Montserrat, sans-serif'}}>They might forget what you said, but they will never forget how you smelled. Our signature blend lingers in the air like a whispered secret. Elegant, bold, and timeless—make every moment an unforgettable one.</p>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <div className="row">
                        <div className="col-md-6">
                        <OptimizedImage src="/new.jpg" className="w-100 d-block" alt="First slide" width={1200} height={350} />
                        </div>

                        <div className="col-md-6">
                            <h4 className="fs-1">BLUE CHANEL</h4>
                            <div className="best mt-2 fs-5" style={{fontFamily: 'Lora, serif'}}>The Color of Freedom is Deep Blue</div>
                            <p className="fs-6 mt-3" style={{opacity: '60%', color: '#F0EBE3', fontFamily: 'Montserrat, sans-serif'}}>As the sun sets, a different energy emerges. Discover a scent that captures the mystery of the night. Intense, electric, and unexpected. With notes of ginger, sandalwood, and amber, its the ultimate accessory for the women who is never afraid of the dark.</p>
                        </div>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <div className="row">
                        <div className="col-md-6">
                        <OptimizedImage src="/new3.jpg" className="w-100 d-block" alt="First slide" width={1200} height={350} />
                        </div>

                        <div className="col-md-6">
                            <h4 className="fs-1">AESO BLACK</h4>
                            <div className="best mt-2 fs-5" style={{fontFamily: 'Lora, serif'}}>A Love Letter to Elegance</div>
                            <p className="fs-6 mt-3" style={{opacity: '60%', color: '#F0EBE3', fontFamily: 'Montserrat, sans-serif'}}>Some scents are meant to be remembered forever. This is a fragrance that captures the delicate essence of a morning garden in full blossom. Light, airy, and effortlessly sophisticated — its the final touch to your most cherished moments.</p>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="love5 container mt-5 mb-1">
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
        </div>
        </>
    )
}