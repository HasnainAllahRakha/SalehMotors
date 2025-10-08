import * as React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { useTranslation } from "react-i18next";
import { Percent, ChevronDown } from "lucide-react";

const ServiceDiscountComponent = () => {
  const { t } = useTranslation("service");

  // Translation paths for both discounts
  const discounts = [
    {
      value: "item-1",
      percent: 32,
      title: t("discounts.petromin.title"),
      description: t("discounts.petromin.description"),
      services: t("discounts.petromin.services", { returnObjects: true }),
    },
    {
      value: "item-2",
      percent: 35,
      title: t("discounts.threeS.title"),
      description: t("discounts.threeS.description"),
      services: t("discounts.threeS.services", { returnObjects: true }),
      freeCheckServicesTitle: t("discounts.threeS.freeCheckServicesTitle"),
      freeCheckServices: t("discounts.threeS.freeCheckServices", {
        returnObjects: true,
      }),
    },
  ];

  return (
    <div className="w-full flex flex-col gap-7">
      <Accordion.Root
        className="w-full flex flex-col gap-7"
        type="single"
        // defaultValue="item-1"
        collapsible
      >
        {discounts.map((d, idx) => (
          <Accordion.Item
            key={d.value}
            className="px-3 rounded-lg shadow bg-white transition-all duration-300 h-fit group w-full"
            aria-valuetext={idx % 2 === 0 ? "odd" : "even"}
            value={d.value}
          >
            <h3 className="flex">
              <Accordion.Trigger className="flex flex-1 items-center justify-between text-start py-4 font-medium transition-all hover:underline underline-offset-8 [&[data-state=open]>svg]:rotate-180 hover:text-primary [&[data-state=open]>div]:text-primary">
                <div className="w-full">
                  <div className="flex items-center gap-3">
                    <div className="px-3 py-1 flex flex-row items-center gap-1 shadow-lg border rounded-lg group-aria-[valuetext=odd]:border-primary group-aria-[valuetext=odd]:text-primary group-aria-[valuetext=odd]:bg-primary/25 group-aria-[valuetext=even]:bg-secondry/25">
                      <span className="text-2xl font-bold">{d.percent}</span>
                      <span className="p-1 group-aria-[valuetext=odd]:text-primary border group-aria-[valuetext=odd]:border-primary rounded-full bg-white">
                        <Percent />
                      </span>
                    </div>
                    <div className="line-clamp-1">{d.title}</div>
                  </div>
                </div>
                <ChevronDown className="transition-transform duration-200" />
              </Accordion.Trigger>
            </h3>

            <Accordion.Content className="AccordionContent overflow-hidden whitespace-pre-line text-sm">
              <div className="pb-4 pt-0">
                <div className="text-justify whitespace-pre-line">
                  <div className="text-justify colorized-lists no-tailwind">
                    <div className="mb-4">
                      <strong>
                        <span>{d.description}</span>
                      </strong>
                    </div>
                    <ul className="list-disc list-outside ps-5 marker:text-primary">
                      {d.services.map((service, i) => (
                        <li key={i}>{service}</li>
                      ))}
                    </ul>
                    {d.freeCheckServicesTitle && (
                      <>
                        <div className="mb-4 mt-4">
                          <strong>
                            <span>{d.freeCheckServicesTitle}</span>
                          </strong>
                        </div>
                        <ul className="list-disc list-outside ps-5 marker:text-primary">
                          {d.freeCheckServices.map((service, i) => (
                            <li key={i}>{service}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
};

export default ServiceDiscountComponent;
