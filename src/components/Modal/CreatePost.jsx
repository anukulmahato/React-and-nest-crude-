import "./Modal.css";

const CreatePost = ({title ,children, close}) => {
  return (
    <>
      {/* Create Modal */}
      <div className="modal-overlay" >
        <div className="create-modal">
          <div className="create-modal-header">
            <span />
            <h3>{title}</h3>
            <span />
            <button className="crose-btn" onClick={() => close(false)}>X</button>
          </div>
          <div className="create-modal-body">
            
            {children}


          </div>
        </div>
      </div>
    </>
  );
};

export default CreatePost;
