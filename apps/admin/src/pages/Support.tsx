import { useState, type ReactNode } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router";
import {
  supportCases,
  supportCategories,
  supportProblems,
  supportSource,
  supportHistory,
  supportFixtureClock,
  caseObligations,
  customerObligations,
  supportSourceHref,
  notifications,
  supportTemplates,
  templateFamilies,
  templateId,
  templateVersionKey,
  templateProblems,
  publicUpdates,
  messageSnapshot,
  previewSupportTemplate,
  notificationEligibility,
  recoveryFollowUps,
  recoveryFingerprint,
  recoveryProblems,
  deletionRequests,
  deletionStages,
  mediaFollowUp,
  mediaCleanupSummary,
  money,
  clock,
  timeMinutes,
  type SupportCase,
  type SupportSource,
  type SupportChange,
  type CaseStatus,
  type PublicUpdate,
  type MessageSnapshot,
  type MessageTemplate,
  type TemplateFamily,
  type NotificationRecord,
  type RecoveryFollowUp,
  type DeletionStage,
  type Outcome,
  type BusinessState,
} from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { commandMeta, validSupportReturn } from "../data/commands";
import { PageHeading } from "../components/Layout";
import { Button, Card, Dialog } from "../components/ui";
import { Feedback } from "../components/operations";

type ReviewRequest = {
  change: SupportChange;
  revision?: number;
  saved?: () => void;
};
function Field({
  label,
  value,
  onChange,
  type = "text",
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  multiline?: boolean;
}) {
  return (
    <label className="field">
      {label}
      {multiline ? (
        <textarea
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          aria-label={label}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}
function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly (readonly [string, string])[];
}) {
  return (
    <label className="field">
      {label}
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map(([v, n]) => (
          <option key={v} value={v}>
            {n}
          </option>
        ))}
      </select>
    </label>
  );
}
function Data({ rows }: { rows: readonly (readonly [string, ReactNode])[] }) {
  return (
    <dl className="detail-list">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
function Table({
  label,
  headers,
  children,
}: {
  label: string;
  headers: string[];
  children: ReactNode;
}) {
  return (
    <>
      <p className="table-context">Scroll horizontally for more columns.</p>
      <div
        className="table-scroll"
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        <table className="inventory-data-table">
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </>
  );
}
function useQuery() {
  const [q, set] = useSearchParams();
  return {
    q,
    update: (patch: Record<string, string>) => {
      const next = new URLSearchParams(window.location.search);
      for (const [k, v] of Object.entries(patch))
        if (v) next.set(k, v);
        else next.delete(k);
      set(next);
    },
  };
}
function Shell({
  title,
  children,
  caseId,
  permission = "support-read",
}: {
  title: string;
  children: ReactNode;
  caseId?: string;
  permission?: "support-read" | "notification-read" | "privacy-read";
}) {
  const m = useWorkspace();
  return (
    <section className="inventory-workspace">
      <PageHeading title={title} date="2027-02-19" />
      <nav className="change-actions" aria-label="Support navigation">
        {[
          ["/support", "Cases"],
          ...(caseId ? [["/support/" + caseId, "Case details"]] : []),
          ["/service-recovery", "Recovery"],
          ["/notifications", "Notifications"],
          ["/deletion-requests", "Deletion requests"],
        ].map(([to, label]) => (
          <Link className="button secondary" key={to} to={to}>
            {label}
          </Link>
        ))}
      </nav>
      <p className="table-context">
        Synthetic fixture clock: 19 February 2027 · 13:30 UTC. Communications
        and coordination are mock records.
      </p>
      {m.actor.active && m.actor.permissions.includes(permission) ? (
        children
      ) : (
        <p role="alert">This mock session cannot view this support area.</p>
      )}
    </section>
  );
}
export function SupportSourceLink({
  to,
  children,
}: {
  to: string;
  children: ReactNode;
}) {
  const l = useLocation();
  return (
    <Link to={to} state={{ supportReturn: l.pathname + l.search }}>
      {children}
    </Link>
  );
}
function canReadSource(
  s: MessageSnapshot["source"],
  permissions: readonly string[],
) {
  if (s.type === "Deletion") return permissions.includes("privacy-read");
  return (
    !["Payment", "Refund"].includes(s.type) ||
    permissions.includes("finance-read")
  );
}
function SourceLink({ source }: { source: MessageSnapshot["source"] }) {
  const m = useWorkspace();
  return canReadSource(source, m.actor.permissions) ? (
    <SupportSourceLink to={supportSourceHref(source)}>
      {source.type} · {source.id}
    </SupportSourceLink>
  ) : (
    <span>Restricted source · separate read capability required</span>
  );
}
function sources(
  s: BusinessState,
  customerId: string,
  extra = false,
): MessageSnapshot["source"][] {
  return [
    { type: "Customer", id: customerId } as SupportSource,
    ...s.bookings
      .filter((b) => b.customerId === customerId)
      .map((b) => ({ type: "Booking" as const, id: b.id })),
    ...s.bins
      .filter((b) => b.customerId === customerId)
      .flatMap((b) => [
        { type: "Return" as const, id: b.id },
        { type: "Bin" as const, id: b.binId },
        ...(b.temporaryId ? [{ type: "Bin" as const, id: b.temporaryId }] : []),
      ]),
    ...s.subscriptions
      .filter((p) => p.customerId === customerId)
      .map((p) => ({ type: "Subscription" as const, id: p.id })),
    ...s.financialPayments
      .filter((p) => p.customerId === customerId)
      .map((p) => ({ type: "Payment" as const, id: p.id })),
    ...s.refundRequests
      .filter((p) => p.customerId === customerId)
      .map((p) => ({ type: "Refund" as const, id: p.id })),
    ...(extra
      ? [
          ...supportCases(s)
            .filter((c) => c.customerId === customerId)
            .map((c) => ({ type: "Case" as const, id: c.id })),
          ...deletionRequests(s)
            .filter((d) => d.customerId === customerId)
            .map((d) => ({ type: "Deletion" as const, id: d.id })),
        ]
      : []),
  ];
}
function CustomerSelect({
  value,
  onChange,
  label = "Support customer",
}: {
  value: string;
  onChange: (v: string) => void;
  label?: string;
}) {
  const m = useWorkspace();
  return (
    <Select
      label={label}
      value={value}
      onChange={onChange}
      options={m.business.customers.map((c) => [c.id, c.name + " · " + c.id])}
    />
  );
}
function SourceSelect({
  customerId,
  value,
  onChange,
  extra = false,
  label = "Support source",
}: {
  customerId: string;
  value: MessageSnapshot["source"];
  onChange: (s: MessageSnapshot["source"]) => void;
  extra?: boolean;
  label?: string;
}) {
  const m = useWorkspace();
  return (
    <Select
      label={label}
      value={JSON.stringify(value)}
      onChange={(v) => onChange(JSON.parse(v) as MessageSnapshot["source"])}
      options={sources(m.business, customerId, extra)
        .filter((s) => canReadSource(s, m.actor.permissions))
        .map((s) => [JSON.stringify(s), s.type + " · " + s.id])}
    />
  );
}
function RecipientPreview({ snapshot }: { snapshot: MessageSnapshot }) {
  return (
    <section aria-label="Customer recipient preview">
      <Data
        rows={[
          ["Recipient", snapshot.recipient],
          ["Channel", snapshot.channel + " · synthetic only"],
          ["Template version", snapshot.templateVersionId],
          ["Source", snapshot.source.id],
          ["Subject", snapshot.subject],
        ]}
      />
      <p>{snapshot.body}</p>
      <p>
        Preview only. A transport attempt is separate from evidenced delivery.
      </p>
    </section>
  );
}
function Review({
  request,
  close,
}: {
  request: ReviewRequest;
  close: () => void;
}) {
  const m = useWorkspace(),
    [meta] = useState(() => ({
      ...commandMeta(request.revision ?? m.business.revision, "2027-02-19"),
      time: new Date(
        Date.parse(supportFixtureClock) + m.business.revision * 1000,
      ).toISOString(),
    })),
    [ack, setAck] = useState(false),
    [result, setResult] = useState<Outcome | null>(null),
    c = request.change;
  const errors = supportProblems(m.business, c, m.actor);
  if (meta.expectedRevision !== m.business.revision)
    errors.push(
      "Source revision changed. Keep the draft, close this review and reopen it from the current source.",
    );
  let preview: MessageSnapshot | null = null;
  try {
    if (c.kind === "customer-update") {
      const record = supportCases(m.business).find((r) => r.id === c.caseId)!;
      preview = messageSnapshot(
        m.business,
        record.customerId,
        { type: "Case", id: record.id },
        templateId("Support update") + "-v1",
        c.channel,
        meta.id,
        c.update,
      );
    }
  } catch {
    /* Validation explains unavailable sources. */
  }
  return (
    <Dialog title="Review support action" onClose={close}>
      <h3>{supportSource(c)}</h3>
      <p>{c.kind.replaceAll("-", " ")}</p>
      {preview && <RecipientPreview snapshot={preview} />}
      {c.kind === "template-save" && (
        <>
          <h3>{c.record.subject}</h3>
          <p>{c.record.body}</p>
          <p>New draft version; historical content remains unchanged.</p>
        </>
      )}
      {c.kind === "recovery" && (
        <Data
          rows={[
            ["Follow-up", c.record.action],
            [
              "Proposed context",
              c.record.date
                ? c.record.date +
                  " · " +
                  clock(c.record.start) +
                  "–" +
                  clock(c.record.end)
                : "Investigation only",
            ],
            ["Decision", c.record.state],
          ]}
        />
      )}
      <p>{c.note}</p>
      <p>
        Support records do not fulfil physical work, move money, consume
        entitlements or delete an account.
      </p>
      {errors.length > 0 && (
        <ul role="alert">
          {errors.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      )}
      <label className="check-line">
        <input
          type="checkbox"
          checked={ack}
          onChange={(e) => setAck(e.target.checked)}
        />
        I reviewed this support action and its source
      </label>
      <Feedback result={result} />
      <div className="dialog-actions">
        <Button onClick={close}>Back to support draft</Button>
        <Button
          variant="primary"
          disabled={!ack || errors.length > 0}
          onClick={() => {
            const out = m.execute({
              type: "support",
              ...meta,
              change: c,
              reviewed: ack,
            });
            setResult(out);
            if (out.ok) {
              request.saved?.();
              close();
            }
          }}
        >
          Accept support action
        </Button>
      </div>
    </Dialog>
  );
}
function History({ id }: { id: string }) {
  const m = useWorkspace(),
    rows = supportHistory(m.business, id);
  return (
    <Card title="Coordination history">
      {rows.length ? (
        rows.map((e) => (
          <div className="record-row" key={e.id}>
            <p>
              {e.time} · {e.actor} · {e.change.kind}
            </p>
            {e.change.kind === "internal-note" ? (
              m.actor.permissions.includes("support-note") ? (
                <p>Internal only: {e.change.note}</p>
              ) : (
                <p>Private note restricted.</p>
              )
            ) : (
              <p>{e.change.note}</p>
            )}
            {"evidence" in e.change && e.change.evidence && (
              <p>Evidence: {e.change.evidence}</p>
            )}
          </div>
        ))
      ) : (
        <p>No accepted coordination event yet.</p>
      )}
    </Card>
  );
}
function Obligations({ record }: { record: SupportCase }) {
  const m = useWorkspace(),
    rows = caseObligations(m.business, record);
  return (
    <Card title="Current source obligations">
      {rows.length ? (
        <Table
          label="Case obligation table"
          headers={["Source", "Operation", "Current state", "Outstanding"]}
        >
          {rows.map((o) => (
            <tr key={o.id}>
              <td>
                <SupportSourceLink to={o.href}>{o.id}</SupportSourceLink>
                {m.business.physicalBins.some((b) => b.id === o.id) && (
                  <p>
                    <SupportSourceLink to={"/bins/" + o.id}>
                      Inspect {o.id} custody
                    </SupportSourceLink>
                  </p>
                )}
              </td>
              <td>{o.label}</td>
              <td>{o.state}</td>
              <td>{o.outstanding ? "Yes" : "Fulfilled by accepted source"}</td>
            </tr>
          ))}
        </Table>
      ) : (
        <p>
          No linked operational obligation loaded. Remedy/resolution policy
          still requires review.
        </p>
      )}
    </Card>
  );
}
function CustomerObligations({ customerId }: { customerId: string }) {
  const m = useWorkspace(),
    o = customerObligations(m.business, customerId);
  return (
    <Card title="Customer services and company property">
      <SupportSourceLink to={"/customers/" + customerId}>
        Open customer {o.customer?.name ?? customerId}
      </SupportSourceLink>
      <h3>Bookings</h3>
      {o.bookings.length ? (
        o.bookings.map((b) => (
          <p key={b.id}>
            <SupportSourceLink to={"/bookings/" + b.id}>
              {b.id}
            </SupportSourceLink>{" "}
            · {b.date} · {b.window} · {b.booking} ·{" "}
            {m.business.progress.find((p) => p.bookingId === b.id)?.state ??
              "Not started"}{" "}
            · accepted price{" "}
            {b.arrangement !== "Monthly included" && b.charges.length === 0
              ? "Amount not loaded"
              : b.arrangement === "Monthly included"
                ? "Covered entitlement; no additional charge"
                : money(b.charges.reduce((n, c) => n + c.pesewas, 0))}
          </p>
        ))
      ) : (
        <p>No bookings for this customer.</p>
      )}
      <h3>Subscriptions</h3>
      {o.subscriptions.length ? (
        o.subscriptions.map((p) => (
          <p key={p.id}>
            <SupportSourceLink to={"/subscriptions/" + p.id}>
              {p.id}
            </SupportSourceLink>{" "}
            · {p.status} ·{" "}
            {p.terms.collections === 4
              ? "Exactly four monthly collections"
              : "Configured terms"}
          </p>
        ))
      ) : (
        <p>No subscription records.</p>
      )}
      <h3>Company bins</h3>
      {o.bins.map((b) => (
        <div key={b.id} className="record-row">
          <p>
            <SupportSourceLink to={"/returns/" + b.id}>
              {b.id}
            </SupportSourceLink>{" "}
            ·{" "}
            <SupportSourceLink to={"/bins/" + b.binId}>
              {b.binId}
            </SupportSourceLink>{" "}
            · {b.original?.custody} · original return{" "}
            {b.outcome.returned ? "Fulfilled" : "Owed"}
          </p>
          {b.temporaryId && (
            <p>
              <SupportSourceLink to={"/bins/" + b.temporaryId}>
                {b.temporaryId}
              </SupportSourceLink>{" "}
              · {b.temporary?.custody} · retrieval{" "}
              {b.outcome.retrieved ? "Fulfilled" : "Owed"} · included rubbish{" "}
              {b.outcome.rubbish ? "Handled" : "Owed; no extra charge"}
            </p>
          )}
        </div>
      ))}
      {!o.bins.length && <p>No return/retrieval obligations loaded.</p>}
      {o.companyBins
        .filter(
          (a) =>
            !o.bins.some((b) => b.binId === a.id || b.temporaryId === a.id),
        )
        .map((a) => (
          <p key={a.id}>
            <SupportSourceLink to={"/bins/" + a.id}>{a.id}</SupportSourceLink> ·{" "}
            {a.custody}
          </p>
        ))}
      <h3>Payments and refunds</h3>
      {m.actor.permissions.includes("finance-read") ? (
        <>
          {o.payments.map((p) => (
            <p key={p.id}>
              <SupportSourceLink to={"/payments/" + p.id}>
                {p.id}
              </SupportSourceLink>{" "}
              · {p.state} · {money(p.snapshot.amountPesewas)} · confirmed
              refunds {money(p.refunded)}
            </p>
          ))}
          {o.refunds.map((r) => (
            <p key={r.id}>
              <SupportSourceLink to={"/refunds/" + r.id}>
                {r.id}
              </SupportSourceLink>{" "}
              · review in owning refund workflow
            </p>
          ))}
          {!o.payments.length && !o.refunds.length && (
            <p>No financial source records for this customer.</p>
          )}
        </>
      ) : (
        <p>
          Financial sources restricted; coordinate with the financial owner.
        </p>
      )}
      <p>
        These source records remain intact after a support or
        deletion-coordination update.
      </p>
    </Card>
  );
}
export function SupportCustomerLinks({ customerId }: { customerId: string }) {
  const m = useWorkspace();
  if (!m.actor.permissions.includes("support-read")) return null;
  const cases = supportCases(m.business).filter(
      (c) => c.customerId === customerId,
    ),
    requests = deletionRequests(m.business).filter(
      (r) => r.customerId === customerId,
    );
  return (
    <Card title="Support coordination">
      <Link to={"/support?customer=" + customerId}>
        View customer support cases
      </Link>
      {cases.map((c) => (
        <p key={c.id}>
          <Link to={"/support/" + c.id}>{c.id}</Link> · {c.status}
        </p>
      ))}
      {m.actor.permissions.includes("privacy-read") && (
        <>
          {requests.map((r) => (
            <p key={r.id}>
              <Link to={"/deletion-requests?request=" + r.id}>{r.id}</Link> ·{" "}
              {r.state}
            </p>
          ))}
          <Link to={"/deletion-requests?customer=" + customerId}>
            Account-deletion coordination
          </Link>
        </>
      )}
    </Card>
  );
}

export function SupportCases() {
  const m = useWorkspace(),
    { q, update } = useQuery(),
    [creating, setCreating] = useState(false),
    search = (q.get("q") ?? "").toLowerCase(),
    status = q.get("status") ?? "",
    category = q.get("category") ?? "",
    rows = supportCases(m.business).filter(
      (c) =>
        (!status || c.status === status) &&
        (!category || c.category === category) &&
        (!q.get("customer") || c.customerId === q.get("customer")) &&
        (!q.get("date") || c.reportedAt.slice(0, 10) === q.get("date")) &&
        [
          c.id,
          c.subject,
          c.source.id,
          m.business.customers.find((x) => x.id === c.customerId)?.name ?? "",
        ]
          .join(" ")
          .toLowerCase()
          .includes(search),
    );
  return (
    <Shell title="Support cases">
      <div className="booking-toolbar">
        <Field
          label="Find case, customer or source"
          value={q.get("q") ?? ""}
          onChange={(v) => update({ q: v })}
        />
        <Select
          label="Case status filter"
          value={status}
          onChange={(v) => update({ status: v })}
          options={[
            ["", "All statuses"],
            ...[
              "Open",
              "Investigating",
              "Customer information needed",
              "Recovery review",
              "Resolved",
            ].map((v) => [v, v] as const),
          ]}
        />
        <Select
          label="Case category filter"
          value={category}
          onChange={(v) => update({ category: v })}
          options={[
            ["", "All categories"],
            ...supportCategories.map((v) => [v, v] as const),
          ]}
        />
        <Field
          label="Case reported date"
          type="date"
          value={q.get("date") ?? ""}
          onChange={(v) => update({ date: v })}
        />
        <Button
          onClick={() =>
            update({ q: "", status: "", category: "", customer: "", date: "" })
          }
        >
          Clear case filters
        </Button>
        <Button
          variant="primary"
          disabled={!m.actor.permissions.includes("support-write")}
          onClick={() => setCreating(true)}
        >
          New support case
        </Button>
      </div>
      <Table
        label="Support cases table"
        headers={[
          "Case / customer",
          "Issue / source",
          "Owner / status",
          "Next action / follow-up",
        ]}
      >
        {rows.map((c) => (
          <tr key={c.id}>
            <td>
              <Link
                to={"/support/" + c.id}
                state={{ caseListReturn: "/support" + window.location.search }}
              >
                {c.id}
              </Link>
              <p>
                {m.business.customers.find((x) => x.id === c.customerId)?.name}
              </p>
              <p>{c.reportedAt}</p>
            </td>
            <td>
              {c.category}
              <p>{c.subject}</p>
              <SourceLink source={c.source} />
            </td>
            <td>
              {c.ownerEmployeeId || "Unassigned"}
              <p>{c.status}</p>
            </td>
            <td>
              {c.nextAction}
              <p>{c.followUp || "No staff follow-up recorded"}</p>
              {c.followUp &&
                c.followUp < supportFixtureClock &&
                c.status !== "Resolved" && (
                  <strong>
                    Recorded staff follow-up overdue (fixture clock)
                  </strong>
                )}
            </td>
          </tr>
        ))}
      </Table>
      {!rows.length && <p>No matching support cases.</p>}
      {creating && <NewCase close={() => setCreating(false)} />}
    </Shell>
  );
}
function NewCase({ close }: { close: () => void }) {
  const m = useWorkspace(),
    navigate = useNavigate(),
    [revision] = useState(m.business.revision),
    [customer, setCustomer] = useState("CUS-B01-3"),
    [source, setSource] = useState<SupportSource>({
      type: "Booking",
      id: "COL-B01-03",
    }),
    [id, setId] = useState(() => "SUP-" + crypto.randomUUID()),
    [category, setCategory] =
      useState<SupportCase["category"]>("Delayed collection"),
    [subject, setSubject] = useState(""),
    [description, setDescription] = useState(""),
    [review, setReview] = useState<ReviewRequest | null>(null);
  const record: SupportCase = {
    id,
    customerId: customer,
    source,
    category,
    subject,
    description,
    reportedAt: supportFixtureClock,
    ownerEmployeeId: "",
    status: "Open",
    followUp: "",
    nextAction: "Investigate source and customer arrangement",
  };
  return (
    <Dialog title="New support case" onClose={close}>
      <Field label="Case reference" value={id} onChange={setId} />
      <CustomerSelect
        value={customer}
        onChange={(v) => {
          setCustomer(v);
          setSource({ type: "Customer", id: v });
        }}
      />
      <SourceSelect
        customerId={customer}
        value={source}
        onChange={(v) => setSource(v as SupportSource)}
      />
      <Select
        label="Case category"
        value={category}
        onChange={(v) => setCategory(v as SupportCase["category"])}
        options={supportCategories.map((v) => [v, v])}
      />
      <Field label="Case subject" value={subject} onChange={setSubject} />
      <Field
        label="Issue description"
        value={description}
        onChange={setDescription}
        multiline
      />
      <Button
        variant="primary"
        onClick={() =>
          setReview({
            revision,
            change: {
              kind: "case-create",
              record,
              note: "Create source-linked synthetic support case: " + subject,
            },
            saved: () => {
              close();
              navigate("/support/" + record.id);
            },
          })
        }
      >
        Review new case
      </Button>
      {review && <Review request={review} close={() => setReview(null)} />}
    </Dialog>
  );
}
export function SupportCaseDetails() {
  const { id } = useParams(),
    m = useWorkspace(),
    record = supportCases(m.business).find((c) => c.id === id);
  return record ? (
    <CaseWorkspace key={record.id} record={record} />
  ) : (
    <Shell title="Support case details">
      <p role="alert">Case unavailable. No unrelated customer data loaded.</p>
    </Shell>
  );
}
function CaseWorkspace({ record }: { record: SupportCase }) {
  const m = useWorkspace(),
    location = useLocation(),
    [editor, setEditor] = useState<"followup" | "note" | "reply" | null>(null),
    [revision, setRevision] = useState(m.business.revision),
    [owner, setOwner] = useState(record.ownerEmployeeId),
    [status, setStatus] = useState<CaseStatus>(record.status),
    [next, setNext] = useState(record.nextAction),
    [follow, setFollow] = useState(record.followUp.slice(0, 16)),
    [note, setNote] = useState(""),
    [evidence, setEvidence] = useState(""),
    [publicUpdate, setPublicUpdate] = useState<PublicUpdate>("reviewing"),
    [review, setReview] = useState<ReviewRequest | null>(null);
  const c = m.business.customers.find((c) => c.id === record.customerId),
    b =
      record.source.type === "Booking"
        ? m.business.bookings.find((b) => b.id === record.source.id)
        : undefined;
  function open(e: typeof editor) {
    setEditor(e);
    setRevision(m.business.revision);
    setOwner(record.ownerEmployeeId);
    setStatus(record.status);
    setNext(record.nextAction);
    setFollow(record.followUp.slice(0, 16));
    setNote("");
    setEvidence("");
  }
  return (
    <Shell title="Support case details" caseId={record.id}>
      <Link
        className="button secondary"
        to={
          validSupportReturn(
            (location.state as { caseListReturn?: unknown } | null)
              ?.caseListReturn,
          ) ?? "/support"
        }
      >
        Back to cases
      </Link>
      <Card title={record.subject}>
        <Data
          rows={[
            ["Case", record.id],
            [
              "Customer",
              <SupportSourceLink to={"/customers/" + record.customerId}>
                {c?.name ?? record.customerId}
              </SupportSourceLink>,
            ],
            ["Category", record.category],
            ["Reported", record.reportedAt],
            ["Status", record.status],
            ["Owner", record.ownerEmployeeId || "Unassigned"],
            ["Source", <SourceLink source={record.source} />],
            ["Next action", record.nextAction],
            ["Recorded staff follow-up", record.followUp || "Not recorded"],
          ]}
        />
        <p>{record.description}</p>
        {b && (
          <Data
            rows={[
              ["Source booking", b.booking],
              ["Service date / window", b.date + " · " + b.window],
              [
                "Collection",
                m.business.progress.find((p) => p.bookingId === b.id)?.state ??
                  "Not started",
              ],
              ["Accepted arrangement", b.arrangement],
              [
                "Accepted source price",
                b.arrangement !== "Monthly included" && b.charges.length === 0
                  ? "Amount not loaded"
                  : b.arrangement === "Monthly included"
                    ? "Covered entitlement; no additional charge"
                    : money(b.charges.reduce((n, c) => n + c.pesewas, 0)),
              ],
            ]}
          />
        )}
        {b &&
          m.business.assignments
            .filter((a) => a.bookingIds.includes(b.id))
            .map((a) => (
              <p key={a.id}>
                Recorded internal assignment:{" "}
                <SupportSourceLink to={"/drivers/" + a.driverId}>
                  {a.driverId}
                </SupportSourceLink>{" "}
                ·{" "}
                <SupportSourceLink to={"/vehicles/" + a.vehicleId}>
                  {a.vehicleId}
                </SupportSourceLink>
                . Excluded from customer messages.
              </p>
            ))}
        <div className="change-actions">
          <Button
            disabled={!m.actor.permissions.includes("support-write")}
            onClick={() => open("followup")}
          >
            Owner, follow-up and status
          </Button>
          <Button
            disabled={!m.actor.permissions.includes("support-note")}
            onClick={() => open("note")}
          >
            Add internal note
          </Button>
          <Button
            variant="primary"
            disabled={!m.actor.permissions.includes("support-message")}
            onClick={() => open("reply")}
          >
            Customer update
          </Button>
          <Link
            className="button secondary"
            to={"/service-recovery?case=" + record.id}
          >
            Review recovery
          </Link>
        </div>
      </Card>
      <Obligations record={record} />
      <Card title="Internal investigation notes">
        {m.actor.permissions.includes("support-note") ? (
          supportHistory(m.business, record.id)
            .filter((e) => e.change.kind === "internal-note")
            .map((e) => (
              <p key={e.id}>
                {e.time} · {e.change.note}
              </p>
            ))
        ) : (
          <p>Private internal notes restricted.</p>
        )}
        <p>Internal notes are excluded from recipient snapshots.</p>
      </Card>
      <Card title="Customer-visible updates">
        {notifications(m.business)
          .filter(
            (n) =>
              n.snapshot.source.type === "Case" &&
              n.snapshot.source.id === record.id,
          )
          .map((n) => (
            <div className="record-row" key={n.id}>
              <p>
                <SupportSourceLink to={"/notifications?notification=" + n.id}>
                  {n.id}
                </SupportSourceLink>{" "}
                · {n.attempts.at(-1)?.state}
              </p>
              <p>{n.snapshot.subject}</p>
              <p>{n.snapshot.body}</p>
            </div>
          ))}
        <p>Communication records do not complete the source operation.</p>
      </Card>
      {b && (
        <Card title="Pickup-media lifecycle">
          <p>{mediaFollowUp(m.business, b.id)}</p>
          <p>{mediaCleanupSummary(m.business,b.id)}</p>
          {m.actor.permissions.includes('media-read')&&<SupportSourceLink to={'/media-cleanup?task='+encodeURIComponent('CLEANUP:'+b.id)}>Open pickup cleanup monitor</SupportSourceLink>}
          <p>
            No pickup gallery, thumbnail, download or media copy is created in
            Support.
          </p>
          <Button
            disabled={!m.actor.permissions.includes("support-write")}
            onClick={() =>
              setReview({
                change: {
                  kind: "media-followup",
                  bookingId: b.id,
                  state: "Failed",
                  evidence: "TEST-CLEANUP-FOLLOWUP",
                  note: "Synthetic cleanup failure recorded for investigation; technical deletion remains unverified.",
                },
              })
            }
          >
            Record failed cleanup follow-up
          </Button>
        </Card>
      )}
      <History id={record.id} />
      {editor && (
        <Dialog
          onClose={() => setEditor(null)}
          title={
            editor === "note"
              ? "Private note draft"
              : editor === "reply"
                ? "Customer update draft"
                : "Case follow-up draft"
          }
        >
          {editor === "followup" && (
            <>
              <Select
                label="Responsible employee"
                value={owner}
                onChange={setOwner}
                options={[
                  ["", "Unassigned"],
                  ...m.business.employees.map(
                    (e) =>
                      [
                        e.id,
                        e.id +
                          " · " +
                          (m.business.persons.find((p) => p.id === e.personId)
                            ?.name ?? e.personId) +
                          " · " +
                          e.status,
                      ] as const,
                  ),
                ]}
              />
              <Select
                label="Case status"
                value={status}
                onChange={(v) => setStatus(v as CaseStatus)}
                options={[
                  "Open",
                  "Investigating",
                  "Customer information needed",
                  "Recovery review",
                  "Resolved",
                ].map((v) => [v, v])}
              />
              <Field
                label="Next support action"
                value={next}
                onChange={setNext}
              />
              <Field
                label="Recorded staff follow-up (UTC)"
                value={follow}
                onChange={setFollow}
                type="datetime-local"
              />
              <Field
                label="Resolution/source evidence"
                value={evidence}
                onChange={setEvidence}
              />
            </>
          )}
          {editor === "reply" && (
            <Select
              label="Public update content"
              value={publicUpdate}
              onChange={(v) => setPublicUpdate(v as PublicUpdate)}
              options={Object.entries(publicUpdates)}
            />
          )}
          <Field
            label={editor === "note" ? "Internal note" : "Coordination reason"}
            value={note}
            onChange={setNote}
            multiline
          />
          <div className="change-actions">
            <Button onClick={() => setEditor(null)}>Close draft</Button>
            <Button
              variant="primary"
              onClick={() => {
                const change: SupportChange =
                  editor === "note"
                    ? { kind: "internal-note", caseId: record.id, note }
                    : editor === "reply"
                      ? {
                          kind: "customer-update",
                          caseId: record.id,
                          notificationId: "NOT-" + crypto.randomUUID(),
                          update: publicUpdate,
                          channel: "Email",
                          note,
                        }
                      : {
                          kind: "case-update",
                          caseId: record.id,
                          ownerEmployeeId: owner,
                          status,
                          nextAction: next,
                          followUp: follow ? follow + ":00Z" : "",
                          evidence,
                          note,
                        };
                setReview({ revision, change, saved: () => setEditor(null) });
              }}
            >
              Review case action
            </Button>
          </div>
        </Dialog>
      )}
      {review && <Review request={review} close={() => setReview(null)} />}
    </Shell>
  );
}

export function ServiceRecovery() {
  const m = useWorkspace(),
    { q, update } = useQuery(),
    [editing, setEditing] = useState<SupportCase | null>(null),
    rows = supportCases(m.business).filter(
      (c) =>
        (!q.get("category") || c.category === q.get("category")) &&
        (!q.get("case") || c.id === q.get("case")) &&
        (c.status !== "Resolved" ||
          caseObligations(m.business, c).some((o) => o.outstanding)),
    );
  return (
    <Shell title="Service recovery queue">
      <div className="booking-toolbar">
        <Select
          label="Recovery issue filter"
          value={q.get("category") ?? ""}
          onChange={(v) => update({ category: v })}
          options={[
            ["", "All operational issues"],
            ...supportCategories.map((v) => [v, v] as const),
          ]}
        />
        <Button onClick={() => update({ category: "", case: "" })}>
          Clear recovery filters
        </Button>
        <SupportSourceLink to="/calendar">
          Inspect shared calendar
        </SupportSourceLink>
        <SupportSourceLink to="/dispatch">
          Open existing Dispatch
        </SupportSourceLink>
      </div>
      <Table
        label="Service recovery table"
        headers={[
          "Case / customer",
          "Actual work still owed",
          "Owning source / arrangement",
          "Follow-up",
        ]}
      >
        {rows.map((c) => (
          <tr key={c.id}>
            <td>
              <Link to={"/support/" + c.id}>{c.id}</Link>
              <p>
                {m.business.customers.find((x) => x.id === c.customerId)?.name}
              </p>
              <p>{c.category}</p>
            </td>
            <td>
              {caseObligations(m.business, c).map((o) => (
                <p key={o.id}>
                  {o.id} · {o.label} · {o.outstanding ? "Owed" : "Fulfilled"}
                </p>
              ))}
            </td>
            <td>
              <SourceLink source={c.source} />
              <p>{c.nextAction}</p>
            </td>
            <td>
              {c.status}
              <p>{c.ownerEmployeeId || "Unassigned"}</p>
              <Button
                disabled={!m.actor.permissions.includes("support-recovery")}
                onClick={() => setEditing(c)}
              >
                Propose follow-up {c.id}
              </Button>
            </td>
          </tr>
        ))}
      </Table>
      {!rows.length && <p>No matching recovery cases.</p>}
      <Card title="Recorded recovery proposals">
        {recoveryFollowUps(m.business).map((r) => (
          <div key={r.id} className="record-row">
            <p>
              {r.id} · {r.caseId} · {r.state}
            </p>
            <p>
              {r.note} · {r.date}{" "}
              {r.date && clock(r.start) + "–" + clock(r.end)}
            </p>
            <p>{r.customerArrangement || "Investigation only"}</p>
            {recoveryProblems(m.business, r).length > 0 && (
              <p>
                Current source requires review:{" "}
                {recoveryProblems(m.business, r).join(" ")}
              </p>
            )}
            <p>
              No replacement booking, assignment, charge or entitlement movement
              created.
            </p>
          </div>
        ))}
        {!recoveryFollowUps(m.business).length && (
          <p>No recovery follow-up accepted yet.</p>
        )}
      </Card>
      {editing && (
        <RecoveryEditor
          key={editing.id}
          record={editing}
          close={() => setEditing(null)}
        />
      )}
    </Shell>
  );
}
function RecoveryEditor({
  record,
  close,
}: {
  record: SupportCase;
  close: () => void;
}) {
  const m = useWorkspace(),
    [revision] = useState(m.business.revision),
    [fingerprint] = useState(() => recoveryFingerprint(m.business, record)),
    [id, setId] = useState(() => "REC-" + crypto.randomUUID()),
    [action, setAction] = useState<RecoveryFollowUp["action"]>("Investigate"),
    [date, setDate] = useState("2027-02-26"),
    [start, setStart] = useState("10:00"),
    [end, setEnd] = useState("12:00"),
    [driver, setDriver] = useState("DRV-007"),
    [vehicle, setVehicle] = useState("GA-2418-24"),
    [arrangement, setArrangement] = useState(""),
    [note, setNote] = useState(""),
    [review, setReview] = useState<ReviewRequest | null>(null);
  const r: RecoveryFollowUp = {
    id,
    caseId: record.id,
    action,
    date: action === "Propose visit" ? date : "",
    start: action === "Propose visit" ? timeMinutes(start) : 0,
    end: action === "Propose visit" ? timeMinutes(end) : 0,
    driverId: action === "Propose visit" ? driver : "",
    vehicleId: action === "Propose visit" ? vehicle : "",
    customerArrangement: action === "Propose visit" ? arrangement : "",
    fingerprint,
    note,
    state:
      action === "Investigate"
        ? "Recorded follow-up"
        : "Proposal recorded; owning workflow pending",
  };
  return (
    <Dialog title="Recovery follow-up draft" onClose={close}>
      <SourceLink source={record.source} />
      <Field label="Recovery reference" value={id} onChange={setId} />
      <Select
        label="Recovery action"
        value={action}
        onChange={(v) => setAction(v as RecoveryFollowUp["action"])}
        options={[
          ["Investigate", "Investigate"],
          ["Propose visit", "Propose visit (unbooked)"],
        ]}
      />
      {action === "Propose visit" && (
        <>
          <div className="booking-toolbar">
            <Field
              label="Proposed recovery date"
              type="date"
              value={date}
              onChange={setDate}
            />
            <Field
              label="Proposed start time"
              type="time"
              value={start}
              onChange={setStart}
            />
            <Field
              label="Proposed end time"
              type="time"
              value={end}
              onChange={setEnd}
            />
          </div>
          <Select
            label="Recovery Driver"
            value={driver}
            onChange={setDriver}
            options={m.business.drivers.map((d) => [
              d.id,
              d.name +
                " · " +
                d.id +
                (d.authorised && d.available
                  ? " · availability checked at review"
                  : " · unavailable/unauthorised"),
            ])}
          />
          <Select
            label="Recovery vehicle"
            value={vehicle}
            onChange={setVehicle}
            options={m.business.vehicles.map((v) => [
              v.id,
              v.registration +
                (v.available
                  ? " · availability checked at review"
                  : " · unavailable"),
            ])}
          />
          <Field
            label="Customer arrangement context"
            multiline
            value={arrangement}
            onChange={setArrangement}
          />
          <p>
            Shared capacity, restrictions and existing reservations are checked.
            Compatibility, remedy and owning-workflow acceptance remain pending;
            this records no appointment.
          </p>
        </>
      )}
      <Field
        label="Recovery reason"
        value={note}
        onChange={setNote}
        multiline
      />
      <Button
        variant="primary"
        onClick={() =>
          setReview({
            revision,
            change: { kind: "recovery", record: r, note },
            saved: close,
          })
        }
      >
        Review recovery follow-up
      </Button>
      {review && <Review request={review} close={() => setReview(null)} />}
    </Dialog>
  );
}

export function NotificationsTemplates() {
  const m = useWorkspace(),
    { q, update } = useQuery(),
    [review, setReview] = useState<ReviewRequest | null>(null),
    [composing, setComposing] = useState(false),
    [editing, setEditing] = useState<MessageTemplate | null>(null),
    [newTemplate, setNewTemplate] = useState(false),
    [publicationNote, setPublicationNote] = useState(""),
    all = notifications(m.business),
    templates = supportTemplates(m.business),
    selected = all.find((n) => n.id === q.get("notification")),
    search = (q.get("q") ?? "").toLowerCase(),
    rows = all.filter(
      (n) =>
        (!q.get("template") ||
          n.snapshot.templateVersionId === q.get("template")) &&
        (!q.get("stage") || n.attempts.at(-1)?.state === q.get("stage")) &&
        [n.id, n.snapshot.recipient, n.snapshot.source.id]
          .join(" ")
          .toLowerCase()
          .includes(search),
    );
  return (
    <Shell title="Notifications and templates" permission="notification-read">
      <div className="change-actions">
        <Button onClick={() => update({ view: "", notification: "" })}>
          Notification history
        </Button>
        <Button onClick={() => update({ view: "templates", notification: "" })}>
          Template library
        </Button>
      </div>
      {q.get("view") === "templates" ? (
        <>
          <div className="change-actions">
            <Button
              variant="primary"
              disabled={!m.actor.permissions.includes("template-write")}
              onClick={() => {
                setNewTemplate(true);
                setEditing(null);
              }}
            >
              New template draft
            </Button>
            <Field
              label="Publication proposal reason"
              value={publicationNote}
              onChange={setPublicationNote}
            />
          </div>
          <Table
            label="Template versions table"
            headers={[
              "Template / version",
              "Family / state",
              "Permitted variables",
              "Actions",
            ]}
          >
            {templates.map((t) => (
              <tr key={templateVersionKey(t)}>
                <td>
                  {templateVersionKey(t)}
                  <p>{t.subject}</p>
                  <details>
                    <summary>View template content</summary>
                    <p>{t.body}</p>
                    <p>
                      {m.business.supportEvents.find(
                        (e) =>
                          e.change.kind === "template-save" &&
                          e.change.record.id === t.id &&
                          e.change.record.version === t.version,
                      )?.time ?? "Retained published v1 fixture"}
                    </p>
                  </details>
                  <Link
                    to={
                      "/notifications?template=" +
                      encodeURIComponent(templateVersionKey(t))
                    }
                  >
                    Messages using {templateVersionKey(t)}
                  </Link>
                </td>
                <td>
                  {t.family}
                  <p>{t.status}</p>
                </td>
                <td>{t.variables.join(", ")}</td>
                <td>
                  <Button
                    disabled={!m.actor.permissions.includes("template-write")}
                    onClick={() => {
                      setEditing(t);
                      setNewTemplate(false);
                    }}
                  >
                    {t.status === "Draft"
                      ? "Revise draft "
                      : "Create successor "}
                    {templateVersionKey(t)}
                  </Button>
                  {t.status === "Draft" && (
                    <Button
                      disabled={!m.actor.permissions.includes("template-write")}
                      onClick={() =>
                        setReview({
                          change: {
                            kind: "template-propose",
                            templateVersionId: templateVersionKey(t),
                            note: publicationNote,
                          },
                        })
                      }
                    >
                      Review publication {templateVersionKey(t)}
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </Table>
          <p>
            Only the retained published fixture versions can send. A new
            publication proposal does not activate a template or rewrite prior
            messages.
          </p>
        </>
      ) : (
        <>
          <div className="booking-toolbar">
            <Field
              label="Find notification or recipient"
              value={q.get("q") ?? ""}
              onChange={(v) => update({ q: v })}
            />
            <Select
              label="Notification state filter"
              value={q.get("stage") ?? ""}
              onChange={(v) => update({ stage: v })}
              options={[
                ["", "All states"],
                ...[
                  "Draft",
                  "Queued",
                  "Processing",
                  "Sent",
                  "Delivery unknown",
                  "Delivery confirmed",
                  "Failed",
                  "Retry pending",
                  "Cancelled",
                ].map((v) => [v, v] as const),
              ]}
            />
            <Button onClick={() => update({ q: "", stage: "", template: "" })}>
              Clear notification filters
            </Button>
            <Button
              variant="primary"
              disabled={!m.actor.permissions.includes("notification-send")}
              onClick={() => setComposing(true)}
            >
              New notification draft
            </Button>
          </div>
          <Table
            label="Notification history table"
            headers={[
              "Notification / recipient",
              "Source / trigger",
              "Template / channel",
              "Attempt / delivery",
            ]}
          >
            {rows.map((n) => (
              <tr key={n.id}>
                <td>
                  <Button onClick={() => update({ notification: n.id })}>
                    {n.id}
                  </Button>
                  <p>{n.snapshot.recipient}</p>
                </td>
                <td>
                  <SourceLink source={n.snapshot.source} />
                  <p>{n.snapshot.triggerId}</p>
                </td>
                <td>
                  {n.snapshot.templateVersionId}
                  <p>{n.snapshot.channel} · mock transport</p>
                </td>
                <td>
                  {n.attempts.at(-1)?.state}
                  <p>
                    {n.attempts.at(-1)?.state === "Sent"
                      ? "Delivery unknown"
                      : n.attempts.at(-1)?.state === "Delivery confirmed"
                        ? "Explicit synthetic evidence only"
                        : "No confirmed delivery"}
                  </p>
                </td>
              </tr>
            ))}
          </Table>
          {!rows.length && <p>No matching notifications.</p>}
        </>
      )}
      {selected && (
        <NotificationDetail
          key={selected.id}
          record={selected}
          close={() => update({ notification: "" })}
          review={setReview}
        />
      )}
      {composing && <NotificationComposer close={() => setComposing(false)} />}
      {(editing || newTemplate) && (
        <TemplateEditor
          key={editing ? templateVersionKey(editing) : "new"}
          initial={editing}
          close={() => {
            setEditing(null);
            setNewTemplate(false);
          }}
        />
      )}
      {review && <Review request={review} close={() => setReview(null)} />}
    </Shell>
  );
}
function NotificationDetail({
  record,
  close,
  review,
}: {
  record: NotificationRecord;
  close: () => void;
  review: (r: ReviewRequest) => void;
}) {
  const m = useWorkspace(),
    [note, setNote] = useState(""),
    [evidence, setEvidence] = useState(""),
    [attemptId, setAttemptId] = useState(() => "ATT-" + crypto.randomUUID()),
    a = record.attempts.at(-1)!;
  type Action = Extract<
    SupportChange,
    { kind: "notification-transition" }
  >["action"];
  const actions: Action[] =
    a.state === "Draft"
      ? ["Queue", "Cancel"]
      : ["Queued", "Retry pending"].includes(a.state)
        ? ["Start", "Cancel"]
        : a.state === "Processing"
          ? ["Sent", "Failed"]
          : a.state === "Sent"
            ? ["Delivery unknown", "Delivery confirmed"]
            : a.state === "Delivery unknown"
              ? ["Delivery confirmed"]
              : [];
  const eligible = notificationEligibility(m.business, record);
  return (
    <Dialog title={"Notification " + record.id} onClose={close}>
      <RecipientPreview snapshot={record.snapshot} />
      <SourceLink source={record.snapshot.source} />
      <p>
        Current state: {a.state}.{" "}
        {a.state === "Sent"
          ? "Transport sent; delivery unknown."
          : "A send attempt is not confirmed delivery."}
      </p>
      {eligible.length > 0 && (
        <p>
          Current send eligibility: {eligible.join(" ")} Historical snapshots
          remain intact.
        </p>
      )}
      <Table
        label="Notification attempt table"
        headers={["Attempt / correlation", "State / time", "Evidence / reason"]}
      >
        {record.attempts.map((a) => (
          <tr key={a.id}>
            <td>
              {a.id}
              <p>
                {a.previousAttemptId
                  ? "Retry of " + a.previousAttemptId
                  : "Original attempt"}
              </p>
            </td>
            <td>
              {a.state}
              <p>{a.time}</p>
            </td>
            <td>
              {a.evidence || "No outcome evidence"}
              <p>{a.note}</p>
            </td>
          </tr>
        ))}
      </Table>
      <Field
        label="Notification action reason"
        value={note}
        onChange={setNote}
        multiline
      />
      <Field
        label="Outcome evidence (TEST- transport / TEST-DELIVERY: receipt)"
        value={evidence}
        onChange={setEvidence}
      />
      {a.state === "Failed" && (
        <>
          <Field
            label="Retry attempt reference"
            value={attemptId}
            onChange={setAttemptId}
          />
          <Button
            disabled={!m.actor.permissions.includes("notification-send")}
            onClick={() =>
              review({
                change: {
                  kind: "notification-retry",
                  notificationId: record.id,
                  attemptId,
                  note,
                },
                saved: () => setAttemptId("ATT-" + crypto.randomUUID()),
              })
            }
          >
            Review synthetic retry
          </Button>
        </>
      )}
      <div className="change-actions">
        {actions.map((action) => (
          <Button
            key={action}
            disabled={
              !m.actor.permissions.includes(
                action === "Delivery confirmed"
                  ? "notification-delivery"
                  : "notification-send",
              )
            }
            onClick={() =>
              review({
                change: {
                  kind: "notification-transition",
                  notificationId: record.id,
                  attemptId: a.id,
                  action,
                  evidence,
                  note,
                },
              })
            }
          >
            Review {action}
          </Button>
        ))}
        {["Sent", "Failed", "Delivery confirmed"].includes(a.state) && (
          <Button
            onClick={() =>
              review({
                change: {
                  kind: "notification-transition",
                  notificationId: record.id,
                  attemptId: a.id,
                  action: a.state as "Sent" | "Failed" | "Delivery confirmed",
                  evidence: a.evidence,
                  note:
                    note ||
                    "Recheck already recorded outcome; no second event permitted",
                },
              })
            }
          >
            Recheck recorded outcome
          </Button>
        )}
      </div>
      <History id={record.id} />
    </Dialog>
  );
}
function NotificationComposer({ close }: { close: () => void }) {
  const m = useWorkspace(),
    [revision] = useState(m.business.revision),
    [customer, setCustomer] = useState("CUS-AMA"),
    [source, setSource] = useState<MessageSnapshot["source"]>({
      type: "Booking",
      id: "COL-SUB-AMA03",
    }),
    [version, setVersion] = useState(templateId("Collection reminder") + "-v1"),
    [channel, setChannel] = useState<"Email" | "Push">("Email"),
    [id, setId] = useState(() => "NOT-" + crypto.randomUUID()),
    [note, setNote] = useState(""),
    [review, setReview] = useState<ReviewRequest | null>(null);
  return (
    <Dialog title="Notification draft" onClose={close}>
      <Field label="Notification reference" value={id} onChange={setId} />
      <CustomerSelect
        value={customer}
        onChange={(v) => {
          setCustomer(v);
          setSource({ type: "Customer", id: v });
        }}
      />
      <SourceSelect
        customerId={customer}
        value={source}
        onChange={setSource}
        extra
      />
      <Select
        label="Notification template version"
        value={version}
        onChange={setVersion}
        options={supportTemplates(m.business).map((t) => [
          templateVersionKey(t),
          t.family + " · " + templateVersionKey(t) + " · " + t.status,
        ])}
      />
      <Select
        label="Synthetic notification channel"
        value={channel}
        onChange={(v) => setChannel(v as "Email" | "Push")}
        options={[
          ["Email", "Email (mock)"],
          ["Push", "Push (mock)"],
        ]}
      />
      <Field
        label="Notification draft reason"
        value={note}
        onChange={setNote}
        multiline
      />
      <Button
        variant="primary"
        onClick={() =>
          setReview({
            revision,
            change: {
              kind: "notification-create",
              notificationId: id,
              customerId: customer,
              source,
              templateVersionId: version,
              channel,
              note,
            },
            saved: close,
          })
        }
      >
        Review notification draft
      </Button>
      {review && <Review request={review} close={() => setReview(null)} />}
    </Dialog>
  );
}
function TemplateEditor({
  initial,
  close,
}: {
  initial: MessageTemplate | null;
  close: () => void;
}) {
  const m = useWorkspace(),
    [revision] = useState(m.business.revision),
    [family, setFamily] = useState<TemplateFamily>(
      initial?.family ?? "Collection reminder",
    ),
    [id, setId] = useState(initial?.id ?? templateId("Collection reminder")),
    [subject, setSubject] = useState(
      initial?.subject ?? "Collection reminder · {{service_reference}}",
    ),
    [body, setBody] = useState(
      initial?.body ??
        "Hello {{customer_name}}, your collection reference is {{service_reference}} for {{service_date}}.",
    ),
    [customer, setCustomer] = useState("CUS-AMA"),
    [source, setSource] = useState<MessageSnapshot["source"]>({
      type: "Booking",
      id: "COL-SUB-AMA03",
    }),
    [note, setNote] = useState(""),
    [preview, setPreview] = useState<MessageSnapshot | null>(null),
    [previewError, setPreviewError] = useState(""),
    [review, setReview] = useState<ReviewRequest | null>(null);
  const permitted = supportTemplates(m.business).find(
      (t) => t.family === family && t.version === 1,
    )!.variables,
    version =
      Math.max(
        0,
        ...supportTemplates(m.business)
          .filter((t) => t.id === id)
          .map((t) => t.version),
      ) + 1,
    record: MessageTemplate = {
      id,
      family,
      version,
      subject,
      body,
      variables: permitted,
      status: "Draft",
    };
  return (
    <Dialog title="Template draft editor" onClose={close}>
      <Select
        label="Template family"
        value={family}
        onChange={(v) => {
          setFamily(v as TemplateFamily);
          setId(templateId(v as TemplateFamily));
        }}
        options={templateFamilies.map((v) => [v, v])}
      />
      <Field label="Template identity" value={id} onChange={setId} />
      <p>New draft version: {version}. Earlier versions stay intact.</p>
      <Field label="Template subject" value={subject} onChange={setSubject} />
      <Field label="Template body" value={body} onChange={setBody} multiline />
      <p>
        Permitted variables: {permitted.map((v) => "{{" + v + "}}").join(", ")}
      </p>
      <CustomerSelect
        label="Preview customer"
        value={customer}
        onChange={(v) => {
          setCustomer(v);
          setSource({ type: "Customer", id: v });
        }}
      />
      <SourceSelect
        label="Preview source"
        customerId={customer}
        value={source}
        onChange={setSource}
        extra
      />
      <Field
        label="Template change reason"
        value={note}
        onChange={setNote}
        multiline
      />
      <div className="change-actions">
        <Button
          onClick={() => {
            try {
              setPreview(
                previewSupportTemplate(
                  m.business,
                  record,
                  customer,
                  source,
                  m.actor,
                ),
              );
              setPreviewError("");
            } catch (e) {
              setPreview(null);
              setPreviewError(
                e instanceof Error ? e.message : "Preview unavailable",
              );
            }
          }}
        >
          Preview recipient content
        </Button>
        <Button
          variant="primary"
          onClick={() =>
            setReview({
              revision,
              change: { kind: "template-save", record, note },
              saved: close,
            })
          }
        >
          Review template version
        </Button>
      </div>
      {previewError && <p role="alert">{previewError}</p>}
      {preview && <RecipientPreview snapshot={preview} />}
      {templateProblems(record).length > 0 && (
        <p role="alert">{templateProblems(record).join(" ")}</p>
      )}
      {review && <Review request={review} close={() => setReview(null)} />}
    </Dialog>
  );
}

export function DeletionCoordination() {
  const m = useWorkspace(),
    { q, update } = useQuery(),
    [creating, setCreating] = useState(false),
    all = deletionRequests(m.business),
    selected =
      all.find((d) => d.id === q.get("request")) ??
      (q.get("customer")
        ? all.find((d) => d.customerId === q.get("customer"))
        : all[0]),
    rows = all.filter(
      (d) =>
        (!q.get("customer") || d.customerId === q.get("customer")) &&
        (!q.get("state") || d.state === q.get("state")) &&
        [d.id, m.business.customers.find((c) => c.id === d.customerId)?.name]
          .join(" ")
          .toLowerCase()
          .includes((q.get("q") ?? "").toLowerCase()),
    );
  return (
    <Shell title="Account deletion requests" permission="privacy-read">
      <div className="booking-toolbar">
        <Field
          label="Find deletion request or customer"
          value={q.get("q") ?? ""}
          onChange={(v) => update({ q: v })}
        />
        <Select
          label="Deletion request state filter"
          value={q.get("state") ?? ""}
          onChange={(v) => update({ state: v })}
          options={[
            ["", "All request states"],
            ...deletionStages.map((v) => [v, v] as const),
          ]}
        />
        <Button onClick={() => update({ q: "", state: "", customer: "" })}>
          Clear deletion filters
        </Button>
        <Button
          variant="primary"
          disabled={!m.actor.permissions.includes("privacy-coordinate")}
          onClick={() => setCreating(true)}
        >
          Record deletion request
        </Button>
      </div>
      <Table
        label="Deletion requests table"
        headers={[
          "Request / customer",
          "Identity / scope",
          "Processing state",
          "Action",
        ]}
      >
        {rows.map((r) => (
          <tr key={r.id}>
            <td>
              {r.id}
              <p>
                {m.business.customers.find((c) => c.id === r.customerId)?.name}
              </p>
              <p>{r.requestedAt}</p>
            </td>
            <td>
              {r.identity}
              <p>Customer account coordination</p>
            </td>
            <td>
              {r.state}
              <p>No completed deletion claimed</p>
            </td>
            <td>
              <Button onClick={() => update({ request: r.id })}>
                Open request {r.id}
              </Button>
            </td>
          </tr>
        ))}
      </Table>
      {!rows.length && <p>No matching deletion requests.</p>}
      {selected && <DeletionDetail key={selected.id} id={selected.id} />}
      {creating && (
        <NewDeletion
          close={() => setCreating(false)}
          initialCustomer={q.get("customer") ?? "CUS-B01-3"}
        />
      )}
    </Shell>
  );
}
function DeletionDetail({ id }: { id: string }) {
  const m = useWorkspace(),
    [state, setState] = useState<DeletionStage>("Under review"),
    [evidence, setEvidence] = useState(""),
    [note, setNote] = useState(""),
    [review, setReview] = useState<ReviewRequest | null>(null),
    r = deletionRequests(m.business).find((r) => r.id === id)!;
  return (
    <>
      <Card title={"Request " + r.id}>
        <Data
          rows={[
            [
              "Customer",
              <SupportSourceLink to={"/customers/" + r.customerId}>
                {m.business.customers.find((c) => c.id === r.customerId)?.name}
              </SupportSourceLink>,
            ],
            ["Status", r.state],
            ["Identity", r.identity],
            ["Latest evidence", r.evidence || "Not recorded"],
            ["Coordination", r.note],
            [
              "Legal/retention decision",
              "Unresolved; no deadline or complete-erasure promise configured",
            ],
          ]}
        />
        <p>
          Requests are accepted with outstanding services. Recording
          coordination neither cancels paid services nor erases
          financial/custody history.
        </p>
      </Card>
      <CustomerObligations customerId={r.customerId} />
      <Card title="Deletion coordination step">
        <Select
          label="Coordination state"
          value={state}
          onChange={(v) => setState(v as DeletionStage)}
          options={deletionStages
            .filter((v) => v !== "Request received")
            .map((v) => [v, v])}
        />
        <Field
          label="Coordination evidence"
          value={evidence}
          onChange={setEvidence}
        />
        <Field
          label="Deletion coordination reason"
          value={note}
          onChange={setNote}
          multiline
        />
        <div className="change-actions">
          <Button
            variant="primary"
            disabled={!m.actor.permissions.includes("privacy-coordinate")}
            onClick={() =>
              setReview({
                change: {
                  kind: "deletion-coordinate",
                  requestId: id,
                  state,
                  evidence,
                  note,
                },
              })
            }
          >
            Review coordination step
          </Button>
          <Button
            disabled={!m.actor.permissions.includes("privacy-evidence")}
            onClick={() =>
              setReview({
                change: {
                  kind: "deletion-evidence",
                  requestId: id,
                  evidence,
                  note,
                },
              })
            }
          >
            Record synthetic identity evidence
          </Button>
          <Button disabled>Permanent deletion unavailable</Button>
        </div>
        <p>
          Identity verification, final retention/closure decisions and actual
          processing remain pending. Synthetic evidence is not actual identity
          verification.
        </p>
      </Card>
      <History id={id} />
      {review && <Review request={review} close={() => setReview(null)} />}
    </>
  );
}
function NewDeletion({
  close,
  initialCustomer,
}: {
  close: () => void;
  initialCustomer: string;
}) {
  const m = useWorkspace(),
    { update } = useQuery(),
    [revision] = useState(m.business.revision),
    [customer, setCustomer] = useState(initialCustomer),
    [id, setId] = useState(() => "DEL-" + crypto.randomUUID()),
    [note, setNote] = useState(""),
    [review, setReview] = useState<ReviewRequest | null>(null);
  return (
    <Dialog title="Account deletion request" onClose={close}>
      <Field label="Deletion request reference" value={id} onChange={setId} />
      <CustomerSelect
        label="Deletion request customer"
        value={customer}
        onChange={setCustomer}
      />
      <Field
        label="Deletion request reason"
        value={note}
        onChange={setNote}
        multiline
      />
      <p>
        Outstanding services do not prevent submission. This records a request
        for coordination, not account deletion.
      </p>
      <Button
        variant="primary"
        onClick={() =>
          setReview({
            revision,
            change: {
              kind: "deletion-request",
              record: {
                id,
                customerId: customer,
                requestedAt: supportFixtureClock,
                note,
                state: "Request received",
                identity: "Verification required",
                evidence: "",
              },
              note,
            },
            saved: () => {
              close();
              update({ request: id, customer: "" });
            },
          })
        }
      >
        Review deletion request
      </Button>
      {review && <Review request={review} close={() => setReview(null)} />}
    </Dialog>
  );
}
