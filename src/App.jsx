import React from 'react';
import LawnCare from './LawnCare';

const App = () => {
  // const [scrollLocation, setScrollLocation] = useState(window.scrollY)
  // const [navBarVisibility, setNavBarVisibility] = useState(true)

  //   const handleNavigation = useCallback(
  //   e => {
  //     const window = e.currentTarget;
  //     if (scrollLocation > window.scrollY) {
  //       setNavBarVisibility(true);
  //       // console.log("scrolling up");
  //     } else if (scrollLocation < window.scrollY) {
  //       setNavBarVisibility(false);
  //       // console.log("scrolling down");
  //     }
  //     // if (scrollLocation === 0 ) {
  //     //   setNavBarVisibility(true);
  //     //   console.log("HHHHHH", scrollLocation)
  //     // }
  //     setScrollLocation(window.scrollY);
  //   }, [scrollLocation]
  // );

  // useEffect(() => {
  //   setScrollLocation(window.scrollY)
  //   window.addEventListener("scroll", handleNavigation);

  //   return () => {
  //     window.removeEventListener("scroll", handleNavigation);
  //   };
  // }, [handleNavigation]);

  return (
    <>
      <LawnCare />
    </>
  );
};

export default App;
