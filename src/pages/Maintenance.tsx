import { Snowflake, LockKeyhole, ArrowUpRight } from "lucide-react";
import logo from "@/assets/logo.png";

export default function Maintenance() {
  return (
    <main className="freeze-page">
      <div className="freeze-grid" aria-hidden="true" />
      <header className="freeze-header">
        <div className="flex items-center gap-3">
          <img src={logo} alt="" className="h-9 w-9 rounded-xl object-contain" />
          <span className="font-semibold tracking-tight">Creators Control</span>
        </div>
        <span className="freeze-status"><span /> SYSTEM PAUSED</span>
      </header>

      <section className="freeze-content" aria-labelledby="freeze-heading">
        <div className="freeze-orbit" aria-hidden="true">
          <div className="freeze-ring freeze-ring-outer" />
          <div className="freeze-ring freeze-ring-inner" />
          <div className="freeze-core"><Snowflake strokeWidth={1} /></div>
          <span className="freeze-orbit-label">CONTROL / ON ICE</span>
        </div>
        <div className="freeze-eyebrow"><LockKeyhole size={13} /> MAINTENANCE MODE</div>
        <h1 id="freeze-heading">A little pause.<br /><span>A cooler comeback.</span></h1>
        <p className="freeze-description">Creators Control is on ice for now.<br />Admin and creator access is temporarily paused.</p>
        <div className="freeze-notice">
          <Snowflake size={20} className="shrink-0" />
          <div><strong>All access is frozen</strong><p>Already signed in? Your workspace is paused too.<br />Check back once maintenance has been lifted.</p></div>
          <ArrowUpRight size={18} className="freeze-notice-arrow" aria-hidden="true" />
        </div>
        <p className="freeze-small">No action needed. Just a moment off the clock.</p>
      </section>

      <footer className="freeze-footer"><span>CREATORS CONTROL</span><span>PAUSED. NOT GONE.</span><span>STATUS / FROZEN</span></footer>
    </main>
  );
}