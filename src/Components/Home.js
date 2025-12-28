import { useState } from "react";

const Home = () => {
  // Message state
  const [message, setMessage] = useState("");

  // Form to table states
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [data, setData] = useState([]);

  // Message submit
  const handleMessageSubmit = () => {
    if (message !== "") {
      alert("The message was found");
    } else {
      alert("The message was not found");
    }
  };

  // Form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const newEntry = {
      name: name,
      age: age,
    };

    setData([...data, newEntry]);
    setName("");
    setAge("");
  };

  return (
    <div>
      <p className="text-black">Saravanan</p>

      {/* Message Section */}
      <div>
        <input
          className="border-2 border-solid"
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          className="border-2 border-solid mt-3"
          onClick={handleMessageSubmit}
        >
          Submit
        </button>
      </div>

      <hr />

      {/* Form to Table Section */}
      <h2>Form to Table</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>

      <br />

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
