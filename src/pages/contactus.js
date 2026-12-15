import Header from '../components/Header';
import OptimizedImage from '../components/SkeletonImage';
import Swal from 'sweetalert2';
import {motion} from 'motion/react';

export default function contactus() {

  const handleBuyClick = (e) => {
    // 1. Prevent the page from reloading
    e.preventDefault(); 

    Swal.fire({
      title: 'Submitted Successfully',
      text: 'We will reach you soon',
      icon: 'success',
      background: '#123524',
      color: '#F0E4E3',
      confirmButtonColor: '#d33',
      confirmButtonText: 'Okay',
      showClass: {
        popup: 'animate__animated animate__fadeInDown'
      }
    })

    // Reset the form after submission
    e.target.reset();
  }

  return (
    <>
      <Header activePage="contactus" />

      <motion.div
      initial={{ opacity: 0, y: 130 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
      className='uy container mt-4'>
        <div className='row'>
          <div className='col-md-12'>
            <div className='uy1'>
              <div className='uy2'>
                <motion.div 
                initial={{ opacity: 0, x: -130 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                className='uy3 mt-2'>Contact<span> AESO</span></motion.div>
                <motion.p
                initial={{ opacity: 0, x: 130 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
                className='mt-2'>We'd love to hear from you.</motion.p>
              </div>
              <hr style={{color: 'white'}}/>

              <div className='row'>
                <div className='col-md-6'>
                  <motion.div 
                  initial={{ opacity: 0, x: -130 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                  className='uy4 p-5'>
                    <div className='uy5'>GET IN TOUCH</div>
                    <div className='uy8 mt-4'>E-mail: mallame1@gmail.com</div>
                    <div className='uy8 mt-2'>Phone no: 9864044767</div>
                    <div className='uy8 mt-2'>Location: New Baneshwor, Kathmandu</div>
                    <div className='uy8 mt-2'>Follow us on</div>
                    <div className='uy9 mt-2'>
                    <img src='logo/facebook-2020-1-1.svg' alt=''/>
                    <img src='logo/instagram-2016-5 (1).svg' alt=''/>
                    </div>
                  </motion.div>
                </div>

                <div className='col-md-6'>
                  <motion.div
                  initial={{ opacity: 0, x: 130 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
                  className='yu'>
                    <form className='yu p-5'  onSubmit={handleBuyClick}>
                      <div className='mess mb-4'>SEND A MESSAGE</div>

                      <div className='yu1 mt-3'>
                        <label htmlFor="name" className="label-style">Name</label>
                        <input id="name" type="text" className='yu2' placeholder='Enter your Name' required/>
                      </div>

                      <div className='yu1 mt-3'>
                        <label htmlFor="email" className="label-style">Email</label>
                        <input id="email" type="email" className='yu2' placeholder='Enter your E-mail' required/>
                      </div>

                      <div className="field mt-3">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" name="message" className="yu2" placeholder="Tell us about you" rows="3" required></textarea>
                      </div>
                      
                      <div className='ii'>
                      <button type="submit" className="mt-4 p-2">Submit</button>
                      </div>
                    </form>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
      initial={{ opacity: 0, y: 130 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
      className="hj container">
        <div className='row'>
          <div className='col-md-12'>
            <div className='hj1'>
              <iframe className='mt-5' src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1003.3392195983637!2d85.33013885721057!3d27.689920535407932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2snp!4v1787050763004!5m2!1sen!2snp" width="100%" height="350" style={{border: '0', borderRadius: '5px', boxShadow: '0 0 5px #F0E4E3'}} allowfullscreen="" loading="eager" referrerpolicy="strict-origin-when-cross-origin"></iframe>            </div>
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
  );
}
