import Avater from "../../components/Avatar/Avater"

const FeedItem = () => {
  return (
    <>
        <article className="post-card">
          <header className="post-header">

           <Avater />     


          </header>
          <div className="post-media carousel" ondblclick="doubleTapLike(this)">
            <i className="fas fa-heart double-tap-heart" />
            <div className="carousel-track">
              <img
                src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600"
                alt=""
              />
              <img
                src="https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=600"
                alt=""
              />
            </div>
            <div className="carousel-btn prev">
              <i className="fas fa-chevron-left" />
            </div>
            <div className="carousel-btn next">
              <i className="fas fa-chevron-right" />
            </div>
            <div className="carousel-dots">
              <span className="carousel-dot active" />
              <span className="carousel-dot" />
            </div>
          </div>
          <div className="post-actions">
            <div className="actions-left">
              <button className="action-btn like-btn">
                <i className="far fa-heart" />
              </button>
              <button className="action-btn">
                <i className="far fa-comment" />
              </button>
              <button className="action-btn">
                <i className="far fa-paper-plane" />
              </button>
            </div>
            <div className="actions-right">
              <button className="action-btn save-btn">
                <i className="far fa-bookmark" />
              </button>
            </div>
          </div>
          <div className="post-likes">
            <span className="likes-count">23,456 likes</span>
          </div>
          <div className="post-caption">
            <span className="caption-username">food_blogger</span>
            <span className="caption-text">
              Best sushi in Tokyo! 🍣 Worth every penny. Swipe for more!
              <span className="hashtag">#tokyo</span>
              <span className="hashtag">#sushi</span>
              <span className="hashtag">#foodie</span>
            </span>
          </div>
          <div className="view-comments">View all 345 comments</div>
          <div className="post-time">1 DAY AGO</div>
          <div className="add-comment">
            <button className="emoji-picker-btn">
              <i className="far fa-face-smile" />
            </button>
            <input type="text" placeholder="Add a comment..." />
            <button className="post-comment-btn">Post</button>
          </div>
        </article>
    </>
  )
}

export default FeedItem