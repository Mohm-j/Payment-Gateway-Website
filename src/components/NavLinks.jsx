const NavLinks = ({ href, label }) => {
  return (
    <li>
      <a
        href={href}
        className="font-semibold transition-colors hover:text-purple-700"
      >
        {label}
      </a>
    </li>
  );
};

export default NavLinks;
