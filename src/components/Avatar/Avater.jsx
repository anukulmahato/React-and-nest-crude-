import './Avater.css'

const Avater = () => {
  return (
    <>
        <div className="post-avatar">
              <img src="https://i.pravatar.cc/100?img=40" alt="" />
            </div>
            <div className="post-user-info">
              <div className="post-user-row">
                <span className="post-username">food_blogger</span>
                <i className="fas fa-circle-check verified-icon" />
              </div>
              <div className="post-meta">
                <span>Tokyo, Japan</span>
                <span>•</span>
                <span>
                  <i className="fas fa-user-group" /> with @japan_eats
                </span>
              </div>
            </div>
            <div className="post-more-btn">
              <i className="fas fa-ellipsis" />
            </div>
    </>
  )
}

export default Avater