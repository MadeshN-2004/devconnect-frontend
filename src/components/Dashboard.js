import { useEffect, useState } from "react";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const userDetails = JSON.parse(localStorage.getItem("user"));
  console.log("User Details:", userDetails);
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/profile", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setUser(data.user);
    };

    fetchProfile();
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      {/* {userDetails ? <p>Welcome, {userDetails.name}</p> : <p>Loading user info...</p>} */}
      <p>Welcome {userDetails.name}</p>
    </div>
  );
};

export default Dashboard;
