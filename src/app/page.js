export default function Home() {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "radial-gradient(circle at top, #111, #000)",
      color: "white",
      fontFamily: "monospace",
      flexDirection: "column",
      textAlign: "center"
    }}>
      <h1 style={{
        fontSize: "2.5rem",
        marginBottom: "12px",
        letterSpacing: "2px",
        background: "linear-gradient(90deg, #00c6ff, #0072ff)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
      }}>
        Varang Pratap Singh
      </h1>

      <div style={{
        border: "1px solid rgba(255,255,255,0.1)",
        padding: "20px 30px",
        borderRadius: "12px",
        backdropFilter: "blur(10px)",
        background: "rgba(255,255,255,0.03)"
      }}>
        <h2 style={{ marginBottom: "10px" }}>
          Portfolio Under Development
        </h2>
        <p style={{ opacity: 0.6 }}>
          Building something meaningful
        </p>
      </div>

      <div style={{
        marginTop: "20px",
        fontSize: "0.8rem",
        opacity: 0.4
      }}>
        © {new Date().getFullYear()}
      </div>
    </div>
  );
}