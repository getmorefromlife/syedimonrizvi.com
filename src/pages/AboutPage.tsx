import { useEffect } from "react";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";

const AboutPage = () => {
  useEffect(() => {
    document.title = "About & Credentials — Syed Imon Rizvi | Scholar, PMP® & Agile Leader";
  }, []);

  return (
    <>
      <AboutSection />
      <ServicesSection />
    </>
  );
};

export default AboutPage;
