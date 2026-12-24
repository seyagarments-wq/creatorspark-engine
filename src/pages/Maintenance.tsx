const titles = ["Critical Error", "System Error", "Access Denied", "Creators Control", "Warning", "Application Error", "Maintenance", "Connection Error"];

export default function Maintenance() {
  return (
    <main className="error-desktop" aria-label="Site frozen for maintenance">
      <div className="error-window-pile" aria-hidden="true">
        {Array.from({ length: 44 }, (_, i) => (
          <div className="retro-window" key={i} style={{ left: `${((i * 37) % 116) - 12}%`, top: `${((i * 29) % 112) - 10}%`, width: `${240 + (i % 4) * 38}px`, transform: `rotate(${i % 3 - 1}deg)` }}>
            <div className="retro-title"><span>{titles[i % titles.length]}</span><span className="retro-close">×</span></div>
            <div className="retro-body"><span className="retro-error-icon">×</span><p>{i % 2 === 0 ? "Access to this application is unavailable." : "The application has been frozen."}</p></div>
            <div className="retro-button-look">OK</div>
          </div>
        ))}
      </div>
      <section className="retro-window error-main-window" aria-labelledby="maintenance-title">
        <div className="retro-title"><span>Creators Control — Maintenance</span><span className="retro-close" aria-hidden="true">×</span></div>
        <div className="error-main-body">
          <span className="retro-error-icon" aria-hidden="true">×</span>
          <div><h1 id="maintenance-title">Access denied.</h1><p>Site frozen for maintenance.</p></div>
        </div>
        <div className="error-main-actions"><button type="button" disabled className="retro-button-look">Unavailable</button></div>
      </section>
    </main>
  );
}
