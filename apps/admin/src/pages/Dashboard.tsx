import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import {
  money,
  activeAssignment,
  dayAvailability,
  binPosition,
  serviceDate,
  eligibleForAssignment,
  auditScopeAllowed,
  financialSnapshot,
  purchasingSummary,
  salaryView,
  inventoryExceptions,
  fuelExceptions,
} from "@dumpiit/domain";
import { Icon } from "../components/ui";
import { useWorkspace } from "../data/MockWorkspace";
import { workspace } from "../data/fixtures";
import { dashboard } from "../data/selectors";

type IconName = ComponentProps<typeof Icon>["name"];
function Panel({
  title,
  icon,
  action,
  children,
  className = "",
}: {
  title: string;
  icon: IconName;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`dashboard-panel ${className}`}>
      <div className="dashboard-panel-heading">
        <h2>
          <Icon name={icon} />
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}
function SourceLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="dashboard-source-link" to={to}>
      {children}
      <Icon name="arrow" />
    </Link>
  );
}
function SummaryTile({
  title,
  icon,
  href,
  label,
  value,
  children,
}: {
  title: string;
  icon: IconName;
  href: string;
  label: string;
  value: string;
  children: ReactNode;
}) {
  return (
    <section className="dashboard-source-tile" aria-label={title + " summary"}>
      <span className="dashboard-source-icon">
        <Icon name={icon} />
      </span>
      <div>
        <h3>
          <Link to={href}>{title}</Link>
        </h3>
        <p>{label}</p>
        <strong>{value}</strong>
        <div className="dashboard-source-detail">{children}</div>
      </div>
    </section>
  );
}
function activityTime(value: string) {
  const parsed = Date.parse(
    value.replace(" · ", " ") + (value.includes("T") ? "" : " UTC"),
  );
  return Number.isFinite(parsed) ? parsed : 0;
}
function activityLabel(value: string) {
  const parsed = activityTime(value);
  if (!parsed) return value;
  const date = new Date(parsed);
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(date);
  return date.toISOString().slice(0, 10) === workspace.date
    ? time
    : `${new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(date)} · ${time}`;
}

export default function Dashboard() {
  const { records, business, actor } = useWorkspace();
  const stats = dashboard(records, business);
  const operations = financialSnapshot(business, "Operational source");
  const purchasing = purchasingSummary(business);
  const payrollAllowed =
    actor.permissions.includes("money-read") &&
    actor.permissions.includes("payroll-read");
  const salaryLines = business.treasuryBase.lines
    .filter((line) => line.periodId === "SAL-FEB-DEMO-01")
    .map((line) => salaryView(business, line.id));
  const payrollKnown =
    salaryLines.length > 0 && salaryLines.every((line) => line !== undefined);
  const salaryTotal = payrollKnown
    ? salaryLines.reduce((n, line) => n + line!.total, 0)
    : null;
  const salaryPaid = payrollKnown
    ? salaryLines.reduce((n, line) => n + line!.paid, 0)
    : null;
  const stockAllowed = actor.permissions.includes("inventory-read"),
    fuelAllowed = actor.permissions.includes("fuel-read");
  const stockIssues = stockAllowed
    ? inventoryExceptions(business).length
    : null;
  const fuelIssues = fuelAllowed ? fuelExceptions(business).length : null;
  const calendar = dayAvailability(business, "SUB-BA01", workspace.date);
  const bins = business.bins.filter(
    (b) => b.originalTaken && !b.originalReturned,
  );
  const readyBins = bins.filter(
    (b) => binPosition(business, b.binId)?.stage === "Ready",
  ).length;
  const washingBins = bins.filter((b) => b.washing === "Washing").length;
  const temporaryBins = business.bins.filter(
    (b) => b.temporaryId && !b.temporaryRetrieved,
  ).length;
  const drivers = business.drivers.filter(
    (d) =>
      d.authorised &&
      d.available &&
      !business.assignments.some(
        (a) => a.driverId === d.id && activeAssignment(business, a),
      ),
  );
  const selected = records.filter((b) => b.date === workspace.date);
  const recent = selected.slice(0, 3);
  const activity = [...business.activity]
    .filter((event) => auditScopeAllowed(business, event, actor))
    .sort((a, b) => activityTime(b.time) - activityTime(a.time))
    .slice(0, 4);
  const area = business.areas.find((a) => a.id === "SUB-BA01");
  const community = business.communities.find(
    (c) => c.id === area?.communityId,
  );
  const areaName = `${community?.name ?? workspace.community} / ${area?.name ?? workspace.subarea}`;
  const days = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(workspace.date + "T12:00:00Z");
    day.setUTCDate(day.getUTCDate() - 6 + index);
    const date = day.toISOString().slice(0, 10);
    const bookings = records.filter(
      (b) => b.date === date && b.areaId === "SUB-BA01",
    );
    return {
      date,
      day: day.getUTCDate(),
      label: new Intl.DateTimeFormat("en-GB", {
        weekday: "short",
        timeZone: "UTC",
      }).format(day),
      bookings,
    };
  });
  const areaRows = [
    {
      label: "Scheduled",
      query: "status=Confirmed",
      count: (items: typeof records) =>
        items.filter((b) => b.booking === "Confirmed").length,
    },
    {
      label: "Completed",
      query: "status=Confirmed&collection=Completed",
      count: (items: typeof records) =>
        items.filter(
          (b) => b.booking === "Confirmed" && b.collection === "Completed",
        ).length,
    },
    {
      label: "In progress",
      query: "status=Confirmed&collection=In+progress",
      count: (items: typeof records) =>
        items.filter(
          (b) => b.booking === "Confirmed" && b.collection === "In progress",
        ).length,
    },
    {
      label: "Unassigned",
      query: "assignment=eligible",
      count: (items: typeof records) =>
        items.filter(eligibleForAssignment).length,
    },
    {
      label: "Resolution",
      query: "status=Needs+resolution",
      count: (items: typeof records) =>
        items.filter((b) => b.booking === "Needs resolution").length,
    },
  ];
  const collectionStates = [
    { label: "Completed", count: stats.completed },
    { label: "In progress", count: stats.inProgress },
    { label: "Not started", count: stats.notStarted },
    { label: "Needs attention", count: stats.needsAttention },
  ];
  const maxBar = Math.max(1, ...collectionStates.map((s) => s.count));
  const metrics = [
    {
      label: "Scheduled collections",
      value: stats.scheduled,
      note: "Confirmed bookings",
      icon: "calendar",
      to: "/bookings?status=Confirmed",
    },
    {
      label: "Completed",
      value: stats.completed,
      note: "Collection only",
      icon: "check",
      to: "/bookings?status=Confirmed&collection=Completed",
    },
    {
      label: "In progress",
      value: stats.inProgress,
      note: "Active collections",
      icon: "layers",
      to: "/bookings?status=Confirmed&collection=In+progress",
    },
    {
      label: "Exceptions",
      value: stats.criticalCount,
      note: "Workspace issues",
      icon: "info",
      to: "/attention",
    },
    {
      label: "Unassigned",
      value: stats.ready.length,
      note: "Ready for dispatch",
      icon: "bin",
      to: "/bookings?assignment=eligible",
    },
  ] as const;
  return (
    <div className="dashboard-reference dashboard-v3">
      <div className="dashboard-reference-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Selected service day · Updated {workspace.updated}</p>
        </div>
        <div className="dashboard-context-links">
          <Link to={`/calendar?area=SUB-BA01&date=${workspace.date}`}>
            <Icon name="calendar" />
            {serviceDate(workspace.date, false)}
          </Link>
          <Link to="/areas/SUB-BA01">
            <Icon name="pin" />
            {areaName}
          </Link>
        </div>
      </div>
      <div className="dashboard-kpis">
        {metrics.map((metric, index) => (
          <Link
            key={metric.label}
            className={`metric dashboard-kpi${index === 4 ? " dashboard-kpi-featured" : ""}${index === 3 ? " dashboard-kpi-warning" : ""}`}
            to={metric.to}
          >
            <span className="dashboard-kpi-icon">
              <Icon name={metric.icon} />
            </span>
            <span className="dashboard-kpi-body">
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              <small>{metric.note}</small>
            </span>
            {index === 4 && (
              <span className="dashboard-kpi-arrow">
                <Icon name="arrow" />
              </span>
            )}
          </Link>
        ))}
      </div>
      <div className="dashboard-middle">
        <Panel
          title="Collection progress"
          icon="layers"
          className="dashboard-progress"
          action={
            <SourceLink to="/bookings?status=Confirmed">
              Source bookings
            </SourceLink>
          }
        >
          <p className="dashboard-panel-context">
            {stats.scheduled} confirmed collections · Selected day
          </p>
          <figure className="dashboard-chart">
            <div className="dashboard-chart-axis" aria-hidden="true">
              <span>{maxBar}</span>
              <span>{maxBar / 2}</span>
              <span>0</span>
            </div>
            <div className="dashboard-chart-bars">
              {collectionStates.map((item) => (
                <div className="dashboard-chart-column" key={item.label}>
                  <div className="dashboard-chart-track">
                    <div
                      className="dashboard-chart-bar"
                      role="meter"
                      aria-label={`${item.label} collections`}
                      aria-valuenow={item.count}
                      aria-valuemin={0}
                      aria-valuemax={maxBar}
                      style={{ height: `${(item.count / maxBar) * 100}%` }}
                    >
                      <strong>{item.count}</strong>
                    </div>
                  </div>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            <figcaption className="sr-only">
              Current confirmed collection counts:{" "}
              {collectionStates
                .map((item) => `${item.label}: ${item.count}`)
                .join("; ")}
              . No historical trend is implied.
            </figcaption>
          </figure>
        </Panel>
        <Panel title="Area activity" icon="pin" className="dashboard-area">
          <p className="dashboard-panel-context">{areaName} · Booked dates</p>
          <div className="dashboard-heatmap-wrap">
            <table
              className="dashboard-heatmap"
              aria-label="Loaded booking activity for Spintex / Baatsona"
            >
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">State</span>
                  </th>
                  {days.map((day) => (
                    <th scope="col" key={day.date}>
                      <span>{day.label}</span>
                      <small>{day.day}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {areaRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {days.map((day) => {
                      const count = row.count(day.bookings);
                      return (
                        <td
                          key={day.date}
                          className={
                            !day.bookings.length
                              ? "heatmap-unloaded"
                              : count > 0
                                ? "heatmap-recorded"
                                : "heatmap-zero"
                          }
                        >
                          {day.bookings.length ? (
                            <Link
                              to={`/bookings?area=SUB-BA01&date=${day.date}&${row.query}`}
                              aria-label={`${row.label}: ${count}, ${day.date}; open source bookings`}
                            >
                              {count}
                            </Link>
                          ) : (
                            <span title="No loaded bookings">
                              <span aria-hidden="true">—</span>
                              <span className="sr-only">
                                No loaded bookings
                              </span>
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="dashboard-data-note">— No loaded bookings</p>
        </Panel>
        <Panel
          title="Recent activity"
          icon="info"
          className="dashboard-activity"
          action={
            actor.permissions.includes("audit-read") ? (
              <SourceLink to="/audit">View all</SourceLink>
            ) : undefined
          }
        >
          <ul>
            {activity.map((event, index) => (
              <li key={event.id}>
                <span className={`dashboard-event-icon event-tone-${index}`}>
                  <Icon
                    name={
                      event.event.toLowerCase().includes("completed")
                        ? "check"
                        : event.event.toLowerCase().includes("payment")
                          ? "wallet"
                          : "layers"
                    }
                  />
                </span>
                <Link
                  to={
                    event.bookingIds[0]
                      ? `/bookings/${event.bookingIds[0]}`
                      : "/audit"
                  }
                  title={event.event}
                >
                  <strong>{event.event.split(/[;.]/)[0]}</strong>
                  <span>{event.sourceId}</span>
                </Link>
                <time title={event.time}>{activityLabel(event.time)}</time>
              </li>
            ))}
          </ul>
          {!activity.length && (
            <p className="dashboard-empty">
              {actor.permissions.includes("audit-read")
                ? "No permitted accepted activity in this workspace."
                : "Activity access unavailable for this mock profile."}
            </p>
          )}
        </Panel>
      </div>
      <div className="dashboard-bottom">
        <Panel
          title="Recent bookings"
          icon="calendar"
          className="dashboard-bookings"
          action={<SourceLink to="/bookings">View all</SourceLink>}
        >
          <div
            className="dashboard-bookings-scroll"
            role="region"
            aria-label="Recent bookings table"
            tabIndex={0}
          >
            <table>
              <thead>
                <tr>
                  <th>
                    Customer
                    <span className="dashboard-compact-service">
                      {" "}
                      / service
                    </span>
                  </th>
                  <th>Service</th>
                  <th>Area</th>
                  <th>Date / window</th>
                  <th>Collection</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((booking, index) => (
                  <tr key={booking.id}>
                    <td>
                      <Link
                        className="dashboard-customer"
                        to={`/bookings/${booking.id}`}
                      >
                        <span
                          className={`dashboard-customer-avatar avatar-tone-${index}`}
                          aria-hidden="true"
                        >
                          {booking.customer
                            .split(" ")
                            .map((word) => word[0])
                            .slice(0, 2)
                            .join("")}
                        </span>
                        <span>
                          {booking.customer}
                          <small className="dashboard-compact-service">
                            {booking.washing
                              ? "Collection + washing"
                              : "Collection"}
                          </small>
                        </span>
                      </Link>
                    </td>
                    <td>
                      {booking.washing ? "Collection + washing" : "Collection"}
                    </td>
                    <td>{booking.location.subarea}</td>
                    <td>
                      {serviceDate(booking.date, false).replace(" 2027", "")}
                      <small>{booking.window}</small>
                    </td>
                    <td>
                      <span
                        className={`status-pill ${booking.collection === "Completed" ? "status-success" : booking.collection === "In progress" ? "status-lavender" : "status-neutral"}`}
                      >
                        {booking.collection}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!recent.length && (
            <p className="dashboard-empty">
              No loaded bookings for this service day.{" "}
              <Link to="/bookings">Open bookings</Link>
            </p>
          )}
        </Panel>
        <Panel
          title="Fleet & resources"
          icon="truck"
          className="dashboard-fleet"
        >
          <div className="dashboard-fleet-grid">
            <Link to="/vehicles" className="dashboard-resource">
              <span className="dashboard-resource-icon">
                <Icon name="truck" />
              </span>
              <span>Vehicles</span>
              <strong>{business.vehicles.length}</strong>
              <small>
                {
                  business.vehicles.filter(
                    (v) => v.available && v.status === "Available",
                  ).length
                }{" "}
                marked available
              </small>
            </Link>
            <Link to="/drivers" className="dashboard-resource">
              <span className="dashboard-resource-icon">
                <Icon name="users" />
              </span>
              <span>Drivers</span>
              <strong>{business.drivers.length}</strong>
              <small>{drivers.length} available, unassigned</small>
            </Link>
            <Link to="/bins" className="dashboard-resource">
              <span className="dashboard-resource-icon">
                <Icon name="bin" />
              </span>
              <span>Company bins</span>
              <strong>{business.physicalBins.length}</strong>
              <small>{washingBins} currently washing</small>
            </Link>
          </div>
        </Panel>
      </div>
      <div className="dashboard-follow-up">
        <Panel
          title="Ready to assign"
          icon="layers"
          className="dashboard-ready"
          action={<SourceLink to="/dispatch">Open dispatch</SourceLink>}
        >
          <div className="dashboard-ready-list">
            {stats.ready.map((booking) => (
              <Link
                key={booking.id}
                aria-label={`Open ${booking.customer}`}
                to={`/bookings/${booking.id}`}
                state={{ from: "/bookings?assignment=eligible" }}
              >
                <strong>{booking.customer}</strong>
                <span>
                  {booking.id} ·{" "}
                  {booking.payment === "Covered"
                    ? "Monthly collection covered"
                    : `Paid ${money(booking.paidPesewas)}`}
                </span>
                <span className="dashboard-ready-open">Open</span>
              </Link>
            ))}
          </div>
          {!stats.ready.length && (
            <p className="secondary">
              No eligible unassigned collections for this day.
            </p>
          )}
          <div className="dashboard-ready-footer">
            <p className="dashboard-data-note">
              {drivers.length} company driver available
              {drivers.length
                ? ` · ${drivers.map((d) => d.name).join(", ")}`
                : ""}
            </p>
            <Link className="dashboard-dispatch-action" to="/dispatch">
              Open dispatch
            </Link>
          </div>
        </Panel>
        <Panel
          title="Bin obligations"
          icon="bin"
          className="dashboard-bins"
          action={<SourceLink to="/routes?view=bins">View bin work</SourceLink>}
        >
          <dl className="dashboard-bin-obligations">
            <div className="dashboard-bin-count">
              <dt>Original returns</dt>
              <dd>{bins.length}</dd>
            </div>
            <div>
              <dt>Originals ready for return</dt>
              <dd>{readyBins}</dd>
            </div>
            <div>
              <dt>Originals being washed</dt>
              <dd>{washingBins}</dd>
            </div>
            <div>
              <dt>Temporary bins to retrieve</dt>
              <dd>{temporaryBins}</dd>
            </div>
          </dl>
        </Panel>
        <Panel
          title="Attention"
          icon="info"
          className="dashboard-attention"
          action={
            <SourceLink to="/attention">Review all exceptions</SourceLink>
          }
        >
          {stats.exceptions.length ? (
            stats.exceptions.map((booking) => (
              <Link
                className="dashboard-attention-link"
                key={booking.id}
                to={`/bookings/${booking.id}`}
              >
                <span>
                  <strong>{booking.customer}</strong>
                  <small>
                    {booking.id} · {booking.booking}
                  </small>
                </span>
                <Icon name="arrow" />
              </Link>
            ))
          ) : (
            <p className="secondary">No booking exceptions for this day.</p>
          )}
          <p className="dashboard-data-note">
            {calendar.reserved.collections} /{" "}
            {calendar.limits.collections ?? "unresolved"} collection
            reservations · {calendar.remaining ?? "Unresolved"} remaining
            synthetic slots ·{" "}
            <Link to={`/calendar?area=SUB-BA01&date=${workspace.date}`}>
              Service calendar
            </Link>
          </p>
        </Panel>
      </div>
      <section
        className="dashboard-retained-summaries"
        aria-label="Financial, stock and fuel sources"
      >
        <div className="dashboard-sources-heading">
          <h2>
            <Icon name="layers" />
            Financial, stock &amp; fuel sources
          </h2>
          <SourceLink to="/financial-overview">View details</SourceLink>
        </div>
        <div className="dashboard-summary-grid">
          <SummaryTile
            title="Settlement"
            icon="wallet"
            href="/payments"
            label="Operational known receipts"
            value={money(operations.gross)}
          >
            Retained: {money(operations.retained)}
            {operations.unknownAccepted > 0 && (
              <> · {operations.unknownAccepted} unknown</>
            )}
          </SummaryTile>
          <SummaryTile
            title="Purchasing"
            icon="wallet"
            href="/expenses"
            label="Provisional source costs"
            value={money(purchasing.provisional)}
          >
            O7 pending · Disputed: {money(purchasing.disputed)}
          </SummaryTile>
          <SummaryTile
            title="Payroll"
            icon="users"
            href="/salary-periods/SAL-FEB-DEMO-01"
            label={
              payrollAllowed
                ? "February obligations"
                : "Payroll access unavailable"
            }
            value={payrollAllowed ? money(salaryTotal) : "—"}
          >
            {payrollAllowed ? (
              <Link to="/money-accounts">
                Paid: {money(salaryPaid)} · Cashbook
              </Link>
            ) : (
              "Restricted source"
            )}
          </SummaryTile>
          <SummaryTile
            title="Stock & Fuel"
            icon="box"
            href={stockAllowed ? "/stock" : "/fuel"}
            label={
              stockAllowed
                ? "Inventory exceptions"
                : "Inventory access unavailable"
            }
            value={stockIssues === null ? "—" : String(stockIssues)}
          >
            {fuelAllowed ? (
              <Link to="/fuel">Fuel exceptions: {fuelIssues} · Open fuel</Link>
            ) : (
              "Fuel access unavailable"
            )}
          </SummaryTile>
        </div>
      </section>
    </div>
  );
}
