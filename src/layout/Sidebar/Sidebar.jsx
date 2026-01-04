const Sidebar = ({togglePopup}) => {

    const handleCreateModal = () => {
        togglePopup( true)
    }


  return (

    <>
      <aside className="left-sidebar" id="leftSidebar">
        <div className="sidebar-logo">
          <span className="logo-full">Instagram</span>
          <i className="fab fa-instagram logo-icon" />
        </div>
        <nav className="nav-menu">
          <a href="#" className="nav-item active">
            <i className="fas fa-house" />
            <span>Home</span>
          </a>
          <a href="#" className="nav-item" onclick="toggleSearch()">
            <i className="fas fa-magnifying-glass" />
            <span>Search</span>
          </a>
          <a href="#" className="nav-item">
            <i className="fas fa-compass" />
            <span>Explore</span>
          </a>
          <a href="#" className="nav-item">
            <i className="fas fa-clapperboard" />
            <span>Reels</span>
          </a>
          <a href="#" className="nav-item">
            <i className="far fa-paper-plane" />
            <span>Messages</span>
            <span className="badge">5</span>
          </a>
          <a href="#" className="nav-item" onclick="toggleNotifications()">
            <i className="far fa-heart" />
            <span>Notifications</span>
          </a>
          <button className="nav-item" onClick={() => handleCreateModal()}>
            <i className="far fa-square-plus" />
            <span>Create</span>
          </button>
          <button className="nav-item">
            <img
              src="https://i.pravatar.cc/100?img=1"
              className="nav-profile-pic"
              alt="Profile"
            />
            <span>Profile</span>
          </button>
        </nav>
        <div className="nav-more">
          <a href="#" className="nav-item">
            <i className="fas fa-bars" />
            <span>More</span>
          </a>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
