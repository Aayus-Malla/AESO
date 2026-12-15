import { useRouter } from 'next/router';
import Header from "../../components/Header";
import {perfumeData} from "../../data/perfumes";
import Swal from 'sweetalert2';
import SkeletonImage from "../../components/SkeletonImage";
import {motion} from 'motion/react';

export default function ProductDetailPage() {
  const router = useRouter();
  const { products } = router.query; 

  if (!router.isReady) {
    return <p>Loading...</p>;
  }

  const product = perfumeData[products];

  if (!product) {
    return <h1>Product Not Found</h1>;
  }

  // sweetalert2 has five-built icons which is success, error, warning, info and question.
  const handleBuyClick = () => {
  Swal.fire({
    title: 'Ordered Successfully',
    text: 'Your order has been successfully processed.',
    icon: 'success',
    background: '#123524',
    color: '#F0E4E3',
    confirmButtonColor: '#d33',
    confirmButtonText: 'Great!',
    showClass: {
      popup: 'animate__animated animate__fadeInDown'
    }
  });
  };

  return (
    <div>
      <Header />

        <div className="ni container">
          <div className="row">
            <div className="col-md-4">
              <div className="hj">
                <motion.button
                initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut', type: 'spring', stiffness: 200 }} viewport={{ once: false, amount: 0.1 }} 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.9, y: 1 }}
                  onClick={() => router.back()} 
                  className="btn btn-danger mt-5"
                >
                  ← Go Back
                </motion.button>
              </div>
            </div>
          </div>
        </div>

      <div className="n container mt-5">
        <div className="row">
          <div className="col-md-6">
            <motion.div 
            initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
            className="n-me">
              <SkeletonImage src={product.image} alt={product.title}  fill
              sizes="(max-width: 768px) 100vw, 50vw"
              priority/>
            </motion.div>
          </div>

          <div className="col-md-6 text-white">
            <motion.div
            initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
            className="n-me2">
              <h1 className="n-me3 fw-bold mt-3 mb-0">{product.title}</h1>
              <div className="no-no mt-3">{product.subtitle}</div>
              <h3 className="n-me4 mt-3">{product.price}</h3>
              <p className="mt-4" style={{ opacity: 0.8 }}>{product.description}</p>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.9, y: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="btn btn-outline-light mt-1 px-5 mb-4" onClick={handleBuyClick}>Order</motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
      initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
      className="love5 container mt-5 mb-1">
          <div className="footer">
              <div className="row">
                  <div className="col-md-3">
                      <div className="futer1 p-5" style={{color: '#F0EBE3'}}>
                          <div className="help mb-3 fs-5" style={{color: '#C11C84'}}>Our Essence</div>
                          <p className="mb-2" style={{opacity: '60%', fontFamily: 'Montserrat, sans-serif'}}>Crafting memories through scent. We source the finest ingredients to bring you timeless elegance in every bottle.</p>
                          <div className="for-flex mt-4">
                          <SkeletonImage src="/logo/facebook-2020-1-1.svg" alt="insta logo" width={25} height={25} />
                          <SkeletonImage src="/logo/instagram-2016-5 (1).svg" alt="facebook logo" width={25} height={25} />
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
    </div>
  );
}