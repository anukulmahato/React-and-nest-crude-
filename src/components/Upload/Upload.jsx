import { cloudUpload } from "../../utils/cloudinary";

export const Upload = () => {

    const handleFileUpload = async(e) => {
        const fileData = await cloudUpload({
            file: e.target.files[0],
            preset: "xparweb",
            cloudName: "dqm2c3om0"
        });
        console.log(fileData)
    }

  return (
    <div>
        <input type="file" onChange={handleFileUpload} />
    </div>
  )
}
