import React from "react";
import { ChevronRight, Heart, GitCompareArrows, Printer } from "lucide-react";
import ImageSection from "./ImageSection";
import SpecificationComponent from "./SpecificationComponent";

const DetailSectionComponent = () => {
  return (
    <div className="container flex flex-col gap-11 py-11">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-11">
        <div className="flex flex-col gap-7">
          <nav aria-label="breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 break-words text-sm sm:gap-2.5">
              <li className="inline-flex items-center gap-1.5 font-semibold">
                <div className="transition-all duration-500">
                  <a>Cars</a>
                </div>
              </li>
              <li className="[&>svg]:size-3.5">
                <ChevronRight />
              </li>
              <li className="inline-flex items-center gap-1.5 font-semibold">
                <div className="transition-all duration-500">
                  <a>Gac</a>
                </div>
              </li>
              <li className="[&>svg]:size-3.5">
                <ChevronRight />
              </li>
              <li className="inline-flex items-center gap-1.5 font-semibold">
                <span className="text-secondary">
                  GAC GS3 EMZOOM SPORT PLUS
                </span>
              </li>
            </ol>
          </nav>
          <h1 className="font-bold text-4xl sm:text-5xl text-primary leading-[4rem]">
            GAC GS3 EMZOOM SPORT PLUS 2025
          </h1>
          <div className="flex flex-row flex-wrap items-center justify-between gap-1">
            <div className="flex flex-row flex-wrap items-end gap-1">
              <span>
                <span>
                  <img src="./Detail/Star.svg" />
                </span>
              </span>
              <span>
                <span>
                  <img src="./Detail/Star.svg" />
                </span>
              </span>
              <span>
                <span>
                  <img src="./Detail/Star.svg" />
                </span>
              </span>
              <span>
                <span>
                  <img src="./Detail/Star.svg" />
                </span>
              </span>
              <span>
                <span>
                  <img src="./Detail/Star.svg" />
                </span>
              </span>
              <div className="font-bold text-nowrap">&#40;reviews&#41;</div>
            </div>
            <button className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all duration-500 h-10 w-10 rounded-full">
              <Heart className="text-primary" />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex flex-row flex-wrap gap-x-7 gap-y-1">
              <div className="flex gap-1.5 text-lg line-through text-primary/70">
                before
                <div className="flex flex-row gap-1.5">
                  <div className="ordinal slashed-zero tabular-nums tracking-wide font-semibold lining-nums">
                    71,000
                  </div>
                  <div>SAR</div>
                </div>
              </div>
              <div className="text-xl">
                <div className="flex flex-row gap-1.5">
                  <div className="ordinal slashed-zero tabular-nums tracking-wide font-semibold lining-nums">
                    70,500
                  </div>
                  <div>SAR</div>
                </div>
              </div>
            </div>
            <div className="flex flex-row flex-wrap items-end gap-2.5">
              <div className="text-secondry text-2xl">
                <div className="flex flex-row gap-1.5">
                  <div className="ordinal slashed-zero tabular-nums tracking-wide font-semibold lining-nums">
                    81,075
                  </div>
                  <div>SAR</div>
                </div>
              </div>
              <div className="text-primary text-nowrap">
                <div className=" text-nowrap">&#40;After Vat&#41;</div>
              </div>
              <div className="text-primary text-nowrap"></div>
            </div>
          </div>
          <div className="flex flex-row flex-wrap gap-3">
            <button className="inline-flex items-center justify-center whitespace-nowrap font-medium transition-all duration-500 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md h-11 rounded-md px-5 text-md gap-2">
              <span className="text-white">Buy</span>
            </button>

            <button className="inline-flex items-center justify-center whitespace-nowrap font-medium transition-all duration-500 bg-secondry text-white hover:bg-secondry/90 shadow-md h-11 rounded-md px-5 text-md gap-2">
              <span>Compare</span>
              <GitCompareArrows />
            </button>
            <div className="break-all line-clamp-1">
              <button className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all duration-500 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md rounded-md h-11 w-11">
                <Printer className="text-white" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-7">
            <div className="break-all line-clamp-1">
              <div className="p-3 min-w-32 flex flex-col gap-1 justify-center items-center border border-primary rounded-lg shadow bg-white">
                <div>
                  <img
                    width={25}
                    height={25}
                    src="/Card/TransmissionIcon.svg"
                  />
                </div>
                <div className="text-nowrap whitespace-normal">Automatic</div>
              </div>
            </div>
            <div className="break-all line-clamp-1">
              <div className="p-3 min-w-32 flex flex-col gap-1 justify-center items-center border border-primary rounded-lg shadow bg-white">
                <div>
                  <img width={33} height={33} src="/Card/EngineIcon.svg" />
                </div>
                <div className="text-nowrap whitespace-normal">2L</div>
              </div>
            </div>
            <div className="break-all line-clamp-1">
              <div className="p-3 min-w-32 flex flex-col gap-1 justify-center items-center border border-primary rounded-lg shadow bg-white">
                <div>
                  <img width={25} height={25} src="/Card/FuelIcon.svg" />
                </div>
                <div className="text-nowrap whitespace-normal">18 liters</div>
              </div>
            </div>
            <div className="break-all line-clamp-1">
              <div className="p-3 min-w-32 flex flex-col gap-1 justify-center items-center border border-primary rounded-lg shadow bg-white">
                <div>
                  <img width={25} height={25} src="/Card/TyreIcon.svg" />
                </div>
                <div className="text-nowrap whitespace-normal">15.1 km/l</div>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <img
            className="w-full h-auto rounded-lg"
            src="./Detail/CarImageLarge.webp"
          />
        </div>
        <div className="flex flex-col gap-1.5 items-end"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-11">
        <div className="flex flex-col gap-7">
          <p className="font-bold text-3xl sm:text-4xl text-primary">
            Special Specifications
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            <div className="p-2 flex flex-col gap-1 justify-between items-center text-sm text-center border border-primary rounded-lg shadow bg-white">
              <div>Transmission Paddle</div>
              <div className="text-primary">Front-wheel Drive</div>
            </div>
            <div className="p-2 flex flex-col gap-1 justify-between items-center text-sm text-center border border-primary rounded-lg shadow bg-white">
              <div>Transmission Paddle</div>
              <div className="text-primary">Front-wheel Drive</div>
            </div>
            <div className="p-2 flex flex-col gap-1 justify-between items-center text-sm text-center border border-primary rounded-lg shadow bg-white">
              <div>Transmission Paddle</div>
              <div className="text-primary">Front-wheel Drive</div>
            </div>
            <div className="p-2 flex flex-col gap-1 justify-between items-center text-sm text-center border border-primary rounded-lg shadow bg-white">
              <div>Transmission Paddle</div>
              <div className="text-primary">Front-wheel Drive</div>
            </div>
            <div className="p-2 flex flex-col gap-1 justify-between items-center text-sm text-center border border-primary rounded-lg shadow bg-white">
              <div>Transmission Paddle</div>
              <div className="text-primary">Front-wheel Drive</div>
            </div>
            <div className="p-2 flex flex-col gap-1 justify-between items-center text-sm text-center border border-primary rounded-lg shadow bg-white">
              <div>Transmission Paddle</div>
              <div className="text-primary">Front-wheel Drive</div>
            </div>
            <div className="p-2 flex flex-col gap-1 justify-between items-center text-sm text-center border border-primary rounded-lg shadow bg-white">
              <div>Transmission Paddle</div>
              <div className="text-primary">Front-wheel Drive</div>
            </div>
          </div>
        </div>
        <div className="md:mt-[4.3rem]">
          <img
            className="w-full h-auto rounded-lg object-contain"
            src="./Detail/CarFront.png"
          />
        </div>
        <div className="flex flex-col gap-7 col-span-1 md:col-span-2 xl:col-span-1">
          <div>
            <div className="font-bold text-sm text-primary ">Details of</div>
            <div className="text-4xl sm:text-5xl text-secondry">Car</div>
          </div>
          <div className="text-justify">
            <div className="text-justify colorized-lists no-tailwind">
              <p>10.25 inch display</p>
              <p>15W wireless phone charger</p>
              <p>Leather seats</p>
              <p>Front seat cooling</p>
              <p>Multi-color ambient interior lighting</p>
              <p>Engine start button</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-7">
        <div className="flex flex-col gap-7">
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <div className="font-bold text-sm text-primary">Colors</div>
              <div className="text-4xl sm:text-5xl text-secondry">
                Choose Car Color
              </div>
            </div>
            <div className="flex flex-wrap flex-row gap-11">
              <div className="p-6 rtl:-scale-x-100 shadow rounded-full border-2 aria-checked:border-primary aria-checked:outline-4 aria-checked:outline-double aria-checked:outline-secondary cursor-pointer"></div>
              <div className="p-6 rtl:-scale-x-100 shadow rounded-full border-2 aria-checked:border-primary aria-checked:outline-4 aria-checked:outline-double aria-checked:outline-secondary cursor-pointer"></div>
            </div>
          </div>

          <div className="text-justify colorized-lists no-tailwind"> hello</div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="flex flex-col gap-2 p-3 rounded-md shadow bg-white">
              <h4 className="font-bold text-2xl text-primary text-center">
                Inside Images
              </h4>
              <ImageSection />
            </div>

            <div className="flex flex-col gap-2 p-3 rounded-md shadow bg-white">
              <h4 className="font-bold text-2xl text-primary text-center">
                Outside Images
              </h4>
              <ImageSection />
            </div>
          </div>
          <div className="flex flex-col gap-7">
            <div className="flex flex-wrap justify-between gap-3">
              <h3 className="font-bold text-3xl text-primary">
                Watch the video for more details
              </h3>
            </div>
            <iframe
              className="w-full h-[240px] sm:h-96 md:h-[500px] lg:h-[600px] border-2 shadow-white shadow-md rounded-lg"
              src="https://www.youtube.com/embed/_i5N-lD2VpQ"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            ></iframe>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-11">
            <div className="flex flex-col gap-7 items-center w-full">
              <p className="font-bold text-3xl sm:text-4xl text-primary">
                Specifications
              </p>
              <SpecificationComponent />
            </div>
            <div className="flex flex-col gap-7 items-center">

                <p className="font-bold text-3xl sm:text-4xl text-primary">
                Features
              </p>
              <SpecificationComponent />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailSectionComponent;
