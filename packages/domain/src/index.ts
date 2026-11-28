/** Frontend fixture contracts. No provider or business-policy implementation. */
export type CollectionState =
  | "Completed"
  | "In progress"
  | "Not started"
  | "Not confirmed"
  | "Needs attention";
export type PaymentState =
  "Verified" | "Paid" | "Covered" | "Unverified" | "Unpaid";
export interface Location {
  address: string;
  community: string;
  subarea: string;
  instructions?: string;
}
export interface Charge {
  label: string;
  pesewas: number;
}
export interface Booking {
  id: string;
  areaId?: string;
  acceptedLocation?: Location;
  pricingReference?: string;
  planDefinitionId?: string;
  serviceDefinitionIds?: readonly string[];
  addressId?: string;
  subscriptionId?: string;
  entitlementId?: string;
  customer: string;
  location: Location;
  date: string;
  window: string;
  configuration: string;
  listSummary?: string;
  arrangement: "Pay as you go" | "Monthly included";
  booking: "Confirmed" | "Needs resolution";
  collection: CollectionState;
  payment: PaymentState;
  receiptId?: string;
  charges: readonly Charge[];
  paidPesewas: number | null;
  eligibility?: {
    paymentVerified: boolean;
    capacityValid: boolean;
    scheduleValid: boolean;
  };
  assignment: { driver: string; vehicle: string } | null;
  washing: {
    binId: string;
    state: string;
    originalReturn: string;
    temporary: string;
  } | null;
  media: string;
  history: readonly { time: string; event: string }[];
}
export const money = (pesewas: number | null) =>
  pesewas === null
    ? "Amount not recorded"
    : `GH₵${pesewas < 0 ? "-" : ""}${Math.floor(Math.abs(pesewas) / 100).toLocaleString("en-GH")}.${String(Math.abs(pesewas) % 100).padStart(2, "0")}`;
export const decimalAmount = (pesewas: number) =>
  `${pesewas < 0 ? "-" : ""}${Math.floor(Math.abs(pesewas) / 100)}.${String(Math.abs(pesewas) % 100).padStart(2, "0")}`;
export const area = (location: Location) =>
  `${location.community} / ${location.subarea}`;
export const serviceDate = (date: string, includeYear = true) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    ...(includeYear ? ({ year: "numeric" } as const) : {}),
    timeZone: "Africa/Accra",
  }).format(new Date(`${date}T12:00:00Z`));
export const paidTotal = (booking: Booking) =>
  booking.charges.reduce((sum, item) => sum + item.pesewas, 0);
export const eligibleForAssignment = (booking: Booking) =>
  booking.booking === "Confirmed" &&
  booking.collection === "Not started" &&
  (!booking.eligibility ||
    (booking.eligibility.paymentVerified &&
      booking.eligibility.capacityValid &&
      booking.eligibility.scheduleValid)) &&
  !booking.assignment;
export * from "./business";
export * from "./areas";
export * from "./pricing";
export * from "./people";
export * from "./workforce";
export * from "./bins";
export * from "./finance";

export * from "./purchasing";

export * from "./treasury";

export * from "./inventory";
export * from "./fuel";
export * from "./fuelSources";
export * from "./reporting";
export * from "./support";
export * from './access';
export * from './administration';
export * from './adminImports';
export * from './routing';
