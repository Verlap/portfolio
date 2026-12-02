import { profile, type PortfolioContent } from "@/content";

export function SiteFooter({ content }: { content: PortfolioContent }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-6 py-8 text-small text-ink-muted sm:px-8">
        <p>
          © {profile.name}. {content.footer.rights}
        </p>
      </div>
    </footer>
  );
}
