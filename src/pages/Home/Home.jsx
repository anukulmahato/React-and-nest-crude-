import axios from "axios";
import { useState } from "react";
import CreatePost from "../../components/Modal/CreatePost";
import MainContent from "../../layout/MainContent/MainContent";
import RightSidebar from "../../layout/RightSidebar/RightSidebar";
import Sidebar from "../../layout/Sidebar/Sidebar";
import { cloudUpload } from "../../utils/cloudinary";
import "./Home.css";

const Home = () => {
  const [modal, setModal] = useState(false);
  const [file, setFile] = useState(null);
  const [uploadFile, setUploadFile] = useState(null)

  const [input, setInput] = useState({
    content: '',
    name: '',
    userName: '',
    email: '',
    phone: '',
  });

  const handleInputChange = (e) => {
    setInput((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }))
  }

  const handleFileUpload = async (e) => {
    setFile(URL.createObjectURL(e.target.files[0]));

    setUploadFile(e.target.files[0])
    
    
  };



  const handleFormSubmit = async(e) => {
    e.preventDefault()

    const fileData = await cloudUpload({
      file: uploadFile,
      preset: "xparweb",
      cloudName: "dqm2c3om0"
    })

    const form_data = new FormData();
    form_data.append("content", input.content)
    form_data.append("name", input.name)
    form_data.append("userName", input.userName)
    form_data.append("email", input.email)
    form_data.append("phone", input.phone)
    form_data.append("photoUrl", fileData.secure_url)


    await axios.post("http://localhost:5050/post/", form_data ).then((res) => {
      console.log(res.data)
    })
    
    

    
  }

  return (
    <>
      {modal && (
        <CreatePost title="Create new post" close={setModal}>
          <form action="" onSubmit={handleFormSubmit}>
            <textarea name="content" rows={5} id="" value={input.content} onChange={handleInputChange}></textarea>
            <input id="" name="name" type="text" placeholder="Full Name" value={input.name} onChange={handleInputChange} />
            <input id="" name="userName" type="text" placeholder="Username" value={input.userName} onChange={handleInputChange} />
            <input id="" name="email" type="text" placeholder="Email" value={input.email} onChange={handleInputChange} />
            <input type="text" placeholder="Phone" name="phone" value={input.phone} onChange={handleInputChange} />
              {!file && (
                <div className="upload-file">
                <label style={{ cursor: "pointer" }}>
                  <input type="file" onChange={handleFileUpload} />
                  <i className="far fa-images" style={{ cursor: "pointer" }} />
                  <h4 style={{ cursor: "pointer" }}>Select from computer</h4>
                </label>
              </div>
              )}  

              

            <div className="preview-section">
                  {file && (
                    <div className="preview-item">
                      <img src={file} alt="" />
                    </div>
                  ) }
                    
            </div>

            <button className="create-btn" type="submit">
              Submit
            </button>
          </form>
        </CreatePost>
      )}

      {/* Left Sidebar */}

      <Sidebar togglePopup={setModal} />

      {/* Search Modal */}
      <div className="search-modal" id="searchModal">
        <h2>Search</h2>
        <div className="search-input-wrapper">
          <i className="fas fa-magnifying-glass" />
          <input type="text" placeholder="Search" />
          <i className="fas fa-circle-xmark search-clear" />
        </div>
        <div className="recent-searches">
          <h4>
            Recent
            <a href="#">Clear all</a>
          </h4>
          <div className="recent-item">
            <img src="https://i.pravatar.cc/100?img=10" alt="" />
            <div className="info">
              <div className="username">travel_photography</div>
              <div className="name">Travel Photography</div>
            </div>
            <i className="fas fa-xmark remove" />
          </div>
          <div className="recent-item">
            <img src="https://i.pravatar.cc/100?img=20" alt="" />
            <div className="info">
              <div className="username">foodie_adventures</div>
              <div className="name">Foodie Adventures</div>
            </div>
            <i className="fas fa-xmark remove" />
          </div>
          <div className="recent-item">
            <img src="https://i.pravatar.cc/100?img=30" alt="" />
            <div className="info">
              <div className="username">tech_daily</div>
              <div className="name">Tech Daily • 1.2M followers</div>
            </div>
            <i className="fas fa-xmark remove" />
          </div>
        </div>
      </div>
      {/* Notifications Modal */}
      <div className="notifications-modal" id="notificationsModal">
        <h2>Notifications</h2>
        <div className="notification-group">
          <h4>Today</h4>
          <div className="notification-item unread">
            <img
              src="https://i.pravatar.cc/100?img=25"
              alt=""
              className="avatar"
            />
            <div className="notification-content">
              <strong>john_doe</strong> liked your photo.{" "}
              <span className="time">2h</span>
            </div>
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100"
              alt=""
              className="post-thumb"
            />
          </div>
          <div className="notification-item unread">
            <img
              src="https://i.pravatar.cc/100?img=26"
              alt=""
              className="avatar"
            />
            <div className="notification-content">
              <strong>jane_smith</strong> started following you.{" "}
              <span className="time">3h</span>
            </div>
            <button className="follow-btn">Follow</button>
          </div>
          <div className="notification-item">
            <img
              src="https://i.pravatar.cc/100?img=27"
              alt=""
              className="avatar"
            />
            <div className="notification-content">
              <strong>travel_world</strong> mentioned you in a comment: @you
              check this out! <span className="time">5h</span>
            </div>
            <img
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=100"
              alt=""
              className="post-thumb"
            />
          </div>
        </div>
        <div className="notification-group">
          <h4>This Week</h4>
          <div className="notification-item">
            <img
              src="https://i.pravatar.cc/100?img=28"
              alt=""
              className="avatar"
            />
            <div className="notification-content">
              <strong>foodie_life</strong> and <strong>3 others</strong> liked
              your reel. <span className="time">2d</span>
            </div>
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100"
              alt=""
              className="post-thumb"
            />
          </div>
          <div className="notification-item">
            <img
              src="https://i.pravatar.cc/100?img=29"
              alt=""
              className="avatar"
            />
            <div className="notification-content">
              <strong>photography_hub</strong> started following you.{" "}
              <span className="time">3d</span>
            </div>
            <button className="follow-btn following">Following</button>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <main className="main-content">
        <div className="content-wrapper">
          {/* Feed */}
          <MainContent />

          {/* Right Sidebar */}
          <RightSidebar />
        </div>
      </main>
      {/* Modal Overlay */}

      {/* Options Modal */}
      {/* <div
          className="modal-overlay"
          id="optionsModalOverlay"
          onclick="toggleOptionsModal()"
        >
          <div className="options-modal" onclick="event.stopPropagation()">
            <div className="option-item danger">Report</div>
            <div className="option-item danger">Unfollow</div>
            <div className="option-item">Add to favorites</div>
            <div className="option-item">Go to post</div>
            <div className="option-item">Share to...</div>
            <div className="option-item">Copy link</div>
            <div className="option-item">Embed</div>
            <div className="option-item">About this account</div>
            <div className="option-item" onclick="toggleOptionsModal()">
              Cancel
            </div>
          </div>
        </div> */}
    </>
  );
};

export default Home;
