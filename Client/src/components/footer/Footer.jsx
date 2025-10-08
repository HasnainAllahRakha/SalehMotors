import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Camera,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Newsletter from "./Newsletter";
import DownloadApp from "./DownloadApp";
import FooterSection from "./FooterSection";

export default function Footer() {
  const { t } = useTranslation();
  const socialIcons = [
    { Icon: Facebook, label: "Facebook" },
    { Icon: Twitter, label: "Twitter" },
    { Icon: Instagram, label: "Instagram" },
    { Icon: Linkedin, label: "LinkedIn" },
    { Icon: Youtube, label: "YouTube" },
    { Icon: Camera, label: "Snapchat" },
  ];

  // Define footer sections data
  const footerSections = [
    {
      title: t("footer.cars"),
      items: [
        { text: t("footer.cars"), href: "#" },
        { text: t("footer.offers"), href: "#" },
        { text: t("footer.discounts"), href: "#" },
        { text: t("footer.carSearch"), href: "#" },
      ],
    },
    {
      title: t("footer.orders"),
      items: [
        { text: t("footer.individualBuy"), href: "#" },
        { text: t("footer.companyBuy"), href: "#" },
        { text: t("footer.serviceBuy"), href: "#" },
      ],
    },
    {
      title: t("footer.aboutCompany"),
      items: [
        { text: t("footer.aboutUs"), href: "#" },
        { text: t("footer.services"), href: "#" },
        { text: t("footer.whySaleh"), href: "#" },
        { text: t("footer.blogs"), href: "#" },
      ],
    },
    {
      title: t("footer.contactUs"),
      items: [
        { text: t("footer.branches"), href: "#" },
        { text: t("footer.contactUs"), href: "#" },
        { text: t("footer.faqs"), href: "#" },
        { text: t("footer.joinUs"), href: "#" },
      ],
    },
    {
      title: t("footer.termsAndConditions"),
      items: [
        { text: t("footer.termsConditions"), href: "#" },
        { text: t("footer.privacy"), href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-[#141718] text-white">
      {/* Main Footer Content */}
      {/* Large screens - all in one row */}
      <div className="container flex flex-col gap-11 mx-auto lg:grid-cols-5 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-3 gap-y-11 xl:grid-cols-8">
          {/* Render all footer sections */}
          {footerSections.map((section, index) => (
            <FooterSection
              key={index}
              title={section.title}
              items={section.items}
            />
          ))}

          {/* Download App Section */}
          <DownloadApp />

          {/* Newsletter Section */}
          <div className="col-span-2">
            <Newsletter />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-[#484B4E]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex items-center gap-1.5">
                <Link to="/" className="flex items-center gap-1.5">
                  <img
                    src="/logowhite.svg"
                    alt="Saleh Cars Group Logo"
                    className="h-10 w-auto"
                  />
                  <img
                    src="/logotextwhite.svg"
                    alt="Saleh Cars Group Text"
                    className="h-6 w-auto"
                  />
                </Link>
              </div>
            </div>
            <div className="">
              {" "}
              {t("footer.copyright")}
            </div>
            <div className="flex space-x-2 py-4">
              {socialIcons.map(({ Icon, label }, index) => (
                <div key={index} className="relative group">
                  <button className="bg-[#2B2E2F] border border-[#E2E8F0] hover:bg-white hover:border-[#E2E8F0] rounded-full p-2 transition-colors">
                    <Icon className="h-6 w-6 text-[#B6BABD] group-hover:text-black transition-colors" />
                  </button>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block bg-white shadow p-1 text-sm rounded whitespace-nowrap text-black">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
