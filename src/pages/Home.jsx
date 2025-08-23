import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
export default function Home() {
  gsap.registerPlugin(useGSAP);

  const container = useRef();

  const bannerRef = useRef(null);
  const highlightRef = useRef(null);
  const highlightTween = useRef();

  const { contextSafe } = useGSAP(() => {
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

    // highlight hover animation
    highlightTween.current = gsap.to(highlightRef.current, {paused: true, reversed: true, y: -10, duration: 0.2});
  }, { scope: container})

  const playHighlight = contextSafe(() => {
     highlightTween.current[highlightTween.current.reversed() ? "play" : "reverse"]();
    //highlightTween.current.play();
  });

  return (
    <>
      <div ref={container} className="bg-white">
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
      </div>
    </>
  );

}