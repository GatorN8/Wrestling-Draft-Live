export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: 20,
        fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
        background:
          "linear-gradient(180deg, #111111 0%, #1f1f1f 55%, #2b1111 100%)",
        color: "white"
      }}
    >
      <section
        style={{
          border: "1px solid rgba(255,255,255,0.14)",
          borderRadius: 24,
          padding: 20,
          background: "rgba(255,255,255,0.06)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.35)"
        }}
      >
        <div style={{ fontSize: 14, opacity: 0.75 }}>Private League App</div>
        <h1 style={{ fontSize: 34, lineHeight: 1.05, margin: "10px 0" }}>
          WWE Fantasy League
        </h1>
        <p style={{ opacity: 0.8, lineHeight: 1.5 }}>
          Draft real WWE talent, track real WWE programming, create rivalries,
          trade after Big 4 PLEs, and compete by earning fantasy cash.
        </p>
      </section>

      <section
        style={{
          marginTop: 18,
          display: "grid",
          gap: 12
        }}
      >
        {[
          ["💰", "Economy", "Earn money from appearances, wins, promos, titles, and PLE bonuses."],
          ["👥", "Leagues", "Compete with your dad and friends in private leagues."],
          ["🔥", "Rivalries", "Create wagered rivalries that score from real WWE activity."],
          ["🔁", "Trades", "Trading opens only after Royal Rumble, WrestleMania, SummerSlam, and Survivor Series."]
        ].map(([icon, title, body]) => (
          <div
            key={title}
            style={{
              padding: 16,
              borderRadius: 18,
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.10)"
            }}
          >
            <div style={{ fontSize: 28 }}>{icon}</div>
            <div style={{ fontWeight: 700, marginTop: 6 }}>{title}</div>
            <div style={{ opacity: 0.72, fontSize: 14, marginTop: 4 }}>
              {body}
            </div>
          </div>
        ))}
      </section>

      <section
        style={{
          marginTop: 18,
          padding: 16,
          borderRadius: 18,
          background: "#d4af37",
          color: "#111111",
          fontWeight: 700
        }}
      >
        iPhone install: open this site in Safari → tap Share → Add to Home Screen.
      </section>
    </main>
  );
}