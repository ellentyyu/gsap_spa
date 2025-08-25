import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { ScrollSmoother } from "gsap/ScrollSmoother";

export default function Home() {
  gsap.registerPlugin(useGSAP, DrawSVGPlugin, ScrollTrigger);

  // const container = useRef();
  // const scrollWrapper = useRef();
  // const scrollContent = useRef();
  

  const bannerRef = useRef(null);
  const highlightRef = useRef(null);
  const highlightTween = useRef();
  const holeRef = useRef(null);
  const eyeRef = useRef(null);
  const eyeTimeline = useRef(null);
  const shadowRef = useRef(null);

  const { contextSafe } = useGSAP(() => {
    // ScrollSmoother.create({
    //   wrapper: scrollWrapper.current,
    //   content: scrollContent.current,
    //   smooth: 2, 
    //   effects: true
    // });

    // timeline 動畫
    const timeline = gsap.timeline({defaults: { opacity: 0, ease: "back.out"}});
      timeline
      .from(bannerRef.current, 
        {
          x: 200, 
          duration: 1,
          ease: "power3.out",
        },
      )
      .from('.banner_h2', { x: -80, duration: 1}, '<+0.3')
      .from('.banner_p', { y: 50 }, '-=0.2')
      .from('.banner_btn', { y: 100 }, '-=0.4')
      .from('.ai_h2', {x: -30})

    // highlight hover animation
    highlightTween.current = gsap.to(highlightRef.current, {paused: true, reversed: true, y: -10, duration: 0.2});
    gsap.from('.draw', {
      drawSVG: "0%",
      ease: "expo.out",
      duration: 99,
      scrollTrigger: {
        trigger: '.heading',
        start: "top 30%",
        end: "+=600",
        scrub: true,
        pin: '.pin',
        pinSpacing: false,
        // markers: true, // markers are here!
      }
    });

    gsap.set(eyeRef.current, {opacity: 0})
    eyeTimeline.current = gsap.timeline({
      repeat: -1,
      yoyo: true,
      repeatDelay: 0.3,
      paused: true
    });

    eyeTimeline.current
      .from(holeRef.current, {scale:0, repeat: 1, yoyo:true, duration: 0.8})
      .set(eyeRef.current, {opacity: 1, y: 120}, '<')
      .fromTo(eyeRef.current,{y: 120, scaleY: 1.7}, {y: -175, scaleY: 1, duration: 0.8}, 0.4)
      .fromTo(eyeRef.current, {y:- 175} ,{y: -5, ease:"power1.in", duration: 0.8}, '>')
      .fromTo(eyeRef.current, {scaleY: 1, scaleX: 1}, {scaleY: 0.8, scaleX: 1.2, duration: 0.3, transformOrigin: '50% 100%', repeat: 1, yoyo: true})
      .to(shadowRef.current, {opacity: 1, duration: 0.4}, 0.7)
      .to(shadowRef.current, {scaleX: 0.7, ease:"power1.in"}, '>')
  })

  const playHighlight = contextSafe(() => {
     highlightTween.current[highlightTween.current.reversed() ? "play" : "reverse"]();
  });

  const togglePlay = contextSafe(() => {
    if (eyeTimeline.current.paused()) eyeTimeline.current.play();
    else eyeTimeline.current.pause();
  });

  return (
    <>
      <div>
        <div className="bg-white">
          <div className="relative flex items-end w-full h-[80vh] overflow-hidden bg-[#fcfcfc] banner_after">
            <img
              ref={bannerRef}
              src="/src/assets/banner-omni.png"
              alt="banner"
              className="absolute right-0 bottom-0 h-[125%] object-contain"
            />
            <div className="relative z-10 px-28 py-20">
              <h2 className="banner_h2 text-3xl/10 font-bold tracking-wide">
                Elevate Your Fleet <span ref={highlightRef} className="inline-block text-blue-500 highlight" onMouseEnter={playHighlight} onMouseLeave={playHighlight}>Safety and Efficiency</span> with Real-time <br />
                AI-Powered Video Telematics
              </h2>
              <p className="banner_p mt-4 text-xl">Industry-leading AI and GPS Telematics platform designed for fleet excellence.</p>
              <button className="banner_btn mt-12 px-4 py-2 bg-blue-600 text-white">
                Learn More with Demo
              </button>
            </div>
          </div>
          <section className="h-screen py-25">
            <div className="max-w-[1250px] mx-auto">
              <h2 className="ai_h2 mb-18 text-3xl/10 font-bold tracking-wide" onClick={togglePlay}>
                Why Invest in AI?
              </h2>
              <div className="flex justify-between">
                <div className="w-[45%]">
                  <div className="mb-15">
                    <h3 className="relative mb-5 pl-5 text-xl font-bold ai_title_before">Reduce Fleet Costs</h3>
                    <p className="text-lg">AI monitors dangerous driving behaviors and records videos that serve as valuable training materials for fleet education, helping to reduce training and liability costs.</p>
                  </div>
                  <div className="mb-15">
                    <h3 className="relative mb-5 pl-5 text-xl font-bold ai_title_before">Reduce Fleet Costs</h3>
                    <p className="text-lg">AI monitors dangerous driving behaviors and records videos that serve as valuable training materials for fleet education, helping to reduce training and liability costs.</p>
                  </div>
                  <div className="mb-15">
                    <h3 className="relative mb-5 pl-5 text-xl font-bold ai_title_before">Reduce Fleet Costs</h3>
                    <p className="text-lg">AI monitors dangerous driving behaviors and records videos that serve as valuable training materials for fleet education, helping to reduce training and liability costs.</p>
                  </div>
                  
                </div>

                <div className="w-[45%]">
                  <div className="relative demo">
                    <div ref={shadowRef} className="custom_shadow"></div>
                    <div ref={holeRef} className="hole"></div>
                    
                    <div className="relative hermanWrapper">
                      <img ref={eyeRef} className="herman" src="/src/assets/omnieyes_logo.svg" alt="" />
                    </div>
                  </div>
                </div>
                
              </div>
            </div>
          </section>
          <section className="py-40">
            <div className="heading">
              <div className="pin">
                <p className="relative font_unbounded text-[150px] text-center text-white">
                  <span className="clamp">Omni
                    <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 842.14 500">
                      <path className="draw" d="M336.2,130.05C261.69,118,16.52,122,20.65,244.29c4.17,123,484.3,299.8,734.57,108.37,244-186.65-337.91-311-546.54-268.47" fill="none" stroke="#8486aa" strokeMiterlimit="10" strokeWidth="8" />
                    </svg>
                  </span>
                  <span className="yt"> your rides</span>
                </p>
                {/* <p className="font_unbounded  text-9xl text-center">PROTECT YOUR TRIPS</p> */}
              </div>
            </div>
            <div className="images flex justify-between px-20">
              <img
                data-speed="clamp(1.8)"
                src="https://images.unsplash.com/photo-1543839482-a95d35fc5a77?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cm9hZHN8ZW58MHwxfDB8fHwy"
                alt=""
                width='300px'
                height='30vh'
                className="object-cover"
              />
              {/*https://images.unsplash.com/photo-1541945503710-82ad4425a126?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIyfHx8ZW58MHx8fHx8  */}
              <img
                data-speed="clamp(1.2)"
                src="https://images.unsplash.com/photo-1548087104-18ec394f3307?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fHRyYWZmaWN8ZW58MHwxfDB8fHwy"
                alt=""
                width='300px'
                height='30vh'
              />
              <img
                data-speed="clamp(1.6)"
                src="https://images.unsplash.com/photo-1533826418470-0cef7eb8bdaa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dHJhZmZpY3xlbnwwfDF8MHx8fDI%3D"
                alt=""
                width='300px'
                height='30vh'
              />
              <img
                data-speed="clamp(1.8)"
                src="https://images.unsplash.com/photo-1465925508512-1e7052bb62e6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHRyYWZmaWN8ZW58MHwxfDB8fHwy"
                alt=""
                width='300px'
                height='30vh'
              />
            </div>
            <div className="h-[800px]"></div>
          </section>
         
        </div>
      </div>
    </>
  );

}