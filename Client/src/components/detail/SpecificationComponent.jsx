import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { Percent, ChevronDown } from "lucide-react";

const SpecificationComponent = () => {
  return (
    <Accordion.Root
      className="grid grid-cols-1 gap-7 w-full"
      type="single"
    //   defaultValue="item-1"
      collapsible
    >
      <Accordion.Item
        value="item-1" // ✅ Important: matches defaultValue
        className="px-3 border border-white rounded-lg shadow bg-white transition-all duration-300 h-fit"
      >
        <h3 className="flex">
          <Accordion.Trigger className="flex flex-1 items-center justify-between text-start py-4 font-medium transition-all hover:underline underline-offset-8 [&[data-state=open]>svg]:rotate-180 text-secondry">
            <div className="w-full">
              <div className="flex flex-row justify-start items-center gap-3">
                <div className="text-lg font-bold text-secondary">
                  Engine Specifications
                </div>
              </div>
            </div>
            <ChevronDown className="transition-transform duration-200 h-4 w-4" />
          </Accordion.Trigger>
        </h3>

        <Accordion.Content className="AccordionContent overflow-hidden whitespace-pre-line text-sm">
          <div className="pb-4 pt-0 flex flex-col gap-3">
            <div className="flex flex-row justify-between gap-3 items-end">
              <div className="text-lg"> Displacement (L)</div>
              <div className="text-lg font-bold">1.5</div>
            </div>
          </div>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
};

export default SpecificationComponent;
