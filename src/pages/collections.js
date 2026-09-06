import Header from '../components/Header';
import OptimizedImage from '../components/OptimizedImage';
import Link from 'next/link';

export default function Collections() {
  return (
    <>
        <Header activePage="collections" />
      
        <div className="m container mt-4">
            <div className="row">
                <div className="col-md-12">
                    <div className="a">
                        <div id="carouselExampleDark" className="mingo carousel carousel-dark slide" data-bs-ride="carousel" data-bs-interval="3000">
                            <div className="carousel-inner">
                            <div className="min carousel-item active" data-bs-interval="3000" style={{position: 'relative'}}>
                                <OptimizedImage src="/02.jpeg" className="d-block w-100" alt="AESO Perfume 1" width={1200} height={400} priority />
                                <div class="pintu">
                                    <button>Coming Soon</button>
                                </div>
                            </div>
                            <div className="min carousel-item" data-bs-interval="3000" style={{position: 'relative'}}>
                                <OptimizedImage src="/03.jpeg" className="d-block w-100" alt="AESO Perfume 2" width={1200} height={400} />
                                <div class="aintu">
                                    <button>Coming Soon</button>
                                </div>
                            </div>
                            <div className="min carousel-item" data-bs-interval="3000" style={{position: 'relative'}}>
                                <OptimizedImage src="/04.jpeg" className="d-block w-100" alt="AESO Perfume 3" width={1200} height={400} />
                                <div class="bintu">
                                    <button>Coming Soon</button>
                                </div>
                            </div>
                            <div className="min carousel-item" data-bs-interval="3000" style={{position: 'relative'}}>
                                <OptimizedImage src="/05.jpeg" className="d-block w-100" alt="AESO Perfume 4" width={1200} height={400} />
                                <div class="cintu">
                                    <button>Coming Soon</button>
                                </div>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>    

        <div className="m1 container mt-5 mb-0">
            <div className="row">
                <div className="col-md-12">
                    <div className="b">
                        <span>Collections</span>
                        <p>Discover a scent made for you</p>
                    </div>
                </div>
            </div>
        </div>     

        <div className="love2 container mt-0 mb-5">
            <div className="row">
                <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/aeso1.jpeg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars1 mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                            </div>
                            <Link href="/details/aeso-rose" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                        </div>

                        <div className="boxi5">
                        <h3 className="text text-white fs-5 mx-3">AESO Rose</h3>
                        <div className="mx-3">PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 15,000</div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/aeso4.jpeg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars1 mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                            </div>
                            <Link href="/details/aeso-creamy" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                        </div>

                        <div className="box5">
                        <h3 className="text text-white fs-5 mx-3">AESO Creamy</h3>
                        <div className="mx-3" style={{ color: '#C2C2A9' }}>PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 11,000</div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/aeso2.jpeg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars1 mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                            </div>
                            <Link href="/details/aeso-gold" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                        </div>

                        <div className="box5">
                        <h3 className="text text-white fs-5 mx-3">Aeso Gold</h3>
                        <div className="mx-3" style={{ color: '#C2C2A9'}}>PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 12,000</div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/p3.jpg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars1 mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-regular fa-star"></i>
                            </div>
                            <Link href="/details/gold-fresh" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                        </div>

                        <div className="box5">
                        <h3 className="text text-white fs-5 mx-3">Gold Fresh</h3>
                        <div className="mx-3" style={{ color: '#C2C2A9'}}>PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 12,000</div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/aeso3.jpeg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars1 mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                            </div>
                            <Link href="/details/aeso-brown-black" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                        </div>

                        <div className="box5">
                        <h3 className="text text-white fs-5 mx-3">Aeso Brown Black</h3>
                        <div className="mx-3" style={{ color: '#C2C2A9'}}>PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 16,000</div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/e10.jpg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars1 mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-regular fa-star"></i>
                            </div>
                            <Link href="/details/farmasi-cheer" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                        </div>

                        <div className="box5">
                        <h3 className="text text-white fs-5 mx-3">Farmasi Cheer</h3>
                        <div className="mx-3" style={{ color: '#C2C2A9'}}>PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 9,999</div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/p2.jpg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars1 mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                            </div>
                            <Link href="/details/chanel" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                        </div>

                        <div className="box5">
                        <h3 className="text text-white fs-5 mx-3">Chanel</h3>
                        <div className="mx-3" style={{ color: '#C2C2A9'}}>PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 11,000</div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/p0.jpg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars1 mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                            </div>
                            <Link href="/details/wonder-rose" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                        </div>

                        <div className="box5">
                        <h3 className="text text-white fs-5 mx-3">Wonder Rose</h3>
                        <div className="mx-3" style={{ color: '#C2C2A9'}}>PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 20,000</div>
                        </div>
                    </div>
                </div>

                 <div className="col-md-4">
                    <div className="box1 mt-5 rounded-top">
                        <div className="box2">
                        <OptimizedImage src="/p4.jpg" className="rounded-top" alt="di Gioia perfume" width={400} height={300} />
                        </div>

                        <div className="box4">
                            <div className="stars1 mx-3 mt-1">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-regular fa-star"></i>
                            </div>
                            <Link href="/details/honeymoon-gold" className="btn btn-outline-primary mx-3 fs-6 mt-3" style={{fontFamily: 'Kameron'}}>Visit</Link>
                        </div>

                        <div className="box5">
                        <h3 className="text text-white fs-5 mx-3">Honeymoon Gold</h3>
                        <div className="mx-3" style={{ color: '#C2C2A9'}}>PERFUME SPRAY</div>
                        </div>
                        
                        <div className="box3">
                        <div className="mx-3 my-1 fw-bold mb-2">Rs. 13,000</div>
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
  );
}