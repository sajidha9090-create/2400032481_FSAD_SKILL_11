import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./SKILL11/Dashboard";
import LocalUserList from "./SKILL11/LocalUserList";
import UserList from "./SKILL11/UserList";
import FakePostList from "./SKILL11/FakePostList";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "10px", background: "#1d1515" }}>
        <Link to="/" style={{ color: "white" }}>Home</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/local-users" element={<LocalUserList />} />
        <Route path="/users-api" element={<UserList />} />
        <Route path="/fake-posts" element={<FakePostList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;