export default function Nav({ toggleMenu, showMenu }) {
  return (
    <nav id="navbar">
      <div className="nav-wrapper">
        <p className="brand">
          nathan<strong>pinto</strong>
        </p>
        <a
          onClick={toggleMenu}
          className={showMenu === 'active' ? 'menu-button active' : 'menu-button'}
        >
          <span />
        </a>
      </div>
    </nav>
  )
}
