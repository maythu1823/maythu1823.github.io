
import './Navbar.css';

const Navbar = () => {
  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="navbar-logo">
        May Thu<span>.</span>
      </a>

      <div className="navbar-links">
        {links.map((link) => (
          <a key={link.name} href={link.href}>
            {link.name}
          </a>
        ))}
      </div>

      {/* <a href="#contact" className="navbar-contact">
        Let's Talk <span>↗</span>
      </a> */}
    </nav>
  );
};

export default Navbar;
