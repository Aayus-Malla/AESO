import 'bootstrap/dist/css/bootstrap.min.css';
import "@/styles/globals.css";
import { useEffect, useState } from "react";
import { useRouter } from 'next/router'; // 1. Import useRouter
import Script from 'next/script';

export default function App({ Component, pageProps }) {
  const router = useRouter(); // 2. Initialize router

  useEffect(() => {
    // For Image Slider
    // This code now runs every time the URL changes because of [router.asPath]
    import("bootstrap/dist/js/bootstrap.bundle.min.js").then((bs) => {
      try {
        // Use a small timeout to ensure the new page has finished rendering
        setTimeout(() => {
          const CarouselCtor = (window.bootstrap && window.bootstrap.Carousel) || (bs && bs.Carousel);
          if (!CarouselCtor) return;

          const nodes = document.querySelectorAll('.carousel, [data-bs-ride="carousel"]');
          nodes.forEach((el) => {
            // If it's already initialized, just make sure it's cycling
            if (el._bsCarousel) {
               el._bsCarousel.cycle();
               return;
            }
            
            const intervalAttr = el.getAttribute('data-bs-interval');
            const interval = intervalAttr ? parseInt(intervalAttr, 10) : 4000;
            
            el._bsCarousel = new CarouselCtor(el, { 
              interval, 
              ride: el.getAttribute('data-bs-ride') || 'carousel' 
            });
            el._bsCarousel.cycle(); // Force start
          });
        }, 100); 
      } catch (e) {
        console.error("Bootstrap init error", e);
      }
    });
  }, [router.asPath]); // 3. Add router.asPath here
  // To slide here only

  //Page smooth
  // Simple route-change visual transition
  const [isRouting, setIsRouting] = useState(false);
  useEffect(() => {
    const handleStart = () => setIsRouting(true);
    const handleComplete = () => setIsRouting(false);
    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleComplete);
    return () => {
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('routeChangeError', handleComplete);
    };
  }, [router.events]);
  // To here

  return (
    <>
     <Script 
        src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.0/jquery.min.js" 
        strategy="beforeInteractive" 
      />
      <Script 
        src="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js" 
        strategy="afterInteractive" 
      />
      <div className={isRouting ? 'page-transition page-transition--running' : 'page-transition'}>
      <Component {...pageProps} />
    </div>
    </>
  );
}