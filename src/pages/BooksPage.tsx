import { useEffect } from "react";
import BooksSection from "@/components/BooksSection";
import DirectPaymentSection from "@/components/DirectPaymentSection";

const BooksPage = () => {
  useEffect(() => {
    document.title = "Books & Publications — Syed Imon Rizvi | Gumroad & Direct Delivery";
  }, []);

  return (
    <>
      <BooksSection />
      <DirectPaymentSection />
    </>
  );
};

export default BooksPage;
