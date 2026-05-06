import SocialLinks from './SocialLinks'

export default function Menu({ showMenu, toggleMenu }) {
  return (
    <div className={`menu-container ${showMenu}`}>
      <div className="overlay" />
      <div className="menu-items">
        <ul>
          {['welcome-section', 'about', 'projects', 'contact'].map(item => (
            <li key={item}>
              <a href={`#${item}`} onClick={toggleMenu}>
                {item.replace('-', ' ').toUpperCase()}
              </a>
            </li>
          ))}
        </ul>
        <SocialLinks />
      </div>
    </div>
  )
}
