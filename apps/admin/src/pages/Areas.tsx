import {currentAssignments} from '@dumpiit/domain';
import { Link, useLocation, useParams, useSearchParams } from "react-router";
import {
  areaLabel,
  configAt,
  dayAvailability,
  dayConfigAt,
  weekdayNames,
  validDate,
  type AreaChange,
  type AreaConfig,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { workspace } from "../data/fixtures";
import { PageHeading } from "../components/Layout";
import { Button, Card } from "../components/ui";
import AreaEditor from "../components/AreaEditor";

function AreaNavigation({ id = "SUB-BA01" }: { id?: string }) {
  return (
    <div className="tabs" aria-label="Service area views">
      <Link className="button secondary" to="/areas">
        Communities
      </Link>
      <Link className="button secondary" to={`/areas/${id}`}>
        Coverage
      </Link>
      <Link className="button secondary" to={`/calendar?area=${id}`}>
        Calendar
      </Link>
    </div>
  );
}
function RelatedBookings({ areaId, date }: { areaId: string; date?: string }) {
  const mock = useWorkspace(),
    location = useLocation();
  const records = mock.records.filter(
    (b) => b.areaId === areaId && (!date || b.date === date),
  );
  return (
    <div className="table-scroll">
      <table className="operations-table">
        <caption className="sr-only">Related bookings</caption>
        <thead>
          <tr>
            {[
              "Booking / customer",
              "Accepted date / window",
              "Service / collection",
              "Action",
            ].map((x) => (
              <th key={x}>{x}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {records.map((b) => (
            <tr key={b.id}>
              <td>
                {b.id}
                <small>{b.customer}</small>
              </td>
              <td>
                {b.date}
                <small>{b.window}</small>
              </td>
              <td>
                {b.booking}
                <small>{b.collection}</small>
              </td>
              <td>
                <Link
                  to={`/bookings/${b.id}`}
                  state={{
                    from: location.pathname + location.search,
                    fromList: true,
                    returnLabel: "Back to area / calendar",
                  }}
                >
                  Open booking {b.id}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!records.length && <p className="state-panel">No related bookings.</p>}
    </div>
  );
}
function Resources({ areaId, date }: { areaId: string; date: string }) {
  const { business } = useWorkspace(),
    day = dayAvailability(business, areaId, date);
  const assignments = currentAssignments(business).filter(
    (a) =>
      a.date === date &&
      a.bookingIds.some((id) => day.bookings.some((b) => b.id === id)),
  );
  const active = currentAssignments(business).filter(
    (a) =>
      a.date === date &&
      a.bookingIds.some(
        (id) =>
          business.progress.find((p) => p.bookingId === id)?.state !==
          "Completed",
      ),
  );
  return (
    <Card title="Company resources">
      <p>
        {day.assigned} of {day.bookings.length} accepted collection reservations
        assigned. Assignments do not reserve these bookings twice.
      </p>
      <div className="record-list">
        {business.drivers.map((d) => (
          <div className="record-row" key={d.id}>
            <strong>{d.name}</strong>
            <span>
              {d.authorised && d.available
                ? active.some((a) => a.driverId === d.id)
                  ? "Committed to active work"
                  : "Available fixture"
                : "Unavailable"}
            </span>
          </div>
        ))}
        {business.vehicles.map((v) => (
          <div className="record-row" key={v.id}>
            <strong>{v.registration}</strong>
            <span>
              {!v.available
                ? "Unavailable for new work"
                : active.some((a) => a.vehicleId === v.id)
                  ? "Committed to active work"
                  : "Available fixture"}
            </span>
          </div>
        ))}
      </div>
      <p className="small secondary">
        {assignments.length} related assignment records. Compatibility requires
        the existing explicit job/vehicle fixture; availability alone grants no
        capacity.
      </p>
      <Link to="/dispatch">Open dispatch</Link>
    </Card>
  );
}
function openCoverage(mock: ReturnType<typeof useWorkspace>, id: string) {
  const c = configAt(mock.business, id, workspace.date);
  const record: AreaConfig = {
    id: crypto.randomUUID(),
    areaId: id,
    effectiveFrom: workspace.date,
    coverage: "Unresolved",
    weekdays: [],
    start: "09:00",
    end: "12:00",
    limits: { collections: null, washing: null, returns: null },
    restrictions: "",
    reason: "",
    ...c,
  };
  record.id = crypto.randomUUID();
  record.effectiveFrom = workspace.date;
  record.reason = "";
  mock.setAreaDraft({
    change: { kind: "coverage", record },
    revision: mock.business.revision,
    stage: "edit",
  });
}
export function Areas() {
  const mock = useWorkspace(),
    [params, setParams] = useSearchParams(),
    s = mock.business;
  const q = (params.get("q") ?? "").toLocaleLowerCase(),
    status = params.get("status") ?? "";
  const matches = (name: string) => name.toLocaleLowerCase().includes(q);
  const communities = s.communities.filter(
    (c) =>
      (!params.get("community") || c.id === params.get("community")) &&
      (matches(c.name) ||
        s.areas.some((a) => a.communityId === c.id && matches(a.name))),
  );
  const areas = s.areas.filter(
    (a) =>
      communities.some((c) => c.id === a.communityId) &&
      (!q ||
        matches(a.name) ||
        matches(s.communities.find((c) => c.id === a.communityId)!.name)) &&
      (!status ||
        (configAt(s, a.id, workspace.date)?.coverage ?? "Unresolved") ===
          status),
  );
  function filter(key: string, value: string) {
    const p = new URLSearchParams(params);
    if (value) p.set(key, value);
    else p.delete(key);
    setParams(p, { replace: true });
  }
  const edit = (change: AreaChange) =>
    mock.setAreaDraft({ change, revision: s.revision, stage: "edit" });
  return (
    <>
      <PageHeading title="Communities and subareas" />
      <AreaNavigation />
      <div className="booking-toolbar">
        <label className="search-field">
          Search community or subarea
          <input
            value={params.get("q") ?? ""}
            onChange={(e) => filter("q", e.target.value)}
          />
        </label>
        <label>
          Community
          <select
            value={params.get("community") ?? ""}
            onChange={(e) => filter("community", e.target.value)}
          >
            <option value="">All communities</option>
            {s.communities.map((c) => (
              <option value={c.id} key={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Coverage filter
          <select
            value={status}
            onChange={(e) => filter("status", e.target.value)}
          >
            <option value="">All coverage</option>
            {["Active", "Paused", "Unresolved"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <Button onClick={() => setParams({})}>Clear</Button>
        <Button
          variant="primary"
          onClick={() =>
            edit({
              kind: "community",
              record: {
                id: crypto.randomUUID(),
                name: "",
                origin: "Synthetic draft",
              },
            })
          }
        >
          Add community
        </Button>
      </div>
      <h2>Communities</h2>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Community / ID",
                "Status",
                "Subareas",
                "Accepted work",
                "Action",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {communities.map((c) => (
              <tr key={c.id}>
                <td>
                  {c.name}
                  <small>{c.id}</small>
                </td>
                <td>{c.origin}</td>
                <td>{s.areas.filter((a) => a.communityId === c.id).length}</td>
                <td>
                  {
                    s.bookings.filter(
                      (b) =>
                        s.areas.some(
                          (a) => a.id === b.areaId && a.communityId === c.id,
                        ) && b.booking === "Confirmed",
                    ).length
                  }{" "}
                  confirmed collections
                </td>
                <td>
                  <Button
                    onClick={() => edit({ kind: "community", record: c })}
                  >
                    Edit community {c.name}
                  </Button>
                  <Button
                    onClick={() =>
                      edit({
                        kind: "area",
                        record: {
                          id: crypto.randomUUID(),
                          communityId: c.id,
                          name: "",
                          origin: "Synthetic draft",
                        },
                      })
                    }
                  >
                    Add subarea to {c.name}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Subareas</h2>
      <div className="table-scroll">
        <table className="operations-table">
          <thead>
            <tr>
              {[
                "Subarea / ID",
                "Community",
                "Coverage",
                "Regular days",
                "Action",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {areas.map((a) => {
              const config = configAt(s, a.id, workspace.date);
              return (
                <tr key={a.id}>
                  <td>
                    {a.name}
                    <small>{a.id}</small>
                  </td>
                  <td>
                    {s.communities.find((c) => c.id === a.communityId)?.name}
                  </td>
                  <td>
                    {a.origin === "Synthetic draft"
                      ? "Unpublished synthetic draft"
                      : (config?.coverage ?? "Unresolved")}
                  </td>
                  <td>
                    {config?.weekdays.map((i) => weekdayNames[i]).join(", ") ||
                      "Unconfigured"}
                  </td>
                  <td>
                    <Link to={`/areas/${a.id}`}>Open {a.name}</Link>
                    <Button onClick={() => edit({ kind: "area", record: a })}>
                      Edit subarea {a.name}
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!areas.length && (
          <p className="state-panel">No subareas match these filters.</p>
        )}
      </div>
      <AreaEditor />
    </>
  );
}
export function AreaDetails() {
  const mock = useWorkspace(),
    { id } = useParams(),
    s = mock.business,
    a = s.areas.find((a) => a.id === id);
  if (!a)
    return (
      <>
        <PageHeading title="Area unavailable" />
        <Link to="/areas">Back to communities</Link>
      </>
    );
  const config = configAt(s, a.id, workspace.date),
    future = s.areaConfigs.filter(
      (c) => c.areaId === a.id && c.effectiveFrom > workspace.date,
    );
  const bins = s.bins.filter(
    (b) =>
      s.customers.find((c) => c.id === b.customerId)?.areaId === a.id &&
      b.originalTaken,
  );
  return (
    <>
      <PageHeading title="Area detail and coverage" />
      <AreaNavigation id={a.id} />
      <div className="detail-summary">
        <div>
          <h2>{areaLabel(s, a.id)}</h2>
          <p>
            {a.id} · {a.communityId} · {a.origin}
          </p>
        </div>
        <Button variant="primary" onClick={() => openCoverage(mock, a.id)}>
          Edit coverage
        </Button>
      </div>
      <div className="details-grid">
        <div className="detail-column">
          <Card title="Effective configuration">
            <dl className="detail-list">
              <div>
                <dt>Coverage</dt>
                <dd>
                  {a.origin === "Synthetic draft"
                    ? "Unpublished synthetic draft"
                    : (config?.coverage ?? "Unresolved")}
                </dd>
              </div>
              <div>
                <dt>Effective from</dt>
                <dd>{config?.effectiveFrom ?? "Unconfigured"}</dd>
              </div>
              <div>
                <dt>Regular days</dt>
                <dd>
                  {config?.weekdays.map((i) => weekdayNames[i]).join(", ") ||
                    "Unconfigured"}
                </dd>
              </div>
              <div>
                <dt>Window</dt>
                <dd>
                  {config ? `${config.start}–${config.end}` : "Unconfigured"}
                </dd>
              </div>
              <div>
                <dt>Restrictions</dt>
                <dd>{config?.restrictions || "Unresolved"}</dd>
              </div>
            </dl>
            <p className="small secondary">
              Saved address context only. No geographic boundary or live map is
              configured; accepted addresses are retained.
            </p>
            <Link to={`/calendar?area=${a.id}`}>Open collection calendar</Link>
          </Card>
          <Card title="Planned changes">
            {future.length ? (
              future.map((c) => (
                <p key={c.id}>
                  {c.effectiveFrom} · {c.coverage} ·{" "}
                  {c.weekdays.map((i) => weekdayNames[i]).join(", ")} ·{" "}
                  {c.reason}
                </p>
              ))
            ) : (
              <p>No future configuration changes.</p>
            )}
            <p>
              {s.areaConfigs.filter((c) => c.areaId === a.id).length} retained
              configuration versions
            </p>
          </Card>
        </div>
        <div className="detail-column">
          <Card title="Outstanding physical work">
            <p>
              {bins.filter((b) => !b.originalReturned).length} originals still
              owed ·{" "}
              {
                bins.filter((b) => b.temporaryId && !b.temporaryRetrieved)
                  .length
              }{" "}
              temporary retrievals
            </p>
            <Link to="/routes?view=bins">Inspect bin work</Link>
          </Card>
          <Resources areaId={a.id} date={workspace.date} />
        </div>
      </div>
      <h2>Related bookings</h2>
      <RelatedBookings areaId={a.id} />
      <Link to={`/bookings?area=${a.id}`}>Open filtered bookings</Link>
      <AreaEditor />
    </>
  );
}
export function Calendar() {
  const mock = useWorkspace(),
    s = mock.business,
    [params, setParams] = useSearchParams();
  const areaId = params.get("area") ?? "SUB-BA01";
  const date = validDate(params.get("date") ?? "")
    ? params.get("date")!
    : workspace.date;
  const period =
    /^\d{4}-\d{2}$/.test(params.get("month") ?? "") &&
    validDate(params.get("month") + "-01")
      ? params.get("month")!
      : date.slice(0, 7);
  const day = dayAvailability(s, areaId, date);
  const count = new Date(
    Number(period.slice(0, 4)),
    Number(period.slice(5)),
    0,
  ).getDate();
  const leading = (new Date(period + "-01T12:00:00Z").getUTCDay() + 6) % 7;
  const cells = Array.from(
    { length: Math.ceil((leading + count) / 7) * 7 },
    (_, i) => i - leading + 1,
  );
  function filter(key: string, value: string) {
    const p = new URLSearchParams(params);
    p.set(key, value);
    if (key === "month") p.set("date", value + "-01");
    setParams(p);
  }
  function editDay() {
    const old = dayConfigAt(s, areaId, date);
    mock.setAreaDraft({
      change: {
        kind: "day",
        record: {
          areaId,
          date,
          mode: day.open ? "Open" : "Closed",
          start: day.start || "09:00",
          end: day.end || "12:00",
          limits: day.limits,
          ...old,
          id: crypto.randomUUID(),
          reason: "",
        },
      },
      revision: s.revision,
      stage: "edit",
    });
  }
  const areaExists = s.areas.some((a) => a.id === areaId);
  return (
    <>
      <PageHeading title="Service calendar and capacity" />
      <AreaNavigation id={areaId} />
      <div className="booking-toolbar">
        <label>
          Area / subarea
          <select
            value={areaId}
            onChange={(e) => filter("area", e.target.value)}
          >
            {s.areas.map((a) => (
              <option key={a.id} value={a.id}>
                {areaLabel(s, a.id)} · {a.origin}
              </option>
            ))}
          </select>
        </label>
        <label>
          Calendar month
          <input
            type="month"
            value={period}
            onChange={(e) => {
              if (validDate(e.target.value + "-01"))
                filter("month", e.target.value);
            }}
          />
        </label>
        <label>
          Selected date
          <input
            type="date"
            value={date}
            onChange={(e) => {
              if (validDate(e.target.value)) {
                const p = new URLSearchParams(params);
                p.set("date", e.target.value);
                p.set("month", e.target.value.slice(0, 7));
                setParams(p);
              }
            }}
          />
        </label>
        <Button
          disabled={!areaExists}
          onClick={() => openCoverage(mock, areaId)}
        >
          Configure regular days
        </Button>
      </div>
      {!areaExists ? (
        <p role="alert">Area unavailable. Choose a configured area.</p>
      ) : (
        <>
          <div className="calendar-layout">
            <div className="table-scroll">
              <table className="calendar-table">
                <caption>
                  {period} · {areaLabel(s, areaId)}
                </caption>
                <thead>
                  <tr>
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                      (x) => (
                        <th key={x}>{x}</th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: cells.length / 7 }, (_, r) => (
                    <tr key={r}>
                      {cells.slice(r * 7, r * 7 + 7).map((n, i) => {
                        if (n < 1 || n > count) return <td key={i} />;
                        const d = `${period}-${String(n).padStart(2, "0")}`,
                          v = dayAvailability(s, areaId, d);
                        return (
                          <td key={i}>
                            <button
                              aria-label={`${d} ${v.status}`}
                              aria-pressed={date === d}
                              onClick={() => filter("date", d)}
                            >
                              <strong>{n}</strong>
                              <span>{v.status}</span>
                              <small>
                                {v.limits.collections === null
                                  ? "Capacity unresolved"
                                  : `${v.reserved.collections} / ${v.limits.collections} slots`}
                              </small>
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Card title="Selected day">
              <h3>{date}</h3>
              <p>{day.status}</p>
              <dl className="detail-list">
                {(["collections", "washing", "returns"] as const).map((k) => (
                  <div key={k}>
                    <dt>
                      {k === "collections"
                        ? "Collection reservations"
                        : k === "washing"
                          ? "Washing bins"
                          : "Original-return visits"}
                    </dt>
                    <dd>
                      {day.reserved[k]} / {day.limits[k] ?? "unresolved"}
                    </dd>
                  </div>
                ))}
                <div>
                  <dt>Remaining collection slots</dt>
                  <dd>{day.remaining ?? "Unresolved"}</dd>
                </div>
                <div>
                  <dt>Window</dt>
                  <dd>
                    {day.start ? `${day.start}–${day.end}` : "Unconfigured"}
                  </dd>
                </div>
              </dl>
              {day.issues.map((x) => (
                <p key={x}>{x}</p>
              ))}
              <Button variant="primary" onClick={editDay}>
                Edit date availability
              </Button>
              <p>
                <Link to={`/price-preview?area=${areaId}&date=${date}`}>
                  Preview configured pricing for this date
                </Link>
              </p>
              <p className="small secondary">
                Synthetic reservation limits only; vehicle load compatibility
                remains separate. Rates in the price preview are synthetic;
                final special-date pricing remains unresolved. Fees cannot make
                an unavailable date bookable. Monthly packages retain exactly
                four included collections.
              </p>
            </Card>
          </div>
          <Resources areaId={areaId} date={date} />
          <h2>Selected-date bookings</h2>
          <RelatedBookings areaId={areaId} date={date} />
          <Link to={`/areas/${areaId}`}>Back to area</Link>
        </>
      )}
      <AreaEditor />
    </>
  );
}
