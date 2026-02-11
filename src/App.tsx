import React, { useState } from "react";
import axios from "axios";
import InputWithButton from "./components/InputWithButton";

const App: React.FC = () => {
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState<any>(null);

  const fetchUser = async (id: string) => {
    if (!id) throw new Error("User ID required");
    const response = await axios.get(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );
    setUser(response.data);
  };

  return (
    <div className="p-6">
      <InputWithButton
        label="User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        placeholder="Enter user id"
        buttonText="Fetch"
        onApiCall={fetchUser}
      />

      {user && (
        <div className="mt-4 p-3 border rounded">
          <p><strong>{user.name}</strong></p>
          <p>{user.email}</p>
        </div>
      )}
    </div>
  );
};

export default App;
