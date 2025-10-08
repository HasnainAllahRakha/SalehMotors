import * as Slider from "@radix-ui/react-slider";
import React, { useEffect } from "react";
import { ListRestart } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function RadixSlider({
  mode = "price",                 // "price" | "year"
  label,
  unit = "",                      // e.g. "SAR" (for price), "" (for year)
  value,                          // number
  onChange,                       // (val:number) => void
  min, max, step,                 // used for price mode
  initial,                        // reset target; falls back to min/auto-min
  yearWindow = 25,                // years span for "year" mode (default 25)
  showReset = true,
}) {
    const { i18n, t } = useTranslation();
  const currentYear = new Date().getFullYear();
    const currentLang = i18n.language;

  // Dynamic bounds for year slider
  const yrMax = currentYear;
  const yrMin = currentYear - yearWindow;

  const effectiveMin  = mode === "year" ? yrMin  : min;
  const effectiveMax  = mode === "year" ? yrMax  : max;
  const effectiveStep = mode === "year" ? 1      : step;

    const dir = currentLang === "ar" ? "rtl" : "ltr";

  // Keep value within bounds if min/max shift (e.g., new year)
  useEffect(() => {
    if (typeof value !== "number") return;
    if (value < effectiveMin) onChange?.(effectiveMin);
    if (value > effectiveMax) onChange?.(effectiveMax);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveMin, effectiveMax]);

  const display =
    mode === "price"
      ? `${unit} ${Number(value ?? effectiveMin).toLocaleString()}`
      : `${value}`;

  return (
    <div className="w-full">
      {/* Header with live value + reset */}
      <div className="flex items-center justify-between">
        <h6 className="font-bold text-primary text-lg">
          {label}{" "}
          <span className="font-normal text-black">
            ({display})
          </span>
        </h6>
        {showReset && (
          <button
            type="button"
            aria-label={`Reset ${label}`}
            onClick={() =>
              onChange?.(
                typeof initial === "number" ? initial : (effectiveMin ?? 0)
              )
            }
            className="inline-flex items-center justify-center h-10 w-10 rounded-full hover:bg-[#E2E8F0] transition-colors"
          >
            <ListRestart className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Radix Slider */}
      <Slider.Root
        dir={dir}   
        min={effectiveMin}
        max={effectiveMax}
        step={effectiveStep}
        value={[value ?? effectiveMin]}
        onValueChange={(vals) => onChange?.(vals[0])}
        className="relative mt-3 h-6 w-full select-none touch-none flex items-center"
      >
        {/* Track */}
        <Slider.Track className="relative grow h-3 rounded-full bg-[#EAF2FB]">
          {/* Filled range */}
          <Slider.Range className="absolute h-3 rounded-full bg-[#BC2025]" />
        </Slider.Track>

        {/* Thumb */}
        <Slider.Thumb
          aria-label={label}
          className="block w-6 h-6 rounded-full bg-[#E8B92C] border-[3px] border-[#BC2025]
                     shadow shadow-secondary focus:outline-none
                     focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#BC2025]"
        />
      </Slider.Root>

      {/* Optional min/max captions */}
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>{effectiveMin}</span>
        <span>{effectiveMax}</span>
      </div>
    </div>
  );
}
