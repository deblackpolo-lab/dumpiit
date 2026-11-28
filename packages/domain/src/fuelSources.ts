import type {
  PurchasingState,
  GoodsReceipt,
  PurchaseOrder,
  SupplierInvoice,
  SupplierPayment,
} from "./purchasing";
import type { FuelState } from "./fuel";

// One opt-in B11 source set. Projections expose these same identities in A43/A45/A49.
// Loading schema10 does not start this study or add any financial/physical event.
export const FUEL_STUDY_ORDER = "PO-FUEL-B11-DEMO-01";
export const FUEL_STUDY_INVOICE = "INV-FUEL-B11-DEMO-01";
export const FUEL_STUDY_PAYMENT = "PAY-FUEL-B11-DEMO-01";
export function fuelStudyActive(s: Partial<FuelState>) {
  return s.fuelEvents?.some((e) => e.change.kind === "study-start") ?? false;
}
export function fuelPurchaseSources(s: PurchasingState & Partial<FuelState>) {
  const orders: PurchaseOrder[] = [],
    invoices: SupplierInvoice[] = [],
    payments: SupplierPayment[] = [],
    receipts: GoodsReceipt[] = [];
  if (fuelStudyActive(s)) {
    orders.push({
      id: FUEL_STUDY_ORDER,
      reference: FUEL_STUDY_ORDER,
      supplierId: "SUP-DEMO-04",
      date: "2027-02-19",
      lines: [
        {
          id: "FUEL-B11-60",
          description: "Diesel · isolated B11 measured-litre study",
          classification: "Fuel",
          unit: "litres",
          quantity: 60,
          unitPesewas: 1500,
        },
      ],
      note: "B11 test-only case approved for this isolated study; no real purchase or rate approval.",
    });
    invoices.push({
      id: FUEL_STUDY_INVOICE,
      supplierId: "SUP-DEMO-04",
      orderId: FUEL_STUDY_ORDER,
      reference: "FUEL-B11-900",
      amountPesewas: 90000,
      date: "2027-02-19",
      evidenceRef: "B11-INVOICE-900",
      verified: true,
      disputed: false,
    });
    payments.push({
      id: FUEL_STUDY_PAYMENT,
      supplierId: "SUP-DEMO-04",
      invoiceId: FUEL_STUDY_INVOICE,
      reference: FUEL_STUDY_PAYMENT,
      amountPesewas: 30000,
      initial: "Confirmed",
      evidenceRef: "B11-CONFIRMED-300",
    });
  }
  const events = s.fuelEvents ?? [];
  for (const e of events)
    if (e.change.kind === "request-confirm") {
      const id = e.change.requestId;
      const request = events.find(
        (x) => x.change.kind === "request-propose" && x.change.record.id === id,
      )?.change;
      if (
        request?.kind === "request-propose" &&
        request.record.kind === "Receipt" &&
        !request.record.goodsReceiptId
      ) {
        const r = request.record;
        receipts.push({
          id: r.id,
          orderId: r.orderId!,
          supplierId:
            (
              orders.find((o) => o.id === r.orderId) ??
              s.purchasingBase.orders.find((o) => o.id === r.orderId) ??
              s.purchasingEvents
                .flatMap((x) =>
                  x.change.kind === "order-save" ? [x.change.record] : [],
                )
                .find((o) => o.id === r.orderId)
            )?.supplierId ?? "",
          evidenceRef: r.evidence,
          inspection:
            "Measured fuel accepted in litres; " + r.productId + " / " + r.to,
          lines: [
            {
              lineId: r.lineId!,
              unit: "litres",
              delivered: r.millilitres / 1000,
              rejected: r.rejectedML / 1000,
            },
          ],
        });
      }
    }
  return { orders, invoices, payments, receipts };
}
