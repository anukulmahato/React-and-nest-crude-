
const Stories = () => {
  return (
    <>
        <div className="stories-container">
          <div className="story-item">
            <div className="story-ring add">
              <img src="https://i.pravatar.cc/100?img=1" alt="" />
            </div>
            <span className="story-username">Your story</span>
          </div>
          <div className="story-item">
            <div className="story-ring live">
              <img src="https://i.pravatar.cc/100?img=5" alt="" />
            </div>
            <span className="live-badge">LIVE</span>
            <span className="story-username">tech_guy</span>
          </div>
          <div className="story-item">
            <div className="story-ring close-friends">
              <img src="https://i.pravatar.cc/100?img=6" alt="" />
            </div>
            <span className="story-username">bestie</span>
          </div>
          <div className="story-item">
            <div className="story-ring">
              <img src="https://i.pravatar.cc/100?img=7" alt="" />
            </div>
            <span className="story-username">travel_daily</span>
          </div>
          <div className="story-item">
            <div className="story-ring">
              <img src="https://i.pravatar.cc/100?img=8" alt="" />
            </div>
            <span className="story-username">foodie_life</span>
          </div>
          <div className="story-item">
            <div className="story-ring">
              <img src="https://i.pravatar.cc/100?img=9" alt="" />
            </div>
            <span className="story-username">photography</span>
          </div>
          <div className="story-item">
            <div className="story-ring seen">
              <img src="https://i.pravatar.cc/100?img=11" alt="" />
            </div>
            <span className="story-username">old_story</span>
          </div>
        </div>
    </>
  )
}

export default Stories