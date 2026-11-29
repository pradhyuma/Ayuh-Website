import LocomotiveScroll from 'locomotive-scroll';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const   
 locoScroll = new LocomotiveScroll({
  el: document.querySelector('html'),   

  smooth: true,
  // ... other options
});


