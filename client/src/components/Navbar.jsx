import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-left">
        🌱 <span>Blue Carbon Registry</span>
      </div>

      <nav className="nav-right">
        <a href="#about">About</a>
        <a href="#contact">Contact</a>

        <div className="login">
          Login ▾
          <div className="dropdown">
            <span>NGO</span>
            <span>Community</span>
            <span>Admin</span>
          </div>
        </div>
      </nav>
    </header>
  );
}
