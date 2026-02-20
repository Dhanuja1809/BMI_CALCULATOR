import React from "react";
function FetchData() {
  const [user, setUser] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);
  return (
    <div>
      {user.map((item) => (
        <div key={item.id} style={{ border: "2px solid blue", margin: "2px" }}>
          <h2>{item.name}</h2>
          <p>{item.email}</p>
        </div>
      ))}
    </div>
  );
}
export default FetchData;
