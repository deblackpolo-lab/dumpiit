import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import { area, areaLabel, money, serviceDate } from "@dumpiit/domain";
import { PageHeading, WorkspaceContext } from "../components/Layout";
import { workspace } from "../data/fixtures";
import { Button, Dialog } from "../components/ui";
import { useWorkspace } from "../data/MockWorkspace";
import { filterBookings, getFilters } from "../data/selectors";
export default function Bookings() {
  const {
    records,
    business,
    scenario,
    refresh: restoreRecords,
  } = useWorkspace();
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const filters = getFilters(params);
  const list = scenario === "empty" ? [] : filterBookings(records, filters);
  const table = useRef<HTMLDivElement>(null);
  const selected = params.get("selected");
  const [scrollLeft, setScrollLeft] = useState(
    Number(params.get("scroll") || 0),
  );
  useEffect(() => {
    if (selected) {
      const timer = setTimeout(
        () =>
          document
            .getElementById(`open-${selected}`)
            ?.focus({ preventScroll: true }),
        0,
      );
      return () => clearTimeout(timer);
    }
  }, [selected]);
  useEffect(() => {
    if (table.current)
      table.current.scrollLeft = Number(params.get("scroll") || 0);
  }, [params]);
  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("selected");
    setParams(next, { replace: true });
  }
  const active = Object.entries(filters).filter(
    ([key, value]) =>
      value &&
      key !== "sort" &&
      key !== "q" &&
      (key !== "date" || value !== workspace.date),
  ).length;
  return (
    <>
      <PageHeading title="Bookings">
        <WorkspaceContext />
      </PageHeading>
      <div className="booking-toolbar">
        <label className="search-field">
          <span className="sr-only">Search name or reference</span>
          <input
            placeholder="Search name or reference"
            value={filters.q}
            onChange={(e) => update("q", e.target.value)}
          />
        </label>
        <Button onClick={() => setOpen(true)}>
          Filters{active ? ` (${active})` : ""}
        </Button>
        <Button variant="quiet" onClick={() => setParams({})}>
          Clear
        </Button>
        <Button
          variant="primary"
          onClick={() => {
            const next = new URLSearchParams(params);
            next.set("assignment", "eligible");
            setParams(next);
          }}
        >
          Review eligible work
        </Button>
        <Button
          onClick={() =>
            update("sort", filters.sort === "asc" ? "desc" : "asc")
          }
        >
          Sort {filters.sort === "asc" ? "Z–A" : "A–Z"}
        </Button>
      </div>
      <p className="table-context" role="status">
        {active || filters.q
          ? `${list.length} matching bookings`
          : "All bookings"}
      </p>
      {list.length > 0 && (
        <p
          id="booking-scroll-help"
          className="table-scroll-hint small secondary"
        >
          Scroll horizontally for more columns
        </p>
      )}
      {list.length ? (
        <div
          ref={table}
          onScroll={(event) => setScrollLeft(event.currentTarget.scrollLeft)}
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Bookings table"
          aria-describedby="booking-scroll-help"
        >
          <table>
            <caption className="sr-only">
              Sample bookings for {serviceDate(workspace.date)},{" "}
              {areaLabel(business, filters.area || "SUB-BA01")}
            </caption>
            <thead>
              <tr>
                {[
                  "Customer / reference",
                  "Location",
                  "Service",
                  "Date / window",
                  "Booking",
                  "Payment",
                  "Collection",
                  "Assignment",
                  "Action",
                ].map((label, index) => (
                  <th
                    key={label}
                    scope="col"
                    aria-sort={
                      index === 0
                        ? filters.sort === "asc"
                          ? "ascending"
                          : filters.sort === "desc"
                            ? "descending"
                            : "none"
                        : undefined
                    }
                  >
                    {index === 0 ? (
                      <button
                        className="table-sort"
                        onClick={() =>
                          update(
                            "sort",
                            filters.sort === "asc" ? "desc" : "asc",
                          )
                        }
                      >
                        {label}
                        {filters.sort === "asc"
                          ? " ↑"
                          : filters.sort === "desc"
                            ? " ↓"
                            : ""}
                      </button>
                    ) : (
                      label
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map((b) => {
                const back = new URLSearchParams(params);
                back.set("selected", b.id);
                back.set("scroll", String(scrollLeft));
                return (
                  <tr
                    key={b.id}
                    className={selected === b.id ? "selected-row" : ""}
                  >
                    <td>
                      <span>{b.customer}</span>
                      <small>{b.id}</small>
                    </td>
                    <td>
                      {b.location.address}
                      <small>{area(b.location)}</small>
                    </td>
                    <td>
                      Collection
                      <small>{b.listSummary ?? b.configuration}</small>
                      {business.bins
                        .filter((obligation) => obligation.bookingId === b.id)
                        .map((obligation) => (
                          <small key={obligation.id}>
                            <Link to={`/washing/${obligation.binId}`}>
                              Wash {obligation.binId}
                            </Link>
                            {" · "}
                            <Link to={`/returns/${obligation.id}`}>
                              Return{" "}
                              {obligation.originalReturned
                                ? "fulfilled"
                                : "owed"}
                            </Link>
                          </small>
                        ))}
                    </td>
                    <td>
                      {serviceDate(b.date)}
                      <small>{b.window}</small>
                    </td>
                    <td>
                      <strong>{b.booking}</strong>
                    </td>
                    <td>
                      <strong>{b.payment}</strong>
                      {b.payment === "Paid" && (
                        <small>{money(b.paidPesewas)}</small>
                      )}
                      {b.receiptId && (
                        <small>
                          <Link to={"/payments/" + b.receiptId}>
                            Payment record
                          </Link>
                        </small>
                      )}
                    </td>
                    <td>
                      <strong>{b.collection}</strong>
                    </td>
                    <td>
                      {b.assignment
                        ? b.assignment.driver
                        : b.booking === "Confirmed"
                          ? "Unassigned"
                          : "Not eligible"}
                      {b.assignment && <small>{b.assignment.vehicle}</small>}
                    </td>
                    <td>
                      <Link
                        aria-label={`Open ${b.customer} booking`}
                        id={`open-${b.id}`}
                        className="open-link"
                        to={`${location.pathname}/${b.id}`}
                        onClick={(event) => {
                          if (
                            !event.ctrlKey &&
                            !event.metaKey &&
                            !event.shiftKey &&
                            !event.altKey &&
                            event.button === 0
                          )
                            setParams(back, { replace: true });
                        }}
                        state={{ from: `/bookings?${back}`, fromList: true }}
                      >
                        Open
                        <span className="sr-only"> {b.customer} booking</span>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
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
            {scenario === "empty" ? "Restore sample records" : "Clear filters"}
          </Button>
        </section>
      )}
      <p className="small secondary table-footnote">
        {list.length} sample records · Booking and payment are separate
      </p>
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
    </>
  );
}
