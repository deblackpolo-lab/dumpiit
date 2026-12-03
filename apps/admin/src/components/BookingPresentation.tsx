import type { ReactNode } from "react";
import {
  assignmentForBooking,
  area,
  binView,
  money,
  serviceDate,
  type Booking,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { Icon } from "./ui";

export function BookingAvatar({ booking }: { booking: Booking }) {
  return (
    <span className="booking-avatar" aria-hidden="true">
      {booking.customer
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")}
    </span>
  );
}
export function BookingBadge({ value }: { value: string }) {
  const tone = /Completed|Paid|Verified|Confirmed|Returned/.test(value)
    ? "success"
    : /progress|Covered/.test(value)
      ? "lavender"
      : /resolution|attention|Unpaid|Unverified/.test(value)
        ? "warning"
        : "neutral";
  return <span className={`status-pill status-${tone}`}>{value}</span>;
}
export function BookingPanel({
  title,
  icon,
  children,
  className = "",
}: {
  title: string;
  icon: React.ComponentProps<typeof Icon>["name"];
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`card booking-panel ${className}`}>
      <h2>
        <Icon name={icon} />
        {title}
      </h2>
      {children}
    </section>
  );
}
export function BookingFacts({ booking }: { booking: Booking }) {
  const { business } = useWorkspace();
  return (
    <dl className="inspector-facts">
      <div>
        <dt>
          <Icon name="pin" />
          Location
        </dt>
        <dd>
          {booking.location.address}
          <small>{area(booking.location)}</small>
        </dd>
      </div>
      <div>
        <dt>
          <Icon name="layers" />
          Service
        </dt>
        <dd>
          {booking.washing ? "Collection + washing" : "Collection"}
          <small>{booking.configuration}</small>
        </dd>
      </div>
      <div>
        <dt>
          <Icon name="check" />
          Collection
        </dt>
        <dd>
          <BookingBadge value={booking.collection} />
          <small>
            {serviceDate(booking.date)} · {booking.window}
          </small>
        </dd>
      </div>
      <div>
        <dt>
          <Icon name="truck" />
          Assigned to
        </dt>
        <dd>
          {booking.assignment?.driver ??
            (booking.booking === "Confirmed" ? "Unassigned" : "Not eligible")}
          <small>{booking.assignment?.vehicle ?? "No vehicle assigned"}</small>
        </dd>
      </div>
      {booking.washing && (
        <>
          <div>
            <dt>
              <Icon name="bin" />
              Washing
            </dt>
            <dd>
              {booking.washing.binId} · {booking.washing.state}
              <small>{binView(business, booking.washing.binId)?.custody}</small>
            </dd>
          </div>
          <div>
            <dt>
              <Icon name="repeat" />
              Original return
            </dt>
            <dd>
              <BookingReturn booking={booking} />
            </dd>
          </div>
        </>
      )}
      <div>
        <dt>
          <Icon name="wallet" />
          Payment
        </dt>
        <dd>
          {booking.payment}
          <small>
            {booking.payment === "Covered"
              ? "Monthly included"
              : money(booking.paidPesewas)}
          </small>
        </dd>
      </div>
    </dl>
  );
}
export function BookingProgress({ booking }: { booking: Booking }) {
  const { business } = useWorkspace();
  const assignment = assignmentForBooking(business, booking.id);
  const event = (pattern: RegExp) =>
    booking.history.find((h) => pattern.test(h.event));
  const milestones = [
    {
      label: "Booked",
      record: event(/booking confirmed|collection confirmed/i),
      fallback:
        booking.booking === "Confirmed"
          ? "Event time not recorded"
          : booking.booking,
    },
    {
      label: "Assigned",
      record: assignment?.time
        ? { time: assignment.time }
        : event(/assignment accepted|assigned to|reassigned/i),
      fallback: booking.assignment ? "Time not recorded" : "Not assigned",
    },
    {
      label: "In progress",
      record: event(
        /Collection: (En route|Arrived|Waste emptied)|collection in progress/i,
      ),
      fallback:
        booking.collection === "In progress"
          ? "In progress · Time not recorded"
          : "No event recorded",
    },
    {
      label: "Completed",
      record: event(/collection completed|Collection: Completed/i),
      fallback:
        booking.collection === "Completed"
          ? "Completed · Time not recorded"
          : "Not completed",
    },
  ];
  return (
    <BookingPanel
      title="Service progress"
      icon="check"
      className="service-progress"
    >
      <ol>
        {milestones.map((m, i) => (
          <li
            key={m.label}
            className={
              m.record ? `is-recorded${i === 3 ? " is-complete" : ""}` : ""
            }
          >
            <span className="progress-node" aria-hidden="true">
              {m.record ? <Icon name="check" /> : <span />}
            </span>
            <strong>{m.label}</strong>
            <small>{m.record?.time ?? m.fallback}</small>
          </li>
        ))}
      </ol>
    </BookingPanel>
  );
}
export function BookingReturn({ booking }: { booking: Booking }) {
  const { business } = useWorkspace();
  const bin = business.bins.find((b) => b.bookingId === booking.id);
  return (
    <>
      {booking.washing?.originalReturn}
      {bin?.originalTaken && !bin.originalReturned
        ? " · Original still owed"
        : ""}
    </>
  );
}
export function BookingActivity({ booking }: { booking: Booking }) {
  return (
    <BookingPanel title="Activity & changes" icon="repeat">
      <ol className="booking-activity">
        {booking.history.length ? (
          booking.history.map((e, i) => (
            <li key={`${e.time}-${i}`}>
              <Icon name="info" />
              <span>{e.event}</span>
              <time>{e.time}</time>
            </li>
          ))
        ) : (
          <li>No booking events recorded.</li>
        )}
      </ol>
    </BookingPanel>
  );
}
