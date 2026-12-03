import { useEffect, useState } from "react";
import { Link, useNavigationType, useSearchParams } from "react-router";
import { areaLabel, money, serviceDate } from "@dumpiit/domain";
import { PageHeading, WorkspaceContext } from "../components/Layout";
import { workspace } from "../data/fixtures";
import { Button, Dialog, Icon } from "../components/ui";
import {
  BookingAvatar,
  BookingBadge,
  BookingFacts,
} from "../components/BookingPresentation";
import { useWorkspace } from "../data/MockWorkspace";
import { filterBookings, getFilters } from "../data/selectors";
export default function Bookings() {
  const {
    records,
    business,
    scenario,
    refresh: restoreRecords,
  } = useWorkspace();
  const [params, setParams] = useSearchParams(),
    navigation = useNavigationType();
  const [open, setOpen] = useState(false);
  const filters = getFilters(params),
    service = params.get("service") ?? "";
  const list = (
    scenario === "empty" ? [] : filterBookings(records, filters)
  ).filter(
    (b) => !service || (service === "washing" ? !!b.washing : !b.washing),
  );
  const chosen = list.find((b) => b.id === params.get("selected")) ?? list[0];
  const selected = chosen?.id;
  useEffect(() => {
    if (navigation !== "POP" || !params.get("selected")) return;
    const timer = setTimeout(() => {
      window.scrollTo(0, Number(params.get("scrollY") || 0));
      document
        .getElementById(`open-${params.get("selected")}`)
        ?.focus({ preventScroll: true });
    }, 0);
    return () => clearTimeout(timer);
  }, [params, navigation]);
  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("selected");
    next.delete("scrollY");
    setParams(next, { replace: true });
  }
  function select(id: string) {
    const next = new URLSearchParams(params);
    next.set("selected", id);
    setParams(next);
  }
  const active =
    Object.entries(filters).filter(
      ([key, value]) =>
        value &&
        key !== "sort" &&
        key !== "q" &&
        (key !== "date" || value !== workspace.date),
    ).length + Number(!!service);
  function detailsState(id: string) {
    const back = new URLSearchParams(params);
    back.set("selected", id);
    back.set("scrollY", String(window.scrollY));
    return { from: `/bookings?${back}`, fromList: true };
  }
  function retain(id: string, event: React.MouseEvent<HTMLAnchorElement>) {
    if (
      !event.ctrlKey &&
      !event.metaKey &&
      !event.shiftKey &&
      !event.altKey &&
      event.button === 0
    ) {
      const next = new URLSearchParams(params);
      next.set("selected", id);
      next.set("scrollY", String(window.scrollY));
      setParams(next, { replace: true });
    }
  }
  return (
    <div className="booking-v3 booking-list-page">
      <PageHeading title="Bookings">
        <WorkspaceContext />
      </PageHeading>
      <dl className="booking-summary">
        {[
          ["In this view", list.length],
          ["Paid", list.filter((b) => b.payment === "Paid").length],
          ["Plan covered", list.filter((b) => b.payment === "Covered").length],
          [
            "Completed",
            list.filter((b) => b.collection === "Completed").length,
          ],
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="booking-stage">
        <div className="booking-list-column">
          <div
            className="booking-quick-filters"
            aria-label="Quick booking filters"
          >
            <label className="booking-search">
              <span className="sr-only">Search name or reference</span>
              <Icon name="search" />
              <input
                placeholder="Search name or reference"
                value={filters.q}
                onChange={(e) => update("q", e.target.value)}
              />
            </label>
            <label>
              <span>Service</span>
              <select
                aria-label="Service"
                value={service}
                onChange={(e) => update("service", e.target.value)}
              >
                <option value="">All services</option>
                <option value="collection">Collection</option>
                <option value="washing">Collection + washing</option>
              </select>
            </label>
            <label>
              <span>Status</span>
              <select
                aria-label="Status"
                value={filters.status}
                onChange={(e) => update("status", e.target.value)}
              >
                <option value="">All statuses</option>
                <option>Confirmed</option>
                <option>Needs resolution</option>
              </select>
            </label>
            <label>
              <span>Area</span>
              <select
                aria-label="Area"
                value={filters.area}
                onChange={(e) => update("area", e.target.value)}
              >
                <option value="">All areas</option>
                {business.areas.map((a) => (
                  <option key={a.id} value={a.id}>
                    {areaLabel(business, a.id)}
                  </option>
                ))}
              </select>
            </label>
            <Button variant="quiet" onClick={() => setParams({})}>
              Clear
            </Button>
            <Button variant="primary" onClick={() => setOpen(true)}>
              Filters{active ? ` (${active})` : ""}
            </Button>
          </div>
          <section className="booking-worklist" aria-label="Booking records">
            <header>
              <h2>
                <Icon name="calendar" />
                Bookings ({list.length})
              </h2>
              <div>
                <Button
                  variant="quiet"
                  className="compact"
                  onClick={() => {
                    const next = new URLSearchParams(params);
                    next.set("assignment", "eligible");
                    next.delete("selected");
                    setParams(next);
                  }}
                >
                  Review eligible work
                </Button>
                <Button
                  variant="quiet"
                  className="compact"
                  onClick={() =>
                    update("sort", filters.sort === "asc" ? "desc" : "asc")
                  }
                >
                  Sort {filters.sort === "asc" ? "Z–A" : "A–Z"}
                </Button>
              </div>
            </header>
            <p className="sr-only" role="status">
              {filters.q || active
                ? `${list.length} matching bookings`
                : "All bookings"}
              {chosen ? ` · Selected ${chosen.customer}` : ""}
            </p>
            {list.length ? (
              <ul className="booking-rows" aria-label="Bookings worklist">
                {list.map((b) => (
                  <li
                    key={b.id}
                    className={
                      selected === b.id
                        ? "booking-row is-selected"
                        : "booking-row"
                    }
                  >
                    <button
                      className="booking-select"
                      aria-label={`Select ${b.customer} booking`}
                      aria-pressed={selected === b.id}
                      aria-controls="booking-inspector"
                      onClick={() => select(b.id)}
                    >
                      <span className="booking-row-customer">
                        <BookingAvatar booking={b} />
                        <span>
                          <strong>{b.customer}</strong>
                          <small>{b.id}</small>
                        </span>
                      </span>
                      <span className="booking-row-service">
                        <strong>
                          <Icon name="bin" />
                          {b.washing ? "Collection + washing" : "Collection"}
                        </strong>
                        <small>{b.location.address}</small>
                        <small>
                          {b.assignment
                            ? `${b.assignment.driver} · ${b.assignment.vehicle}`
                            : b.booking === "Confirmed"
                              ? "Unassigned"
                              : "Not eligible"}
                        </small>
                      </span>
                      <span className="booking-row-date">
                        <strong>
                          <Icon name="calendar" />
                          {serviceDate(b.date)}
                        </strong>
                        <small>{b.window}</small>
                      </span>
                      <span className="booking-row-states">
                        <span>
                          <BookingBadge value={b.payment} />
                          {b.payment === "Paid" && (
                            <small>{money(b.paidPesewas)}</small>
                          )}
                        </span>
                        <BookingBadge
                          value={
                            b.booking === "Needs resolution"
                              ? b.booking
                              : b.collection
                          }
                        />
                      </span>
                    </button>
                    <Link
                      id={`open-${b.id}`}
                      className="open-link"
                      aria-label={`Open ${b.customer} booking`}
                      to={`/bookings/${b.id}`}
                      state={detailsState(b.id)}
                      onClick={(e) => retain(b.id, e)}
                    >
                      <Icon name="arrow" />
                      <span className="sr-only">Open {b.customer} booking</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <section className="state-panel">
                <h2>No bookings found</h2>
                <p>
                  {scenario === "empty"
                    ? "This preview has no booking records."
                    : "No sample bookings match these filters."}
                </p>
                <Button
                  onClick={() =>
                    scenario === "empty" ? restoreRecords() : setParams({})
                  }
                >
                  {scenario === "empty"
                    ? "Restore sample records"
                    : "Clear filters"}
                </Button>
              </section>
            )}
          </section>
          <a
            href="#booking-inspector"
            className="button quiet booking-inspector-jump"
          >
            View selected booking
          </a>
        </div>
        <aside
          className="booking-inspector"
          id="booking-inspector"
          aria-label="Selected booking"
          tabIndex={-1}
        >
          {chosen ? (
            <>
              <header>
                <BookingAvatar booking={chosen} />
                <div>
                  <h2>{chosen.customer}</h2>
                  <p>{chosen.id}</p>
                </div>
                <BookingBadge value={chosen.collection} />
              </header>
              <BookingFacts booking={chosen} />
              {chosen.collection === "Completed" ? (
                <div className="booking-restriction">
                  <Icon name="info" />
                  <div>
                    <strong>Reassignment not available</strong>
                    <p>The collection is completed and locked.</p>
                  </div>
                </div>
              ) : chosen.booking !== "Confirmed" ? (
                <div className="booking-restriction">
                  <Icon name="info" />
                  <div>
                    <strong>Service resolution required</strong>
                    <p>Payment and collection confirmation remain separate.</p>
                  </div>
                </div>
              ) : null}
              <div className="booking-inspector-actions">
                <Link
                  className="button primary"
                  to={`/bookings/${chosen.id}`}
                  state={detailsState(chosen.id)}
                  onClick={(e) => retain(chosen.id, e)}
                >
                  View Booking Details
                  <Icon name="arrow" />
                </Link>
                <Link
                  className="button secondary"
                  to={`/dispatch?booking=${chosen.id}`}
                >
                  Inspect dispatch
                </Link>
              </div>
            </>
          ) : (
            <>
              <h2>No booking selected</h2>
              <p className="secondary">No bookings match this view.</p>
            </>
          )}
        </aside>
      </div>
      {open && (
        <Dialog title="Filter bookings" onClose={() => setOpen(false)}>
          <div className="filter-fields">
            <label className="field">
              Service date
              <input
                aria-label="Filter service date"
                type="date"
                value={filters.date === "all" ? "" : filters.date}
                onChange={(e) =>
                  update("date", e.target.value || workspace.date)
                }
              />
            </label>
            <label className="check-line">
              <input
                type="checkbox"
                checked={filters.date === "all"}
                onChange={(e) =>
                  update("date", e.target.checked ? "all" : workspace.date)
                }
              />
              All service dates
            </label>
            <label className="field">
              Service area
              <select
                aria-label="Filter service area"
                value={filters.area || ""}
                onChange={(e) => update("area", e.target.value)}
              >
                <option value="">All areas</option>
                {business.areas.map((a) => (
                  <option key={a.id} value={a.id}>
                    {areaLabel(business, a.id)}
                  </option>
                ))}
              </select>
            </label>
            {[
              ["status", "Booking status", ["Confirmed", "Needs resolution"]],
              [
                "collection",
                "Collection",
                [
                  "Completed",
                  "In progress",
                  "Not started",
                  "Not confirmed",
                  "Needs attention",
                ],
              ],
              [
                "payment",
                "Payment",
                ["Verified", "Paid", "Covered", "Unverified", "Unpaid"],
              ],
              [
                "assignment",
                "Assignment",
                ["eligible", "assigned", "unassigned"],
              ],
            ].map(([key, label, options]) => (
              <div className="field" key={String(key)}>
                <label htmlFor={`filter-${key}`}>{label}</label>
                <select
                  id={`filter-${key}`}
                  value={params.get(String(key)) || ""}
                  onChange={(e) => update(String(key), e.target.value)}
                >
                  <option value="">All</option>
                  {(options as string[]).map((option) => (
                    <option value={option} key={option}>
                      {option === "eligible"
                        ? "Eligible, unassigned"
                        : option === "assigned"
                          ? "Assigned"
                          : option === "unassigned"
                            ? "Unassigned"
                            : option}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div className="dialog-actions">
            <Button onClick={() => setParams({})}>Clear filters</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Show results
            </Button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
