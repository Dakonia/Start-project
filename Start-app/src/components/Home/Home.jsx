import { useEffect, useState } from "react";
import HomeTop from "./Top-home";
import HomeMid from "./Mid-home";
import HomeBot from "./Bot-home";

function Home() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      if (window.innerWidth < 768) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };

    checkMobile(); // проверить при загрузке
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (isMobile) {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "40px",
        textAlign: "center",
        padding: "20px",
        color: "white",
        
      }}>
        📱 Мобильная версия пока в разработке.  
        Попробуйте открыть сайт с компьютера.
      </div>
    );
  }

  return (
    <>
      <HomeTop />
      <HomeMid />
      <HomeBot />
    </>
  );
}

export default Home;
