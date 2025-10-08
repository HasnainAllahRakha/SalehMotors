import React from "react";
import ServiceBanner from "../components/service/ServiceBanner";
import WarrantyComponent from "../components/service/WarrantyComponent";
import StudyComponent from "../components/service/StudyComponent";
import RoadSupportComponent from "../components/service/RoadSupportComponent";
import ThermalCouponComponent from "../components/service/ThermalCouponComponent";
import PriceComponent from "../components/service/PriceComponent";


import BannerComponent from "../components/detail/BannerComponent";
import DetailSectionComponent from "../components/detail/DetailSectionComponent";
const ServicePage = () => {
  return (
    <div>
      {/* <BannerComponent/>
      <DetailSectionComponent/> */}
      <ServiceBanner />
      <WarrantyComponent/>
      <StudyComponent/>
      <RoadSupportComponent/>
      <ThermalCouponComponent/>
      <PriceComponent/>
    </div>
  );
};

export default ServicePage;
