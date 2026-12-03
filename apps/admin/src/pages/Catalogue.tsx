import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import type { CatalogueItem } from "@dumpiit/domain";
import { useWorkspace } from "../data/MockWorkspace";
import { PageHeading } from "../components/Layout";
import { Button, Dialog, Icon } from "../components/ui";
import { CommerceNavigation, CommerceReview } from "../components/Commerce";
function ItemEditor({
  initial,
  onClose,
}: {
  initial: CatalogueItem;
  onClose: () => void;
}) {
  const mock = useWorkspace(),
    [record, setRecord] = useState(initial),
    [review, setReview] = useState(false),
    [revision, setRevision] = useState(mock.business.revision);
  const editable = record.status === "Draft";
  const usage = mock.records.filter((b) =>
    b.serviceDefinitionIds?.includes(initial.sourceId ?? initial.id),
  );
  const patch = (values: Partial<CatalogueItem>) =>
    setRecord({ ...record, ...values });
  if (review)
    return (
      <CommerceReview
        change={{ kind: "catalogue", record }}
        revision={revision}
        onClose={() => setReview(false)}
        onSaved={onClose}
      />
    );
  return (
    <Dialog
      title={editable ? "Catalogue draft" : "Service definition"}
      onClose={onClose}
    >
      <p>
        {record.id} · {record.status}
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setRevision(mock.business.revision);
          setReview(true);
        }}
      >
        <fieldset disabled={!editable}>
          <legend>Definition</legend>
          <label className="field">
            Catalogue type
            <select
              value={record.kind}
              onChange={(e) =>
                patch({ kind: e.target.value as CatalogueItem["kind"] })
              }
              disabled={!!record.sourceId}
            >
              {["Service", "Bin", "Waste", "Vehicle"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Code
            <input
              value={record.code}
              required
              onChange={(e) => patch({ code: e.target.value })}
            />
          </label>
          <label className="field">
            Name
            <input
              value={record.name}
              maxLength={120}
              required
              onChange={(e) => patch({ name: e.target.value })}
            />
          </label>
          <label className="field">
            Description
            <textarea
              value={record.description}
              required
              onChange={(e) => patch({ description: e.target.value })}
            />
          </label>
          <label className="field">
            Proposed availability
            <select
              value={record.availability}
              onChange={(e) =>
                patch({
                  availability: e.target.value as CatalogueItem["availability"],
                })
              }
            >
              {["Available", "Unavailable"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Eligibility
            <select
              value={record.eligibility}
              onChange={(e) =>
                patch({
                  eligibility: e.target.value as CatalogueItem["eligibility"],
                })
              }
            >
              {["Sample supported", "Unresolved", "Unsupported"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        </fieldset>
        {record.image && (
          <img
            className="catalogue-image"
            src={`/assets/catalogue/${record.image}`}
            alt={record.name}
          />
        )}
        <p className="small secondary">
          New/draft eligibility is not activated by saving. Supplied bins remain
          company property; washing returns the same originals. Optional
          temporary service includes retrieval and any rubbish inside.
        </p>
        <h3>Existing configuration usage</h3>
        {usage.length ? (
          usage.map((b) => (
            <p key={b.id}>
              <Link to={`/bookings/${b.id}`}>
                {b.id} · {b.customer}
              </Link>
            </p>
          ))
        ) : (
          <p>No accepted service usage recorded for this definition.</p>
        )}
        <div className="dialog-actions">
          <Button type="button" onClick={onClose}>
            Close
          </Button>
          {editable ? (
            <Button type="submit" variant="primary">
              Review service draft
            </Button>
          ) : (
            <Button
              type="button"
              variant="primary"
              onClick={(event) => {
                event.preventDefault();
                setRecord({
                  ...record,
                  id: `CAT-DRAFT-${crypto.randomUUID()}`,
                  sourceId: record.id,
                  status: "Draft",
                });
              }}
            >
              Create draft revision
            </Button>
          )}
        </div>
      </form>
    </Dialog>
  );
}
export default function Catalogue() {
  const mock = useWorkspace(),
    [params, setParams] = useSearchParams(),
    [editor, setEditor] = useState<CatalogueItem | null>(null),
    [previewId, setPreviewId] = useState<string | null>(null),
    [view, setView] = useState<"grid" | "list">("grid"),
    [compactPreview, setCompactPreview] = useState(false);
  const q = (params.get("q") ?? "").toLowerCase(),
    kind = params.get("kind") ?? "",
    status = params.get("status") ?? "";
  const list = mock.business.catalogue.filter(
    (c) =>
      (!kind || c.kind === kind) &&
      (!status || c.status === status) &&
      `${c.name} ${c.code} ${c.description}`.toLowerCase().includes(q),
  );
  const filter = (key: string, value: string) => {
    const p = new URLSearchParams(params);
    if (value) p.set(key, value);
    else p.delete(key);
    setParams(p, { replace: true });
  };
  const preview = list.find((c) => c.id === previewId) ?? list[0];
  const imagery = (c: CatalogueItem) =>
    c.image ??
    (
      {
        "SVC-COLLECTION": "medium.png",
        "SVC-WASH": "small.png",
        "SVC-TEMP": "medium.png",
        "SVC-LOOSE": "open-bed-truck.png",
        "SVC-VEHICLE": "box-truck.png",
      } as Record<string, string>
    )[c.id];
  const artwork = (c: CatalogueItem) =>
    imagery(c) ? (
      <img src={`/assets/catalogue/${imagery(c)}`} alt="" />
    ) : (
      <Icon
        name={
          c.kind === "Waste"
            ? "bin"
            : c.kind === "Vehicle"
              ? "truck"
              : "calendar"
        }
      />
    );
  const previewContent = preview && (
    <>
      <div className="catalogue-preview-artwork">{artwork(preview)}</div>
      <h3>{preview.name}</h3>
      <p className="small secondary">{preview.code}</p>
      <dl className="definition-details">
        <div>
          <dt>Type</dt>
          <dd>{preview.kind}</dd>
        </div>
        <div>
          <dt>State</dt>
          <dd>{preview.status}</dd>
        </div>
        <div>
          <dt>Availability</dt>
          <dd>{preview.availability}</dd>
        </div>
        <div>
          <dt>Eligibility</dt>
          <dd>{preview.eligibility}</dd>
        </div>
      </dl>
      <p>{preview.description}</p>
      {preview.sourceId && (
        <p className="small secondary">Revision of {preview.sourceId}</p>
      )}
      <Button
        variant="primary"
        onClick={() => {
          setCompactPreview(false);
          setEditor(preview);
        }}
      >
        Inspect definition
      </Button>
      <Link className="button secondary" to="/price-preview">
        Automatic price preview
      </Link>
    </>
  );
  return (
    <div className="pilot-catalogue">
      <PageHeading title="Service catalogue">
        <Button
          variant="primary"
          onClick={() =>
            setEditor({
              id: `CAT-DRAFT-${crypto.randomUUID()}`,
              code: "",
              name: "",
              kind: "Service",
              description: "",
              status: "Draft",
              availability: "Available",
              eligibility: "Unresolved",
              sourceId: null,
              image: null,
            })
          }
        >
          Create service draft
        </Button>
      </PageHeading>
      <CommerceNavigation />
      <div className="booking-toolbar catalogue-toolbar">
        <label className="search-field search-with-icon">
          <Icon name="search" />
          Search catalogue
          <input
            value={params.get("q") ?? ""}
            onChange={(e) => filter("q", e.target.value)}
          />
        </label>
        <label>
          Catalogue type
          <select
            aria-label="Filter catalogue type"
            value={kind}
            onChange={(e) => filter("kind", e.target.value)}
          >
            <option value="">All types</option>
            {["Service", "Bin", "Waste", "Vehicle"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select
            aria-label="Filter catalogue status"
            value={status}
            onChange={(e) => filter("status", e.target.value)}
          >
            <option value="">All statuses</option>
            {["Configured sample", "Draft"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <Button onClick={() => setParams({})}>Clear</Button>
        <div className="view-switch" role="group" aria-label="Catalogue view">
          <Button
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
            className="icon-button"
          >
            <Icon name="grid" />
          </Button>
          <Button
            aria-label="List view"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
            className="icon-button"
          >
            <Icon name="list" />
          </Button>
        </div>
      </div>
      <p className="table-context" role="status">
        {list.length} catalogue definitions
      </p>
      {list.length ? (
        <div className="catalogue-workspace">
          <div>
            {view === "grid" ? (
              <div className="catalogue-grid">
                {list.map((c) => (
                  <article
                    key={c.id}
                    className={`catalogue-card ${preview.id === c.id ? "is-selected" : ""}`}
                    aria-label={c.name}
                  >
                    <button
                      className="catalogue-artwork"
                      aria-label={`Preview ${c.name}`}
                      aria-pressed={preview.id === c.id}
                      onClick={() => {
                        setPreviewId(c.id);
                        if (window.matchMedia("(max-width: 999px)").matches)
                          setCompactPreview(true);
                      }}
                    >
                      {artwork(c)}
                    </button>
                    <div className="catalogue-card-body">
                      <div className="catalogue-card-meta">
                        <span>{c.kind}</span>
                        <span
                          className={`status-pill ${c.status === "Draft" ? "status-lavender" : "status-neutral"}`}
                        >
                          {c.status}
                        </span>
                      </div>
                      <h2>{c.name}</h2>
                      <p className="small secondary">{c.code}</p>
                      <p className="catalogue-description">{c.description}</p>
                      <p
                        className={`small ${c.eligibility !== "Sample supported" ? "eligibility-warning" : "secondary"}`}
                      >
                        {c.availability} · {c.eligibility}
                      </p>
                      {c.sourceId && (
                        <p className="small secondary">
                          Revision of {c.sourceId}
                        </p>
                      )}
                      <Button onClick={() => setEditor(c)}>
                        Open {c.name}
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div
                className="table-scroll"
                role="region"
                tabIndex={0}
                aria-label="Catalogue definitions table"
              >
                <table className="operations-table">
                  <thead>
                    <tr>
                      {[
                        "Definition / code",
                        "Type / state",
                        "Availability / eligibility",
                        "Details",
                        "Action",
                      ].map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((c) => (
                      <tr key={c.id}>
                        <td>
                          {c.image && (
                            <img
                              className="catalogue-image"
                              src={`/assets/catalogue/${c.image}`}
                              alt={c.name}
                            />
                          )}
                          <strong>{c.name}</strong>
                          <small>{c.code}</small>
                        </td>
                        <td>
                          {c.kind}
                          <small>{c.status}</small>
                        </td>
                        <td>
                          {c.availability}
                          <small>{c.eligibility}</small>
                        </td>
                        <td>
                          {c.description}
                          {c.sourceId && (
                            <small>Revision of {c.sourceId}</small>
                          )}
                        </td>
                        <td>
                          <Button onClick={() => setEditor(c)}>
                            Open {c.name}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <aside className="catalogue-preview" aria-label="Definition preview">
            <h2>Definition preview</h2>
            {previewContent}
          </aside>
        </div>
      ) : (
        <section className="state-panel">
          <h2>No catalogue definitions match.</h2>
          <Button onClick={() => setParams({})}>Clear catalogue filters</Button>
        </section>
      )}
      {compactPreview && preview && (
        <Dialog
          title="Definition preview"
          className="catalogue-preview-dialog"
          onClose={() => setCompactPreview(false)}
        >
          {previewContent}
        </Dialog>
      )}
      {editor && (
        <ItemEditor
          key={editor.id}
          initial={editor}
          onClose={() => setEditor(null)}
        />
      )}
    </div>
  );
}
