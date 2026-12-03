import {
  Component,
  useEffect,
  useId,
  useRef,
  type ButtonHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
export function Button({
  variant = "secondary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  ref?: Ref<HTMLButtonElement>;
  variant?: "primary" | "secondary" | "quiet";
}) {
  return <button className={`button ${variant} ${className}`} {...props} />;
}
export function Card({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`card ${className}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export function Status({ children }: { children: ReactNode }) {
  return <span className="status">{children}</span>;
}
export function Icon({
  name,
}: {
  name:
    | "home"
    | "calendar"
    | "layers"
    | "pin"
    | "bell"
    | "search"
    | "back"
    | "menu"
    | "close"
    | "info"
    | "tag"
    | "repeat"
    | "users"
    | "truck"
    | "bin"
    | "wallet"
    | "box"
    | "fuel"
    | "help"
    | "arrow"
    | "check"
    | "grid"
    | "list";
}) {
  const paths = {
    home: "M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9",
    calendar: "M4 5h16v16H4zM7 3v5M17 3v5M4 10h16",
    layers: "m3 7 9-4 9 4-9 4-9-4Zm0 5 9 4 9-4M3 17l9 4 9-4",
    pin: "M19 10c0 6-7 12-7 12S5 16 5 10a7 7 0 1 1 14 0ZM9 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0",
    bell: "M5 16V9a7 7 0 0 1 14 0v7l2 3H3l2-3ZM10 22h4",
    search: "M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
    back: "m14 5-7 7 7 7M7 12h14",
    menu: "M3 6h18M3 12h18M3 18h18",
    close: "m5 5 14 14M19 5 5 19",
    info: "M12 11v6M12 7v.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
    tag: "m3 3 9 0 9 9-9 9-9-9V3ZM7 7h.01",
    repeat: "m17 2 4 4-4 4M3 10V6h18M7 22l-4-4 4-4M21 14v4H3",
    users:
      "M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-3a6 6 0 0 1 12 0v3M16 4a4 4 0 0 1 0 8M17 15a5 5 0 0 1 5 5v1",
    truck:
      "M2 5h13v12H2zM15 9h4l3 4v4h-7M5 17a2 2 0 1 0 4 0M16 17a2 2 0 1 0 4 0",
    bin: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7",
    wallet: "M3 5h17v15H3V5ZM3 5V3h14v2M15 11h6v5h-6v-5ZM17 13h.01",
    box: "m3 7 9-4 9 4v11l-9 4-9-4V7Zm0 0 9 4 9-4M12 11v11M7 5l9 4",
    fuel: "M3 21V4h10v17M1 21h14M5 7h6v5H5V7ZM13 13h3v5a2 2 0 0 0 4 0V8l-3-3M18 6v4h2",
    help: "M9 8a3 3 0 0 1 6 0c0 3-3 2-3 5M12 17v.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
    arrow: "M5 12h14m-6-6 6 6-6 6",
    check: "m5 12 4 4L19 6",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    list: "M8 5h13M8 12h13M8 19h13M3 5h.01M3 12h.01M3 19h.01",
  };
  return (
    <svg
      className="icon"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Dialog({
  title,
  children,
  onClose,
  className = "",
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const previousTitle = useRef(title);
  const id = useId();
  useEffect(() => {
    const element = ref.current;
    const trigger = document.activeElement as HTMLElement | null;
    element?.showModal();
    return () => {
      element?.close();
      trigger?.focus();
    };
  }, []);
  useEffect(() => {
    if (previousTitle.current !== title) {
      previousTitle.current = title;
      if (ref.current) ref.current.scrollTop = 0;
      heading.current?.setAttribute("tabindex", "-1");
      heading.current?.focus();
    }
  }, [title]);
  return createPortal(
    <dialog
      ref={ref}
      className={className}
      aria-labelledby={id}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const focusable = [
          ...event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]',
          ),
        ].filter((element) => element.getClientRects().length > 0);
        const first = focusable[0],
          last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-heading">
        <h2 ref={heading} id={id}>
          {title}
        </h2>
        <Button
          aria-label="Close dialog"
          className="icon-button"
          variant="quiet"
          onClick={onClose}
        >
          <Icon name="close" />
        </Button>
      </div>
      {children}
    </dialog>,
    document.body,
  );
}
export function Loading() {
  return (
    <div
      className="loading-state"
      role="status"
      aria-label="Loading sample records"
    >
      <div className="skeleton skeleton-title" />
      <div className="skeleton" />
      <div className="skeleton" />
      <div className="skeleton" />
      <span>Loading sample records…</span>
    </div>
  );
}
export class ErrorBoundary extends Component<
  { children: ReactNode; onRetry: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <section className="state-panel" role="alert">
        <h2>This view could not be displayed</h2>
        <p>The sample records are retained. Try loading the view again.</p>
        <Button
          variant="primary"
          onClick={() => {
            this.props.onRetry();
            this.setState({ failed: false });
          }}
        >
          Reload view
        </Button>
      </section>
    ) : (
      this.props.children
    );
  }
}
