import { useState } from "react";
import LocalUserList from "./LocalUserList.jsx";
import UserList from "./UserList.jsx";
import FakePostList from "./FakePostList.jsx";

function Dashboard() {

  const [view, setView] = useState("");

  return (
    <div>
      <h1>Dashboard</h1>

      <button onClick={() => setView("local")}>Local Users</button>
      <button onClick={() => setView("api")}>Users API</button>
      <button onClick={() => setView("fake")}>Fake Posts</button>

      <hr />

      {view === "local" && <LocalUserList />}
      {view === "api" && <UserList />}
      {view === "fake" && <FakePostList />}
    </div>
  );
}

export default Dashboard;