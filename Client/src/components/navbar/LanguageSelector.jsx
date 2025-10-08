import i18n from "../../i18n";
import { useState } from "react";

const languages = [
  { code: "en", label: "🇬🇧 English" },
  { code: "ar", label: "🇸🇦 العربية" },
];

const LanguageSelector = ({ onClose }) => {
  const [lang, setLang] = useState(i18n.language || "en");

  const handleChange = (lng) => {
    i18n.changeLanguage(lng);
    setLang(lng);
    document.body.dir = i18n.dir(lng);
    if (onClose) onClose();
  };

  return (
    <div className="flex flex-col w-full min-w-[8rem] bg-white rounded-lg shadow-md border border-gray-200">
      {languages.map((l, idx) => {
        const isSelected = lang === l.code;

        return (
          <button
            key={l.code}
            onClick={() => handleChange(l.code)}
            className={`flex flex-col items-center justify-center gap-1 px-3 py-2 text-sm whitespace-nowrap
  ${isSelected ? "bg-red-100" : "hover:bg-primary hover:text-white"}
  ${idx === 0 ? "rounded-t-lg" : ""}
  ${idx === languages.length - 1 ? "rounded-b-lg" : ""}
`}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSelector;
