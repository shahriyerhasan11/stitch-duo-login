export function BottomNav() {
  return (
    <nav className="bottom-nav">
      <button className="nav-item active" type="button">
        <i className="ti ti-home" />
        <span>Home</span>
      </button>
      <button className="nav-item" type="button">
        <i className="ti ti-compass" />
        <span>Explore</span>
      </button>
      <button className="nav-item" type="button" aria-label="Create">
        <div className="nav-fab">
          <i className="ti ti-plus" />
        </div>
      </button>
      <button className="nav-item" type="button">
        <i className="ti ti-bell" />
        <span>Alerts</span>
      </button>
      <button className="nav-item" type="button">
        <i className="ti ti-user" />
        <span>Profile</span>
      </button>
    </nav>
  );
}
