import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";


import rollsImg from "../assets/rolls.jpg";
import lamboImg from "../assets/lamborghini.jpg";
import mercedesImg from "../assets/mercedes.jpg";

export default function Home() {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  const currentUser = localStorage.getItem("currentUser");

  const cars = useMemo(
    () => [
      {
        id: 1,
        brand: "Lamborghini",
        model: "Lamborghini Aventador SVJ",
        image: lamboImg,
        description:
          "A V12 supercar built with advanced aerodynamics and carbon-fiber engineering for extreme speed and sharp handling.",
        tag: "V12 • Supercar",
      },
      {
        id: 2,
        brand: "Mercedes-Benz",
        model: "Mercedes-AMG GT Coupe",
        image: mercedesImg,
        description:
          "AMG performance with a twin-turbo V8, precision chassis tuning, and a premium cockpit designed for the driver.",
        tag: "AMG • Twin-Turbo",
      },
      {
        id: 3,
        brand: "Rolls-Royce",
        model: "Rolls-Royce Phantom",
        image: rollsImg,
        description:
          "Handcrafted flagship luxury with whisper-quiet insulation, a smooth V12 platform, and unmatched comfort.",
        tag: "Ultra-Luxury • V12",
      },
    ],
    []
  );

  const filteredCars = cars.filter((car) => {
    const q = searchText.trim().toLowerCase();
    if (!q) return true;
    return (
      car.brand.toLowerCase().includes(q) || car.model.toLowerCase().includes(q)
    );
  });

  return (
    <div style={{ paddingBottom: 30 }}>
      <Navbar onSearch={setSearchText} />

      <div className="containerX" style={{ marginTop: 6 }}>
        <div className="glass" style={styles.hero}>
          <div>
            <div className="badgeX">Signed in as <b style={{ color: "white" }}>{currentUser}</b></div>
            <h1 style={styles.h1}>Discover premium cars with a classic experience.</h1>
            <p style={styles.p}>
              Search and explore luxury & performance cars — with clean UI, protected routes, and JWT-based flow.
            </p>
          </div>

          <div style={styles.stats}>
            <div className="glass" style={styles.statBox}>
              <div style={styles.statNum}>3</div>
              <div style={styles.statLabel}>Featured Brands</div>
            </div>
          </div>
        </div>

        <div style={styles.headerRow}>
          <h2 style={{ margin: 0 }}>Featured Cars</h2>
          {searchText ? (
            <div className="badgeX">Results for: <b style={{ color: "white" }}>{searchText}</b></div>
          ) : (
            <div className="badgeX">Tip: search “Rolls”, “Lambo”, “Merce”</div>
          )}
        </div>

        {filteredCars.length === 0 ? (
          <div className="glass" style={styles.empty}>
            No cars found for <b>{searchText}</b>
          </div>
        ) : (
          <div className="gridX">
            {filteredCars.map((car) => (
              <div key={car.id} className="cardX">
                <img src={car.image} alt={car.model} className="cardImg" />
                <div style={{ padding: 14 }}>
                  <div style={styles.cardTop}>
                    <div>
                      <div style={styles.brand}>{car.brand}</div>
                      <div style={styles.model}>{car.model}</div>
                    </div>
                    <div className="badgeX">{car.tag}</div>
                  </div>

                  <p style={styles.desc}>{car.description}</p>

                </div>
              </div>
            ))}
          </div>
        )}

        <div style={styles.footer}>
          <span style={{ color: "rgba(255,255,255,0.65)" }}>
            © {new Date().getFullYear()} DreamCars  
          </span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    padding: 18,
    display: "flex",
    justifyContent: "space-between",
    gap: 16,
    alignItems: "flex-start",
  },
  h1: { margin: "12px 0 6px", fontSize: 34, lineHeight: 1.1 },
  p: { margin: 0, color: "rgba(255,255,255,0.70)", maxWidth: 650 },
  stats: { display: "grid", gap: 12, minWidth: 260 },
  statBox: { padding: 14 },
  statNum: { fontWeight: 900, fontSize: 22 },
  statLabel: { color: "rgba(255,255,255,0.65)", fontSize: 12, marginTop: 4 },
  headerRow: {
    marginTop: 18,
    marginBottom: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  empty: { padding: 16 },
  cardTop: { display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" },
  brand: { fontWeight: 800, letterSpacing: 0.2 },
  model: { color: "rgba(255,255,255,0.72)", marginTop: 4 },
  desc: { color: "rgba(255,255,255,0.70)", marginTop: 10, minHeight: 54 },
  footer: {
    marginTop: 18,
    padding: 14,
    textAlign: "center",
  },
};
