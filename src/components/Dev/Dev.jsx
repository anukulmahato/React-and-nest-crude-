import axios from "axios";
import { useEffect, useState } from "react";

const Dev = () => {
  const [users, setUsers] = useState([]);
  const [input, setInput] = useState({
    name: '',
    email: '',
    phone: ''
  })

  const handleInputChange = (e) => {
    setInput((prevState) => ({
      ...prevState,
      [e.target.name] : e.target.value
    }))
  }

  const handleInputSubmit = async (e) => {
    e.preventDefault()
    await axios.post("http://localhost:5050/kormocary/", {
      name: input.name,
      email: input.email,
      phone: input.phone
    })
    getAllData();
  }

  const handleUserDelete = async (id) => {
    await axios.delete(`http://localhost:5050/kormocary/${id}`)
    getAllData();
  }
 
  const getAllData = async () => {
    const response = await axios.get("http://localhost:5050/kormocary/");
    setUsers(response.data);
  };

  useEffect(() => {
    getAllData();
  }, []);

  return (
    <>
      <div className="form-section">
        <form action="" onSubmit={handleInputSubmit} >
          <div className="form-group">
            <label htmlFor="name">পূর্ণ নাম</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="যেমন: রহিম মিয়া"
              value={input.name}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">ইমেইল এড্রেস</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="example@gmail.com"
              value={input.email}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">মোবাইল নাম্বার</label>
            <input
              type="text"
              id="phone"
              name="phone"
              placeholder="+880 17xxx xxxxx"
              value={input.phone}
              onChange={handleInputChange}
            />
          </div>
          <button type="submit" className="submit-btn">
            সাবমিট করুন →
          </button>
        </form>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((item) => {
                return (
                  <tr key={item.id}>
                    <td> {item.id} </td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>
                      <button className="action-btn view-btn">View</button>
                      <button className="action-btn edit-btn">Edit</button>
                      <button className="action-btn delete-btn" onClick={() => handleUserDelete(item.id)}>Delete</button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td>Data not found</td>
              </tr>
            )}

            {/* You can add more rows as needed */}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Dev;
