
import React from 'react'


import { Helmet } from 'react-helmet-async'






export default function Home() {
  
  
  return (
    <div >
       <Helmet>
        <title>Evan Eyan Export And Import</title>
      
      </Helmet>
       this is home
      
     
    </div>
  )
}
// import React, { useRef, useEffect } from 'react'
// import Hero from '../../components/hero/Hero'
// import Services from '../../components/services/Services'
// import HowAixzoWorks from '../../components/AixzoWorks/HowAixzoWorks'
// import FAQs from '../../components/quistion/FAQs'
// import { Helmet } from 'react-helmet-async'
// import LumusMouseFollowHero from '../../components/hero/LumusMouseFollowHero'



// export default function Home() {
//   const sectionRefs = useRef([]);
  
//   // 0 = light, 1 = dark
//   const sectionsData = [
//     { component: LumusMouseFollowHero, theme: 'light' },
//     { component: Services, theme: 'dark' },
//     { component: HowAixzoWorks, theme: 'light' },
//     { component: FAQs, theme: 'dark' },
//   ];

//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollPosition = window.scrollY + window.innerHeight / 2;

//       sectionRefs.current.forEach((section, index) => {
//         if (!section) return;
//         const top = section.offsetTop;
//         const height = section.offsetHeight;

//         if (scrollPosition >= top && scrollPosition < top + height) {
//           // Apply theme
//           if (sectionsData[index].theme === 'light') {
//             document.body.style.backgroundColor = '#708080';
//             document.body.style.color = '#000000';
//           } else {
//             // document.body.style.backgroundColor = '#111111';
//             document.body.style.background = "linear-gradient(145deg, #b0b3b3, #7d7f7f)";

//             document.body.style.color = '#fff';
//           }
//           document.body.style.transition = "background-color 0.9s ease, color 0.8s ease";
//         }
//       });
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div>
//       <Helmet>
//         <title>Aixzo | Home</title>
//       </Helmet>
      
           
//       {sectionsData.map((section, index) => {
//         const Component = section.component;
//         return (
//           <div
//             key={index}
//             ref={el => sectionRefs.current[index] = el}
//           >
//             <Component />
//           </div>
//         );
//       })}
      
//     </div>
//   )
// }
