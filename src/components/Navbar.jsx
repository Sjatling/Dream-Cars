import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ onSearch }) {
  const navigate = useNavigate();
  const [text, setText] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  const handleSearch = (e) => {
    e?.preventDefault();
    onSearch?.(text);
  };

  return (
    <div className="glass" style={styles.wrap}>
      <div className="containerX" style={styles.inner}>
        <div style={styles.brand} onClick={() => navigate("/home")}>
          <div>
            <div style={styles.title}>DREAM CARS</div>
            <div style={styles.sub}>Luxury • Performance • Style</div>
          </div>
        </div>

        <form onSubmit={handleSearch} style={styles.search}>
          <input
            className="inputX"
            placeholder="Search Rolls, Lamborghini, Mercedes..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="btnX" type="submit">Search</button>
        </form>

        <button className="btnGhost" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    margin: 14,
    padding: 12,
  },
  inner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    cursor: "pointer",
    userSelect: "none",
    minWidth: 230,
  },
  title: {
  fontFamily: "'Playfair Display', serif", fontSize: 22,  fontWeight: 700,  letterSpacing: "1px"},
  sub: { fontSize: 12, color: "rgba(255,255,255,0.65)" },
  search: {
    display: "flex",
    gap: 10,
    flex: 1,
    maxWidth: 560,
  },
};
