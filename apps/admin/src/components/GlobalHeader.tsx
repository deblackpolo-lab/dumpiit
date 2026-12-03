import { useEffect, useRef, useState } from "react";
import { Button, Icon } from "./ui";

export function GlobalHeader({
  navigationOpen,
  onNavigation,
  onSearch,
  onNotifications,
  onAccount,
}: {
  navigationOpen: boolean;
  onNavigation: () => void;
  onSearch: (query: string) => void;
  onNotifications: () => void;
  onAccount: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key === "k") {
        event.preventDefault();
        input.current?.focus();
      }
    }
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, []);
  return (
    <header className="topbar" aria-label="Admin workspace">
      <Button
        className="mobile-menu icon-button"
        aria-label="Open navigation"
        aria-controls="admin-navigation"
        aria-expanded={navigationOpen}
        onClick={onNavigation}
      >
        <Icon name="menu" />
      </Button>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSearch(search);
        }}
        className="global-search"
        role="search"
        aria-label="Booking search"
      >
        <Icon name="search" />
        <label className="sr-only" htmlFor="global-search">
          Search bookings
        </label>
        <input
          ref={input}
          id="global-search"
          placeholder="Search bookings…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-keyshortcuts="Control+k Meta+k"
        />
        <kbd aria-hidden="true">Ctrl K</kbd>
      </form>
      <div className="header-actions">
        <Button
          className="icon-button"
          aria-label="Notifications"
          aria-haspopup="dialog"
          onClick={onNotifications}
        >
          <Icon name="bell" />
        </Button>
        <Button
          className="account-button"
          aria-label="Super Admin"
          aria-haspopup="dialog"
          onClick={onAccount}
        >
          <span className="header-avatar" aria-hidden="true">
            SA
          </span>
          <span className="header-account-label">Super Admin</span>
          <span className="header-chevron" aria-hidden="true">
            <Icon name="arrow" />
          </span>
        </Button>
      </div>
    </header>
  );
}
