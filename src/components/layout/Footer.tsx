import type { Profile } from "@/config/site";
import type { Dictionary } from "@/content/ui";

export function Footer({ t, profile }: { t: Dictionary; profile: Profile }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="slogan">{t.slogan}</p>
        <div className="footer-line">
          <span>© {new Date().getFullYear()} {profile.display_name}, {profile.location}</span>
          <a href="#main">{t.top}</a>
        </div>
      </div>
    </footer>
  );
}
