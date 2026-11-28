import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { Button, Dialog, Icon } from "./ui";
import { useWorkspace, type Scenario } from "../data/MockWorkspace";
import { workspace } from "../data/fixtures";
import { area, serviceDate } from "@dumpiit/domain";
import { validReportReturn, validSupportReturn, validAdminReturn } from "../data/commands";
const groups = [
  {
    label: "Operations",
    items: [
      "Bookings",
      "Dispatch",
      "Routes & monitoring",
      "Attention",
      "Daily handover",
    ],
  },
  {
    label: "Services",
    items: ["Areas & calendar", "Catalogue & pricing", "Subscriptions"],
  },
  {
    label: "People & resources",
    items: [
      "Customers",
      "Employees",
      "Drivers & vehicles",
      "Vehicles",
      "Bins & washing",
    ],
  },
  {
    label: "Finance",
    items: [
      "Payments & reports",
      "Financial overview",
      "Expenses & purchasing",
      "Payroll & accounts",
    ],
  },
  { label: "Inventory & fuel", items: ["Stock & assets", "Office fuel"] },
  { label: "Administration", items: ["Support", "Settings"] },
];
const moduleIcons: Record<string, React.ComponentProps<typeof Icon>["name"]> = {
  Dispatch: "layers",
  "Routes & monitoring": "pin",
  "Areas & calendar": "pin",
  "Catalogue & pricing": "tag",
  Subscriptions: "repeat",
  Customers: "users",
  Employees: "users",
  Vehicles: "truck",
  "Drivers & vehicles": "truck",
  "Bins & washing": "bin",
  "Payments & reports": "wallet",
  "Financial overview": "wallet",
  "Expenses & purchasing": "wallet",
  "Payroll & accounts": "wallet",
  "Stock & assets": "box",
  "Office fuel": "fuel",
  "Support": "help",
  "Settings": "help",
  Attention: "info",
  "Daily handover": "calendar",
};
const destinations: Record<string, string> = {
  Bookings: "/bookings",
  Dispatch: "/dispatch",
  "Routes & monitoring": "/routes",
  Attention: "/attention",
  "Daily handover": "/handover",
  "Areas & calendar": "/areas",
  "Catalogue & pricing": "/catalogue",
  Subscriptions: "/subscriptions",
  Customers: "/customers",
  Employees: "/employees",
  Vehicles: "/vehicles",
  "Bins & washing": "/bins",
  "Drivers & vehicles": "/drivers",
  "Payments & reports": "/payments",
  "Financial overview": "/financial-overview",
  "Expenses & purchasing": "/expenses",
  "Payroll & accounts": "/salary-periods",
  "Stock & assets": "/stock",
  "Office fuel": "/fuel",
  "Support": "/support",
  "Settings": "/settings",
};
export function Layout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const input = useRef<HTMLInputElement>(null);
  const mock = useWorkspace();
  const [dialog, setDialog] = useState<
    "account" | "notifications" | "signout" | "reset" | null
  >(null);
  const [nav, setNav] = useState(false);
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
  useEffect(() => {
    document.title = `${location.pathname.startsWith("/bookings/") ? "Booking details" : (Object.keys(destinations).find((label) => destinations[label] === location.pathname) ?? "Dashboard")} · Dumpiit Admin`;
  }, [location.pathname]);
  function submit(event: React.FormEvent) {
    event.preventDefault();
    setNav(false);
    navigate(`/bookings${search ? `?q=${encodeURIComponent(search)}` : ""}`);
  }
  const navigation = (
    <>
      <NavLink
        aria-label="Dashboard"
        to="/"
        end
        className="nav-item"
        onClick={() => setNav(false)}
      >
        <Icon name="home" />
        <span>Dashboard</span>
      </NavLink>
      {groups.map((group) => (
        <div className="nav-group" key={group.label}>
          <p className="nav-group-label">{group.label}</p>
          {group.items.map((item) =>
            destinations[item] ? (
              <NavLink
                aria-label={item}
                key={item}
                to={destinations[item]}
                className="nav-item"
                onClick={() => setNav(false)}
              >
                <Icon
                  name={item === "Bookings" ? "calendar" : moduleIcons[item]}
                />
                <span>{item}</span>
              </NavLink>
            ) : (
              <div
                className="planned-wrap"
                key={item}
                tabIndex={0}
                aria-label={`${item} — not implemented in this milestone`}
              >
                <button className="nav-item planned" disabled tabIndex={-1}>
                  <span className="module-icon">
                    <Icon name={moduleIcons[item]} />
                  </span>
                  <span>{item}</span>
                  <span className="planned-mark" aria-hidden="true">
                    —
                  </span>
                </button>
                <span className="nav-tooltip">{item} · Not implemented</span>
              </div>
            ),
          )}
        </div>
      ))}
    </>
  );
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <aside
        id="admin-navigation"
        className={`sidebar ${nav ? "is-open" : ""}`}
        aria-label="Admin navigation"
      >
        <div className="workspace-name">
          <span className="brand-full">Dumpiit</span>
          <span className="brand-rail" aria-hidden="true">
            D
          </span>
          <Button
            variant="quiet"
            className="drawer-close icon-button"
            aria-label="Close navigation"
            onClick={() => setNav(false)}
          >
            <Icon name="close" />
          </Button>
        </div>
        <nav>{navigation}</nav>
        <div className="sidebar-footer">
          <p className="small secondary brand-full unavailable-note">
            Other modules unavailable
          </p>
          <Button onClick={() => setDialog("account")}>
            <span className="brand-full">Super Admin</span>
            <span className="brand-rail">SA</span>
          </Button>
        </div>
      </aside>
      <header className="topbar">
        <Button
          className="mobile-menu icon-button"
          aria-label="Open navigation"
          aria-controls="admin-navigation"
          aria-expanded={nav}
          onClick={() => setNav(true)}
        >
          <Icon name="menu" />
        </Button>
        <form onSubmit={submit} className="global-search" role="search">
          <label className="sr-only" htmlFor="global-search">
            Search bookings
          </label>
          <input
            ref={input}
            id="global-search"
            placeholder="Search bookings…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <kbd>Ctrl K</kbd>
        </form>
        <span className="mock-label">Mock workspace</span>
        <Button
          className="icon-button"
          aria-label="Notifications"
          onClick={() => setDialog("notifications")}
        >
          <Icon name="bell" />
        </Button>
        <Button className="account-button" onClick={() => setDialog("account")}>
          Super Admin
        </Button>
      </header>
      <main id="main" tabIndex={-1}>
        {validSupportReturn((location.state as { supportReturn?: unknown } | null)?.supportReturn) && <Link className="button secondary" to={validSupportReturn((location.state as { supportReturn?: unknown } | null)?.supportReturn)!}>Return to support</Link>}
        {validAdminReturn((location.state as {adminReturn?:unknown}|null)?.adminReturn)&&<Link className="button secondary" to={validAdminReturn((location.state as {adminReturn?:unknown}|null)?.adminReturn)!}>Return to administration</Link>}
        {validReportReturn(
          (location.state as { reportReturn?: unknown } | null)?.reportReturn,
        ) && (
          <Link
            className="button secondary"
            to={validReportReturn(
              (location.state as { reportReturn?: unknown } | null)
                ?.reportReturn,
            )!}
          >
            Return to financial report
          </Link>
        )}
        {children}
      </main>
      {dialog === "notifications" && (
        <Dialog title="Notifications" onClose={() => setDialog(null)}>
          <Link className="button secondary" to="/notifications" onClick={() => setDialog(null)}>Open notification history</Link>
        </Dialog>
      )}
      {dialog === "account" && (
        <Dialog title="Mock workspace" onClose={() => setDialog(null)}>
          <p className="secondary">Synthetic records · No live services</p>
          <p className="small secondary">
            Synthetic business records are saved in this browser. Reset Demo
            Data restores the original seed. Session and unsaved drafts stay in
            memory.
          </p>
          <label className="field">
            Preview state
            <select
              value={mock.scenario}
              onChange={(e) => mock.setScenario(e.target.value as Scenario)}
            >
              <option value="normal">Normal</option>
              <option value="loading">Loading</option>
              <option value="empty">Empty bookings</option>
              <option value="error">Load failure</option>
              <option value="crash">Render failure</option>
            </select>
          </label>
          <div className="field">
            <label htmlFor="mock-profile">Mock permission profile</label>
            <select
              id="mock-profile"
              value={mock.profile}
              onChange={(e) =>
                mock.setProfile(
                  e.target.value as "full" | "read-only" | "revoked",
                )
              }
            >
              <option value="full">Full mock Admin</option>
              <option value="read-only">Read-only mock Admin</option>
              <option value="support">Support operator mock scope</option>
              <option value="revoked">Revoked mock access</option>
            </select>
          </div>
          <label className="check-line">
            <input
              type="checkbox"
              checked={mock.nextWriteFailure}
              onChange={(e) => mock.setNextWriteFailure(e.target.checked)}
            />{" "}
            Fail next mock save
          </label>
          <label className="check-line">
            <input
              type="checkbox"
              checked={mock.business.pendingSync > 0}
              onChange={(e) =>
                mock.setPendingSyncFixture(e.target.checked ? 2 : 0)
              }
            />{" "}
            Two pending driver actions fixture
          </label>
          <div className="dialog-actions">
            <Button
              onClick={() => {
                mock.setSession("expired");
                setDialog(null);
              }}
            >
              Expire sample session
            </Button>
            <Button
              onClick={() => {
                mock.setAllowed(false);
                setDialog(null);
              }}
            >
              Remove sample permission
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                mock.refresh();
                mock.setAllowed(true);
                mock.setProfile("full");
                setDialog(null);
              }}
            >
              Restore normal preview
            </Button>
            <Button onClick={() => setDialog("signout")}>Sign out</Button>
            <Button onClick={() => setDialog("reset")}>Reset Demo Data</Button>
          </div>
          <p className="small secondary">
            These controls simulate states locally. They do not authenticate
            staff or change company permissions.
          </p>
        </Dialog>
      )}
      {dialog === "signout" && (
        <Dialog title="Sign out of mock Admin?" onClose={() => setDialog(null)}>
          <p>Local business records are retained for recovery in this tab.</p>
          <div className="dialog-actions">
            <Button onClick={() => setDialog(null)}>Keep working</Button>
            <Button
              onClick={() => {
                mock.setSession("signed-out");
                setDialog(null);
                navigate("/access", {
                  replace: true,
                  state: {
                    returnTo: location.pathname + location.search,
                    returnState: location.state,
                  },
                });
              }}
            >
              Sign out
            </Button>
          </div>
        </Dialog>
      )}
      {dialog === "reset" && (
        <Dialog title="Restore synthetic seed?" onClose={() => setDialog(null)}>
          <p>
            This replaces browser-saved synthetic assignments, progress,
            investigations, area/calendar configuration, handover reviews,
            catalogue, plans and pricing with the original seed. Unsaved drafts
            are cleared too.
          </p>
          <div className="dialog-actions">
            <Button onClick={() => setDialog(null)}>Keep local work</Button>
            <Button
              disabled={mock.profile !== "full"}
              onClick={() => {
                const result = mock.reset();
                if (result.ok) {
                  setDialog(null);
                  navigate("/");
                }
              }}
            >
              Confirm Reset Demo Data
            </Button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
export function PageHeading({
  title,
  back,
  children,
  backLabel = "Back to bookings",
  date = workspace.date,
}: {
  title: string;
  back?: () => void;
  children?: ReactNode;
  backLabel?: string;
  date?: string;
}) {
  const { business } = useWorkspace();
  const currentArea = business.areas.find((a) => a.id === "SUB-BA01");
  const community =
    business.communities.find((c) => c.id === currentArea?.communityId)?.name ??
    workspace.community;
  return (
    <div className="page-heading">
      <div>
        {back && (
          <Button variant="quiet" className="back-button" onClick={back}>
            <Icon name="back" />
            {backLabel}
          </Button>
        )}
        <h1>{title}</h1>
        <p>
          {date === workspace.date
            ? workspace.dateLabel
            : serviceDate(date, false)}{" "}
          · {community} / {currentArea?.name ?? workspace.subarea} · Updated{" "}
          {workspace.updated}
        </p>
      </div>
      {children}
    </div>
  );
}
export function WorkspaceContext({
  date = workspace.date,
}: { date?: string } = {}) {
  const { business } = useWorkspace();
  const subarea = business.areas.find((a) => a.id === "SUB-BA01");
  const community =
    business.communities.find((c) => c.id === subarea?.communityId)?.name ??
    workspace.community;
  return (
    <div className="context-chip">
      {serviceDate(date, false)} ·{" "}
      {area({
        community,
        subarea: subarea?.name ?? workspace.subarea,
        address: "",
      })}
    </div>
  );
}
export function SessionBoundary({ children }: { children: ReactNode }) {
  const mock = useWorkspace();
  const location = useLocation();
  const navigate = useNavigate();
  if (mock.session !== "active")
    return (
      <div className="state-panel">
        <h1>{mock.session === "expired" ? "Session expired" : "Signed out"}</h1>
        <p>The selected view and sample records are retained.</p>
        <Button
          variant="primary"
          onClick={() =>
            navigate("/access", {
              replace: true,
              state: {
                returnTo: location.pathname + location.search,
                returnState: location.state,
              },
            })
          }
        >
          Resume sample session
        </Button>
      </div>
    );
  if (!mock.allowed || mock.profile === "revoked" || !mock.actor.active)
    return (
      <div className="state-panel" role="alert">
        <h1>Access unavailable</h1>
        <p>This simulated account cannot view operational records.</p>
        <div className="dialog-actions">
          <Link className="button secondary" to="/">
            Dashboard
          </Link>
          <Button
            onClick={() => {
              mock.setAllowed(true);
              mock.setProfile("full");
            }}
          >
            Restore sample permission
          </Button>
        </div>
      </div>
    );
  return children;
}
