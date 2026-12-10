import { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get("http://localhost:3000/profile", {
          withCredentials: true,
        });

        setUser(response.data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);
  if (loading) {
    return (
      <div>
        <div
          style={{
            width: 200,
            height: 24,
            backgroundColor: "#ddd",
            borderRadius: 4,
            marginBottom: 10,
          }}
        />
        <div
          style={{
            width: 160,
            height: 16,
            backgroundColor: "#ddd",
            borderRadius: 4,
            marginBottom: 10,
          }}
        />
        <div
          style={{
            width: 80,
            height: 80,
            backgroundColor: "#ddd",
            borderRadius: "50%",
          }}
        />
      </div>
    );
  }
  if (!user) return <p>Not logged in.</p>;
  return (
    <div>
      <h2>Hello {user.given_name || user.name}</h2>
      <p>{user.email}</p>
      {user.picture && (
        <img
          src={user.picture}
          alt={user.name}
          style={{ width: 80, borderRadius: "50%" }}
        />
      )}
      <button onClick={() => window.location.href = "http://localhost:3000/logout"}>
        Log out
      </button>
    </div>
  );
};

export default Profile;
