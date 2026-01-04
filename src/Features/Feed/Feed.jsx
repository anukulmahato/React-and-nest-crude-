import Stories from "../../layout/MainContent/Stories/Stories"
import "./Feed.css"
import FeedItem from "./FeedItem"

const Feed = () => {
  return (
    <>
        <div className="feed">
        {/* Stories */}
        <Stories />


    
        {/* Post 4 - Collab Post */}
        <FeedItem />
      </div>
    </>
  )
}

export default Feed