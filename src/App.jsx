// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useRef } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import Home from "./pages/Home";
// import About from "./pages/About";
// import Projects from "./pages/Projects";

export default function App() {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
  const scrollWrapper = useRef();
  const scrollContent = useRef();
  useGSAP(() => {
    ScrollSmoother.create({
      wrapper: scrollWrapper.current,
      content: scrollContent.current,
      smooth: 2, 
      effects: true
    });

  })
  return (
    <div ref={scrollWrapper}>
      <div ref={scrollContent}>
    <BrowserRouter>
    <div className="w-full fixed z-10 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <nav className="p-4 text-blue-950 font-bold flex gap-4 justify-between items-center">
          <img src="/src/assets/omni_logo.png" alt="" width='200px' height='100px'/>
          <div className="flex gap-8">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/projects">Projects</Link>
          </div>
        </nav>
      </div>
    </div>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} /> */}
      </Routes>
    </BrowserRouter>
    </div>
    </div>
  );
}

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
