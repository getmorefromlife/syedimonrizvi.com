import { useEffect } from "react";
import ContactSection from "@/components/ContactSection";
import DirectPaymentSection from "@/components/DirectPaymentSection";

const ContactPage = () => {
  useEffect(() => {
    document.title = "Invite & Inquire — Syed Imon Rizvi | Speaking, Training & Books";
  }, []);

  return (
    <>
      <ContactSection />
      <DirectPaymentSection />
    </>
  );
};

export default ContactPage;
