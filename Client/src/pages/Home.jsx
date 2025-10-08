import React from "react";
import BannerSlider from "../components/home/BannerSlider";
import WhySaleh from "../components/home/WhySaleh";
import CarBrandSlider from "../components/common/CarBrandSlider";
import CarListing from "../components/common/carCard/CarListing"
import FinancingSection from "../components/home/FinanceSection";
import FinancingBrandsSlider from "../components/common/FinanceBrandSlider";
import CustomerSlider from "../components/common/CustomerSlider";

const Home = () => {
  return (
    <>
      <BannerSlider />
      <WhySaleh />
      <CarBrandSlider />
      <CarListing />
      <FinancingSection/>
      <FinancingBrandsSlider/>
      <CustomerSlider/>

    </>
  );
};

export default Home;
