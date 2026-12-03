import { useState, type KeyboardEvent } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import {
  assignmentForBooking,
  area,
  money,
  paidTotal,
  serviceDate,
  binView,
  financePaymentForBooking,
  paymentView,
  mediaCleanupSummary,
} from "@dumpiit/domain";
import { AssignmentHistory, ReassignCollection } from "../components/Routing";
import { PageHeading } from "../components/Layout";
import { Button, Card, Dialog, Icon } from "../components/ui";
import {
  BookingAvatar,
  BookingBadge,
  BookingPanel,
  BookingProgress,
  BookingActivity,
  BookingReturn,
} from "../components/BookingPresentation";
import { useWorkspace } from "../data/MockWorkspace";
import { workspace } from "../data/fixtures";
const tabs = ["Service", "Payment", "History"] as const;
export default function BookingDetails() {
  const { id } = useParams();
  const { records, business } = useWorkspace();
  const booking = records.find((b) => b.id === id);
  const sourceRecord = business.bookings.find((b) => b.id === id);
  const navigate = useNavigate();
  const location = useLocation();
  const [tab, setTab] = useState<(typeof tabs)[number]>("Service");
  const [savedLocation, setSavedLocation] = useState(false);
  function back() {
    const source = location.state as {
      from?: string;
      fromList?: boolean;
      returnLabel?: string;
    } | null;
    const from = source?.from;
    if (source?.fromList) {
      navigate(-1);
      return;
    }
    navigate(
      from &&
        /^\/(bookings|areas(?:\/[^/?#]+)?|subscriptions(?:\/[^/?#]+)?|customers(?:\/[^/?#]+)?|drivers(?:\/[^/?#]+)?|calendar|dispatch|routes|attention|handover)(\?|$)/.test(
          from,
        )
        ? from
        : `/bookings${booking ? `?selected=${booking.id}` : ""}`,
      { replace: true },
    );
  }
  function tabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const index = tabs.indexOf(tab);
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : event.key === "ArrowLeft"
          ? (index + tabs.length - 1) % tabs.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? tabs.length - 1
              : -1;
    if (next >= 0) {
      event.preventDefault();
      setTab(tabs[next]);
      document.getElementById(`tab-${tabs[next]}`)?.focus();
    }
  }
  if (!booking)
    return (
      <>
        <PageHeading title="Booking unavailable" back={back} />
        <section className="state-panel">
          <h2>Booking not found</h2>
          <p>This reference is not part of the sample workspace.</p>
          <Button onClick={back}>Back to bookings</Button>
        </section>
      </>
    );
  return (
    <div className="booking-v3 booking-detail-page">
      <PageHeading
        title="Booking details"
        back={back}
        date={booking.date}
        context={`${booking.date === workspace.date ? workspace.dateLabel : serviceDate(booking.date, false)} · ${area(booking.location)} · Updated ${workspace.updated}`}
        backLabel={
          (location.state as { returnLabel?: string } | null)?.returnLabel
        }
      >
        <div className="context-chip">
          {serviceDate(booking.date, false)} · {area(booking.location)}
        </div>
      </PageHeading>
      <section className="booking-identity" aria-label="Booking identity">
        <BookingAvatar booking={booking} />
        <div>
          <h2>
            {booking.id} · {booking.customer}
          </h2>
          <p>{booking.washing ? "Collection + washing" : "Collection"}</p>
        </div>
        <div className="booking-identity-status">
          <BookingBadge value={booking.collection} />
          <BookingBadge value={booking.booking} />
        </div>
      </section>
      <BookingProgress booking={booking} />
      <div className="tabs" role="tablist" aria-label="Booking information">
        {tabs.map((value) => (
          <button
            key={value}
            id={`tab-${value}`}
            role="tab"
            aria-selected={tab === value}
            aria-controls={`panel-${value}`}
            tabIndex={tab === value ? 0 : -1}
            onKeyDown={tabKey}
            onClick={() => setTab(value)}
          >
            {value}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`panel-${tab}`}
        aria-labelledby={`tab-${tab}`}
        tabIndex={0}
      >
        {tab === "Service" ? (
          <div className="booking-detail-columns">
            <BookingPanel title="Service and fulfilment" icon="layers">
              <dl className="detail-list">
                <div>
                  <dt>Service type</dt>
                  <dd>Collection</dd>
                </div>
                <div>
                  <dt>Collection</dt>
                  <dd>{booking.collection}</dd>
                </div>
                <div>
                  <dt>Date / window</dt>
                  <dd>
                    {serviceDate(booking.date)} · {booking.window}
                  </dd>
                </div>
                <div>
                  <dt>Internal assignment</dt>
                  <dd>
                    {booking.assignment ? (
                      <>
                        {booking.assignment.driver} ·{" "}
                        <Link
                          to={`/vehicles/${assignmentForBooking(business, booking.id)?.vehicleId}`}
                        >
                          {booking.assignment.vehicle}
                        </Link>
                      </>
                    ) : booking.booking === "Confirmed" ? (
                      "Unassigned"
                    ) : (
                      "Not eligible"
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Waste configuration</dt>
                  <dd>{booking.configuration}</dd>
                </div>
                <div>
                  <dt>Service arrangement</dt>
                  <dd>{booking.arrangement}</dd>
                </div>
                {booking.washing && (
                  <div>
                    <dt>Physical bin custody</dt>
                    <dd>{binView(business, booking.washing.binId)?.custody}</dd>
                  </div>
                )}
              </dl>
              {booking.booking === "Needs resolution" && (
                <p className="inline-note">
                  <strong>Service resolution required.</strong> Payment
                  received; collection is not confirmed.
                </p>
              )}
              {booking.subscriptionId && (
                <p>
                  <Link to={`/subscriptions/${booking.subscriptionId}`}>
                    Subscription and entitlement {booking.entitlementId}
                  </Link>{" "}
                  · Covered collection · No new pay-as-you-go charge
                </p>
              )}
            </BookingPanel>
            <BookingPanel title="Customer and location" icon="users">
              <h3 className="customer-name">{booking.customer}</h3>
              <p>{booking.location.address}</p>
              <p className="secondary">{area(booking.location)}</p>
              {booking.location.instructions && (
                <p className="location-instructions">
                  {booking.location.instructions}
                </p>
              )}
              {sourceRecord && (
                <Link
                  className="booking-text-action"
                  to={`/customers/${sourceRecord.customerId}`}
                >
                  Customer account <Icon name="arrow" />
                </Link>
              )}
              <Button
                className="full-width"
                onClick={() => setSavedLocation(true)}
              >
                <Icon name="pin" />
                View saved location
              </Button>
            </BookingPanel>
            <BookingPanel title="Washing & bin return" icon="bin">
              <dl className="detail-list">
                {booking.washing ? (
                  <>
                    <div>
                      <dt>Washing job</dt>
                      <dd>
                        <Link to={`/washing/${booking.washing.binId}`}>
                          {booking.washing.binId} · {booking.washing.state}
                        </Link>
                      </dd>
                    </div>
                    <div>
                      <dt>Original return</dt>
                      <dd>
                        <BookingReturn booking={booking} />
                        <small>
                          <Link
                            to={`/returns/${business.bins.find((b) => b.binId === booking.washing?.binId)?.id}`}
                          >
                            Open return obligation
                          </Link>
                        </small>
                      </dd>
                    </div>
                    <div>
                      <dt>Temporary replacement</dt>
                      <dd>{booking.washing.temporary}</dd>
                    </div>
                  </>
                ) : (
                  <div>
                    <dt>Washing job</dt>
                    <dd>Not selected</dd>
                  </div>
                )}
                <div>
                  <dt>Pickup media</dt>
                  <dd>
                    {booking.media}
                    <small>{mediaCleanupSummary(business, booking.id)}</small>
                  </dd>
                </div>
              </dl>
            </BookingPanel>
            <Price booking={booking} />
            <BookingActivity booking={booking} />
            <BookingPanel title="Actions" icon="truck">
              <div className="booking-operations">
                <Link
                  className="button primary"
                  to={`/dispatch?booking=${booking.id}`}
                >
                  <Icon name="truck" />
                  {booking.assignment ? "Inspect dispatch" : "Assign work"}
                </Link>
                {booking.assignment && (
                  <ReassignCollection bookingId={booking.id} />
                )}{" "}
                {booking.areaId && (
                  <>
                    <Link
                      className="button secondary"
                      to={`/calendar?area=${booking.areaId}&date=${booking.date}`}
                    >
                      <Icon name="calendar" />
                      Service calendar
                    </Link>
                    <Link
                      className="booking-text-action"
                      to={`/areas/${booking.areaId}`}
                    >
                      Area details <Icon name="arrow" />
                    </Link>
                  </>
                )}
                {booking.acceptedLocation &&
                  (booking.acceptedLocation.community !==
                    booking.location.community ||
                    booking.acceptedLocation.subarea !==
                      booking.location.subarea) && (
                    <p>Accepted location: {area(booking.acceptedLocation)}</p>
                  )}
              </div>
            </BookingPanel>
            <BookingPanel title="Historical configuration" icon="tag">
              <p>
                Pricing reference:{" "}
                {booking.pricingReference ??
                  "Not recorded in the accepted source"}
              </p>
              {booking.pricingReference && (
                <Link to={`/pricing/${booking.pricingReference}`}>
                  Inspect preserved pricing reference
                </Link>
              )}
              {booking.planDefinitionId && (
                <p>
                  <Link to={`/plans/${booking.planDefinitionId}`}>
                    Inspect original service definition
                  </Link>
                </p>
              )}
              <p className="small secondary">
                The recorded amount, service and dates are accepted snapshots.
                New drafts do not recalculate them.
              </p>
            </BookingPanel>
            <BookingPanel title="Changes" icon="repeat">
              <div className="change-actions">
                <Button
                  disabled
                  title="Change review is outside this milestone"
                >
                  Review change · Unavailable
                </Button>
                <Button
                  variant="quiet"
                  disabled
                  title="Cancellation review is outside this milestone"
                >
                  Review cancellation · Unavailable
                </Button>
              </div>
            </BookingPanel>
          </div>
        ) : tab === "Payment" ? (
          <div className="details-grid">
            <Card title="Payment record">
              <dl className="detail-list">
                <div>
                  <dt>Status</dt>
                  <dd>{booking.payment}</dd>
                </div>
                <div>
                  <dt>Reference</dt>
                  <dd>{booking.receiptId || "Included collection"}</dd>
                </div>
                <div>
                  <dt>Service arrangement</dt>
                  <dd>{booking.arrangement}</dd>
                </div>
                <div>
                  <dt>Amount received</dt>
                  <dd>
                    {booking.payment === "Covered"
                      ? "Covered by monthly package"
                      : money(booking.paidPesewas)}
                  </dd>
                </div>
                <div>
                  <dt>Collection</dt>
                  <dd>{booking.collection}</dd>
                </div>
              </dl>
              <p className="small secondary">
                Synthetic payment snapshot · No live transaction
              </p>
              {financePaymentForBooking(business, booking.id) && (
                <p>
                  <Link
                    to={
                      "/payments/" +
                      financePaymentForBooking(business, booking.id)!.id
                    }
                  >
                    Open financial payment record
                  </Link>{" "}
                  · Confirmed refunds{" "}
                  {money(
                    paymentView(
                      business,
                      financePaymentForBooking(business, booking.id)!.id,
                    )!.refunded,
                  )}
                </p>
              )}
            </Card>
            <Price booking={booking} />
          </div>
        ) : (
          <Card title="Booking history">
            <AssignmentHistory bookingId={booking.id} />
            <ol className="history-list">
              {booking.history.map((event) => (
                <li key={event.time}>
                  <time>{event.time}</time>
                  <p>{event.event}</p>
                </li>
              ))}
            </ol>
          </Card>
        )}
      </div>
      {savedLocation && (
        <Dialog title="Saved location" onClose={() => setSavedLocation(false)}>
          <h3>{booking.customer}</h3>
          <dl className="detail-list">
            <div>
              <dt>Address</dt>
              <dd>{booking.location.address}</dd>
            </div>
            <div>
              <dt>Community</dt>
              <dd>{booking.location.community}</dd>
            </div>
            <div>
              <dt>Subarea</dt>
              <dd>{booking.location.subarea}</dd>
            </div>
            {booking.location.instructions && (
              <div>
                <dt>Instructions</dt>
                <dd>{booking.location.instructions}</dd>
              </div>
            )}
          </dl>
        </Dialog>
      )}
    </div>
  );
}
function Price({ booking }: { booking: import("@dumpiit/domain").Booking }) {
  return (
    <Card
      title={
        booking.booking === "Confirmed" ? "Accepted price" : "Received payment"
      }
    >
      <dl className="price-list">
        {booking.charges.map((charge) => (
          <div key={charge.label}>
            <dt>{charge.label}</dt>
            <dd>{money(charge.pesewas)}</dd>
          </div>
        ))}
        <div className="price-total">
          <dt>
            {booking.payment === "Covered"
              ? "Service arrangement"
              : "Total paid"}
          </dt>
          <dd>
            {booking.payment === "Covered"
              ? "Monthly included"
              : money(booking.paidPesewas === null ? null : paidTotal(booking))}
          </dd>
        </div>
      </dl>
      <p className="small secondary">
        {booking.receiptId
          ? `${booking.pricingReference ?? "Pricing reference not recorded"} · ${booking.receiptId}`
          : booking.payment === "Covered"
            ? "Included package · Sample record"
            : "Historical amount not supplied"}
      </p>
    </Card>
  );
}
