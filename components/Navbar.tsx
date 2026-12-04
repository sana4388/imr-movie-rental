const Navbar = () => {
  return (
    <nav className="navbar">
      <a href="#" className="logo">IMR<span>.</span></a>

      <div className="nav-links">
        <a href="#">Home</a>
          <a href="#movies">Movies</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
          <a href="#account">My Account</a>
        </div>
    </nav>
  );
}

export default Navbar;