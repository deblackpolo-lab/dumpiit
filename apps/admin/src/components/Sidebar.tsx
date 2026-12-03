import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router";
import { Dialog, Icon } from "./ui";
import type { SidebarMode } from "./sidebarPreference";

type Destination = {
  label: string;
  route: string;
  icon: React.ComponentProps<typeof Icon>["name"];
};
const groups: { label: string; items: Destination[] }[] = [
  {
    label: "Operations",
    items: [
      { label: "Bookings", route: "/bookings", icon: "calendar" },
      { label: "Dispatch", route: "/dispatch", icon: "layers" },
      { label: "Routes & monitoring", route: "/routes", icon: "pin" },
      { label: "Attention", route: "/attention", icon: "info" },
      { label: "Daily handover", route: "/handover", icon: "calendar" },
    ],
  },
  {
    label: "Services",
    items: [
      { label: "Areas & calendar", route: "/areas", icon: "pin" },
      { label: "Catalogue & pricing", route: "/catalogue", icon: "tag" },
      { label: "Subscriptions", route: "/subscriptions", icon: "repeat" },
    ],
  },
  {
    label: "People & resources",
    items: [
      { label: "Customers", route: "/customers", icon: "users" },
      { label: "Employees", route: "/employees", icon: "users" },
      { label: "Drivers & vehicles", route: "/drivers", icon: "truck" },
      { label: "Vehicles", route: "/vehicles", icon: "truck" },
      { label: "Bins & washing", route: "/bins", icon: "bin" },
    ],
  },
  {
    label: "Finance",
    items: [
      { label: "Payments & reports", route: "/payments", icon: "wallet" },
      {
        label: "Financial overview",
        route: "/financial-overview",
        icon: "wallet",
      },
      { label: "Reports", route: "/reports", icon: "layers" },
      { label: "Expenses & purchasing", route: "/expenses", icon: "wallet" },
      { label: "Payroll & accounts", route: "/salary-periods", icon: "wallet" },
    ],
  },
  {
    label: "Inventory & fuel",
    items: [
      { label: "Stock & assets", route: "/stock", icon: "box" },
      { label: "Office fuel", route: "/fuel", icon: "fuel" },
    ],
  },
  {
    label: "Administration",
    items: [
      { label: "Support", route: "/support", icon: "help" },
      { label: "Settings", route: "/settings", icon: "help" },
    ],
  },
];
const dashboard: Destination = { label: "Dashboard", route: "/", icon: "home" };
const relatedRoutes: Record<string, string[]> = {
  "/areas": ["/calendar"],
  "/catalogue": ["/plans", "/pricing", "/price-preview"],
  "/bins": ["/washing", "/returns"],
  "/payments": ["/refunds", "/reconciliation", "/settlements"],
  "/financial-overview": [
    "/income-ledger",
    "/financial-adjustments",
    "/profit-loss",
  ],
  "/expenses": ["/suppliers", "/purchases"],
  "/salary-periods": ["/staff-funds", "/money-accounts"],
  "/stock": ["/stock-movements", "/stock-counts", "/assets", "/incidents"],
  "/fuel": ["/fuel-purchases", "/fuel-issues", "/fuel-counts"],
  "/support": ["/service-recovery", "/notifications", "/deletion-requests"],
  "/settings": [
    "/roles",
    "/audit",
    "/imports",
    "/system-recovery",
    "/media-cleanup",
    "/access",
  ],
};
type Tooltip = {
  label: string;
  anchor: HTMLElement;
  top: number;
  left: number;
  placement: "brand" | "side";
};

export function Sidebar({
  phone,
  open,
  mode,
  onToggle,
  onClose,
  onAccount,
}: {
  phone: boolean;
  open: boolean;
  mode: SidebarMode;
  onToggle: () => void;
  onClose: () => void;
  onAccount: () => void;
}) {
  const collapsed = !phone && mode === "collapsed";
  const { pathname } = useLocation();
  useEffect(() => {
    if (!phone || !open) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [phone, open]);
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);
  useEffect(() => {
    if (!tooltip) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTooltip(null);
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [tooltip]);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  useEffect(() => () => clearTimeout(hideTimer.current), []);
  function reveal(anchor: HTMLElement, label: string) {
    clearTimeout(hideTimer.current);
    if (!collapsed) return;
    const box = anchor.getBoundingClientRect();
    const brand = anchor.classList.contains("sidebar-brand");
    const topbar = document.querySelector(".topbar")?.getBoundingClientRect();
    setTooltip({
      label,
      anchor,
      top: brand ? (topbar?.bottom ?? box.bottom) + 1 : box.y + box.height / 2,
      left: box.right + 12,
      placement: brand ? "brand" : "side",
    });
  }
  function leave(anchor: HTMLElement) {
    if (document.activeElement === anchor) return;
    hideTimer.current = setTimeout(() => setTooltip(null), 150);
  }
  function link(item: Destination) {
    const active =
      item.route === "/"
        ? pathname === "/"
        : [item.route, ...(relatedRoutes[item.route] ?? [])].some(
            (route) => pathname === route || pathname.startsWith(route + "/"),
          );
    return (
      <Link
        key={item.route}
        to={item.route}
        aria-label={item.label}
        className={`nav-item admin-nav-link${active ? " active" : ""}`}
        aria-current={active ? "page" : undefined}
        onMouseEnter={(event) => reveal(event.currentTarget, item.label)}
        onMouseLeave={(event) => leave(event.currentTarget)}
        onFocus={(event) => reveal(event.currentTarget, item.label)}
        onBlur={() => setTooltip(null)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setTooltip(null);
        }}
        onClick={() => {
          setTooltip(null);
          onClose();
        }}
      >
        <Icon name={item.icon} />
        <span className="nav-label">{item.label}</span>
      </Link>
    );
  }
  const contents = (
    <>
      <div className="sidebar-brand-row">
        <button
          type="button"
          className="sidebar-brand"
          aria-label={
            phone
              ? "Close navigation"
              : collapsed
                ? "Expand sidebar"
                : "Collapse sidebar"
          }
          aria-expanded={phone ? open : !collapsed}
          aria-controls="sidebar-destinations"
          onClick={() => {
            setTooltip(null);
            if (phone) onClose();
            else onToggle();
          }}
          onMouseEnter={(event) =>
            reveal(
              event.currentTarget,
              collapsed ? "Expand sidebar" : "Collapse sidebar",
            )
          }
          onMouseLeave={(event) => leave(event.currentTarget)}
          onFocus={(event) =>
            reveal(
              event.currentTarget,
              collapsed ? "Expand sidebar" : "Collapse sidebar",
            )
          }
          onBlur={() => setTooltip(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setTooltip(null);
          }}
        >
          <span className="sidebar-brand-full" aria-hidden="true">
            Dumpiit<small>Super Admin</small>
          </span>
          <span className="sidebar-brand-mark" aria-hidden="true">
            D
          </span>
          <span className="sidebar-toggle-icon" aria-hidden="true">
            <Icon name="arrow" />
          </span>
        </button>
      </div>
      <nav
        id="sidebar-destinations"
        aria-label="Workspace destinations"
        onScroll={() => {
          if (tooltip && document.activeElement === tooltip.anchor)
            reveal(tooltip.anchor, tooltip.label);
          else setTooltip(null);
        }}
      >
        {link(dashboard)}
        {groups.map((group) => (
          <section
            className="admin-nav-group"
            aria-label={group.label}
            key={group.label}
          >
            <h2 className="nav-group-label">{group.label}</h2>
            {group.items.map(link)}
          </section>
        ))}
      </nav>
      <div className="sidebar-account-area">
        <button
          type="button"
          className="nav-item sidebar-account"
          aria-label="Account and administrative controls"
          onMouseEnter={(event) =>
            reveal(event.currentTarget, "Account controls")
          }
          onMouseLeave={(event) => leave(event.currentTarget)}
          onFocus={(event) => reveal(event.currentTarget, "Account controls")}
          onBlur={() => setTooltip(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setTooltip(null);
          }}
          onClick={() => {
            setTooltip(null);
            onClose();
            onAccount();
          }}
        >
          <span className="sidebar-avatar" aria-hidden="true">
            SA
          </span>
          <span className="nav-label">
            Super Admin<small>Account controls</small>
          </span>
        </button>
      </div>
    </>
  );
  return (
    <>
      {phone ? (
        open && (
          <Dialog
            title="Admin navigation"
            className="navigation-dialog admin-navigation-drawer"
            onClose={onClose}
          >
            <div id="admin-navigation" className="admin-drawer-content">
              {contents}
            </div>
          </Dialog>
        )
      ) : (
        <aside
          id="admin-navigation"
          className="sidebar admin-sidebar"
          aria-label="Admin navigation"
          data-collapsed={collapsed}
        >
          {contents}
        </aside>
      )}
      {collapsed &&
        tooltip &&
        createPortal(
          <span
            className="sidebar-label-tooltip"
            role="tooltip"
            data-placement={tooltip.placement}
            style={{ top: tooltip.top, left: tooltip.left }}
            onMouseEnter={() => clearTimeout(hideTimer.current)}
            onMouseLeave={() => leave(tooltip.anchor)}
          >
            {tooltip.label}
          </span>,
          document.body,
        )}
    </>
  );
}
