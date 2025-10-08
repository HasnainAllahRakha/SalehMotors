const FooterSection = ({ title, items }) => {
  return (
    <div>
      <h3 className="text-base font-bold text-primary mb-2">{title}</h3>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index}>
            <a
              href={item.href}
              className="text-sm font-normal hover:text-white transition-all duration-300 "
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterSection;
