import { useState } from "react";
import { ImImages } from "react-icons/im";
import { LiaTimesSolid } from "react-icons/lia";
import './Contact.css';

const Contact = () => {
    const [files, setFiles] = useState([])

    console.log(files)

    const handleFileUpload = (e) => {
        const upload_file = Array.from(e.target.files)
        setFiles((prevState) => [
            ...prevState,
            ...upload_file
        ])
        
    }

    const handleDeleteItem = (item) => {
        setFiles(files.filter((data) => data != item))
    }


  return (
    <>
        <div className="student-form">
            <div className="container">
                <h2>Create Student</h2>
                <hr />
                <form action="">
                    <input type="text" placeholder="Name" />
                    <input type="text" placeholder="Roll" />

                    <label style={{cursor:"pointer"}}>
                        <input  style={{display:"none"}} type="file" multiple onChange={handleFileUpload}/>
                        <ImImages />
                        <h2>AnukulMahato</h2>
                    </label>
                    <button type="submit">Submit</button>
                </form>
                <hr />

                <div className="preview-section">

                    {files.length > 0 && files.map((item) => {
                        const ImageUrl = URL.createObjectURL(item)

                        return <div className="preview-item">
                                    <img src={ImageUrl} alt="" />
                                    <span style={{cursor: 'pointer'}} onClick={() => handleDeleteItem(item)}><LiaTimesSolid /></span>
                                </div>
                    })}
                </div>

            </div>
        </div>
    </>
  )
}

export default Contact