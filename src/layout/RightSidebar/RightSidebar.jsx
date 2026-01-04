const RightSidebar = () => {
  return (
    <>
      <aside className="right-sidebar">
        {/* User Profile */}
        <div className="sidebar-user">
          <img
            src="https://i.pravatar.cc/100?img=1"
            className="sidebar-user-avatar"
            alt=""
          />
          <div className="sidebar-user-info">
            <div className="sidebar-username">your_username</div>
            <div className="sidebar-name">Your Full Name</div>
          </div>
          <span className="switch-btn">Switch</span>
        </div>
        {/* Threads Promo */}
        <div className="threads-promo">
          <div className="threads-promo-header">
            <div className="threads-logo">@</div>
            <div className="threads-info">
              <h4>Threads</h4>
              <p>your_username is on Threads</p>
            </div>
          </div>
          <button className="threads-open-btn">Open Threads</button>
        </div>
        {/* Suggestions */}
        <div className="suggestions-section">
          <div className="suggestions-header">
            <span>Suggested for you</span>
            <a href="#">See All</a>
          </div>
          <div className="suggestion-item">
            <img
              src="https://i.pravatar.cc/100?img=60"
              className="suggestion-avatar"
              alt=""
            />
            <div className="suggestion-info">
              <div className="suggestion-username">
                creative_studio
                <i className="fas fa-circle-check verified-icon" />
              </div>
              <div className="suggestion-reason">
                Followed by jane_doe + 12 more
              </div>
            </div>
            <span className="suggestion-follow-btn">Follow</span>
          </div>
          <div className="suggestion-item">
            <img
              src="https://i.pravatar.cc/100?img=61"
              className="suggestion-avatar"
              alt=""
            />
            <div className="suggestion-info">
              <div className="suggestion-username">design_daily</div>
              <div className="suggestion-reason">Suggested for you</div>
            </div>
            <span className="suggestion-follow-btn">Follow</span>
          </div>
          <div className="suggestion-item">
            <img
              src="https://i.pravatar.cc/100?img=62"
              className="suggestion-avatar"
              alt=""
            />
            <div className="suggestion-info">
              <div className="suggestion-username">
                tech_insider
                <i className="fas fa-circle-check verified-icon" />
              </div>
              <div className="suggestion-reason">
                Followed by developer + 5 more
              </div>
            </div>
            <span className="suggestion-follow-btn">Follow</span>
          </div>
          <div className="suggestion-item">
            <img
              src="https://i.pravatar.cc/100?img=63"
              className="suggestion-avatar"
              alt=""
            />
            <div className="suggestion-info">
              <div className="suggestion-username">travel_explorer</div>
              <div className="suggestion-reason">Follows you</div>
            </div>
            <span className="suggestion-follow-btn">Follow</span>
          </div>
          <div className="suggestion-item">
            <img
              src="https://i.pravatar.cc/100?img=64"
              className="suggestion-avatar"
              alt=""
            />
            <div className="suggestion-info">
              <div className="suggestion-username">music_vibes</div>
              <div className="suggestion-reason">New to Instagram</div>
            </div>
            <span className="suggestion-follow-btn">Follow</span>
          </div>
        </div>
        {/* Footer */}
        <footer className="sidebar-footer">
          <nav className="footer-links">
            <a href="#">About</a> ·<a href="#">Help</a> ·<a href="#">Press</a> ·
            <a href="#">API</a> ·<a href="#">Jobs</a> ·<a href="#">Privacy</a> ·
            <a href="#">Terms</a> ·<a href="#">Locations</a> ·
            <a href="#">Language</a> ·<a href="#">Meta Verified</a>
          </nav>
          <p className="footer-copyright">© 2024 INSTAGRAM FROM META</p>
        </footer>
      </aside>
    </>
  );
};

export default RightSidebar;
