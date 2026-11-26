export default function SiteHeader({ onNavigate }) {
  const handleNav = (e, targetId) => {
    e.preventDefault();
    onNavigate(targetId);
  };

  return (
    <header className="site-header">
      <div className="site-header-inner shell">
        <a
          href="#top"
          className="brand"
          aria-label="Tinkr Repo, back to top"
          onClick={(e) => handleNav(e, '#top')}
        >
          <img src="/raccoon.jpg" alt="Tinkr Repo raccoon peeking from a folder" />
          <span>
            TINKR REPO<sup>®</sup>
          </span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#capabilities" onClick={(e) => handleNav(e, '#capabilities')}>
            Capabilities
          </a>
          <a href="#process" onClick={(e) => handleNav(e, '#process')}>
            Process
          </a>
          <a href="#manifesto" onClick={(e) => handleNav(e, '#manifesto')}>
            Manifesto
          </a>
          <a href="#work" onClick={(e) => handleNav(e, '#work')}>
            Work
          </a>
          <a href="#lab" onClick={(e) => handleNav(e, '#lab')}>
            The lab
          </a>
          <a className="nav-cta" href="#start" onClick={(e) => handleNav(e, '#start')}>
            Start a project ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
