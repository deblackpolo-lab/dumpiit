import { InventorySummary } from "./Inventory";
import { FuelSummary } from "./Fuel";
import { TreasurySummary } from "./Treasury";
import { PurchasingSummary } from "./Purchasing";
import { Link } from "react-router";
import {
  money,
  activeAssignment,
  dayAvailability,
  binPosition,
} from "@dumpiit/domain";
import { PageHeading, WorkspaceContext } from "../components/Layout";
import { Card, Icon } from "../components/ui";
import { useWorkspace } from "../data/MockWorkspace";
import { workspace } from "../data/fixtures";
import { dashboard } from "../data/selectors";
import { FinancialSummary } from "./Finance";
export default function Dashboard() {
  const { records, business } = useWorkspace();
  const stats = dashboard(records, business);
  const calendar = dayAvailability(business, "SUB-BA01", workspace.date);
  const bins = business.bins.filter(
    (b) => b.originalTaken && !b.originalReturned,
  );
  const drivers = business.drivers.filter(
    (d) =>
      d.authorised &&
      d.available &&
      !business.assignments.some(
        (a) => a.driverId === d.id && activeAssignment(business, a),
      ),
  );
  const metrics = [
    ["Scheduled collections", stats.scheduled, "status=Confirmed"],
    ["Completed", stats.completed, "collection=Completed"],
    ["Unassigned", stats.ready.length, "assignment=eligible"],
    ["In progress", stats.inProgress, "collection=In+progress"],
    ["Original returns", bins.length, null],
    ["Exceptions", stats.criticalCount, "attention"],
  ] as const;
  return (
    <>
      <PageHeading title="Dashboard">
        <WorkspaceContext />
      </PageHeading>
      <p className="table-context">
        {calendar.reserved.collections} /{" "}
        {calendar.limits.collections ?? "unresolved"} collection reservations ·{" "}
        {calendar.remaining ?? "Unresolved"} remaining synthetic slots ·{" "}
        <Link to={`/calendar?area=SUB-BA01&date=${workspace.date}`}>
          Service calendar
        </Link>
      </p>
      <div className="metrics">
        {metrics.map(([label, value, filter]) =>
          filter ? (
            <Link
              className="metric"
              to={filter === "attention" ? "/attention" : `/bookings?${filter}`}
              key={label}
            >
              <span>{label}</span>
              <strong>{value}</strong>
            </Link>
          ) : (
            <div className="metric" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ),
        )}
      </div>
      <div className="dashboard-grid">
        <Card title="Collection progress">
          <p className="small secondary">
            {stats.scheduled} confirmed collections · Selected day
          </p>
          <div className="progress-rows">
            {[
              ["Completed", stats.completed],
              ["In progress", stats.inProgress],
              ["Not started", stats.notStarted],
              ...(stats.needsAttention
                ? [["Needs attention", stats.needsAttention]]
                : []),
            ].map(([label, count], index) => (
              <div className="progress-row" key={label}>
                <span>{label}</span>
                <div
                  className={`progress-track tone-${index}`}
                  role="meter"
                  aria-label={`${label} collections`}
                  aria-valuenow={Number(count)}
                  aria-valuemin={0}
                  aria-valuemax={stats.scheduled}
                >
                  <span
                    style={{
                      width: `${(Number(count) / stats.scheduled) * 100}%`,
                    }}
                  />
                </div>
                <strong>{count}</strong>
              </div>
            ))}
          </div>
          <Link className="button quiet" to="/bookings?status=Confirmed">
            View source bookings
          </Link>
        </Card>
        <Card title="Bin obligations">
          <dl className="obligations">
            <div>
              <dt>Originals ready for return</dt>
              <dd>
                {
                  bins.filter(
                    (b) => binPosition(business, b.binId)?.stage === "Ready",
                  ).length
                }
              </dd>
            </div>
            <div>
              <dt>Originals being washed</dt>
              <dd>{bins.filter((b) => b.washing === "Washing").length}</dd>
            </div>
            <div>
              <dt>Temporary bins to retrieve</dt>
              <dd>
                {
                  business.bins.filter(
                    (b) => b.temporaryId && !b.temporaryRetrieved,
                  ).length
                }
              </dd>
            </div>
          </dl>
          <Link className="button secondary" to="/routes?view=bins">
            View bin work
          </Link>
        </Card>
        <Card title="Ready to assign">
          <div className="ready-list">
            {stats.ready.map((b) => (
              <div className="ready-row" key={b.id}>
                <div>
                  <h3>{b.customer}</h3>
                  <p className="small secondary">
                    {b.id} ·{" "}
                    {b.payment === "Covered"
                      ? "Monthly collection covered"
                      : `Paid ${money(b.paidPesewas)}`}
                  </p>
                </div>
                <Link
                  aria-label={`Open ${b.customer}`}
                  className="button quiet"
                  to={`/bookings/${b.id}`}
                  state={{ from: "/bookings?assignment=eligible" }}
                >
                  Open<span className="sr-only"> {b.customer}</span>
                </Link>
              </div>
            ))}
          </div>
          <p className="secondary">
            {drivers.length} company driver available
            {drivers.length
              ? " · " + drivers.map((d) => d.name).join(", ")
              : ""}
          </p>
          <Link className="button primary" to="/dispatch">
            Open dispatch
          </Link>
        </Card>
        <FinancialSummary />
        <PurchasingSummary />
        <TreasurySummary />
        <InventorySummary />
        <FuelSummary />
        <Card title="Financial snapshot">
          <div className="financial-row">
            <span className="secondary">Payments received</span>
            <strong>{money(stats.received)}</strong>
          </div>
          <p className="small secondary">
            {stats.receipts.length} matched sample receipts
          </p>
          <div className="financial-row">
            <span className="secondary">Recorded expenses</span>
            <strong>
              {money(workspace.expenses.reduce((sum, e) => sum + e.pesewas, 0))}
            </strong>
          </div>
          <p className="small secondary">
            {workspace.expenses.length} sample office expense
          </p>
          <div className="financial-warning">
            <Icon name="info" />
            <div>
              <Link to={`/bookings/${stats.exceptions[0].id}`}>
                {stats.exceptions.length} payment needs service review
              </Link>
              <p className="small secondary">
                {stats.exceptions[0].id} ·{" "}
                {money(stats.exceptions[0].paidPesewas)}
              </p>
            </div>
          </div>
          <p className="small secondary">Accounting basis not configured</p>
        </Card>
      </div>
    </>
  );
}
