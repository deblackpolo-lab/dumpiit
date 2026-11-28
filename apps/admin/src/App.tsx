import {
  ConsumableStock,
  StockItemDetails,
  StockMovements,
  PhysicalStockCount,
  CompanyAssets,
  LossesDamage,
} from "./pages/Inventory";
import {
  FuelBalances,
  FuelPurchases,
  FuelIssues,
  FuelCounts,
} from "./pages/Fuel";
import {
  FinancialOverview,
  IncomeLedger,
  FinancialAdjustments,
  ProvisionalProfitLoss,
  ReportsAnalytics,
} from "./pages/Reporting";
import { SupportCases, SupportCaseDetails, ServiceRecovery, NotificationsTemplates, DeletionCoordination } from "./pages/Support";
import {
  SalaryPeriods,
  SalaryPeriodReview,
  AdvancesFloats,
  MoneyAccounts,
} from "./pages/Treasury";
import {
  Expenses,
  ExpenseDetails,
  Suppliers,
  SupplierDetails,
  Purchases,
  PurchaseDetails,
} from "./pages/Purchasing";
import { Routes, Route, Link, useLocation } from "react-router";
import { Layout, SessionBoundary } from "./components/Layout";
import { Button, ErrorBoundary, Loading } from "./components/ui";
import { MockWorkspace, useWorkspace } from "./data/MockWorkspace";
import Dashboard from "./pages/Dashboard";
import Bookings from "./pages/Bookings";
import BookingDetails from "./pages/BookingDetails";
import Dispatch from "./pages/Dispatch";
import Monitoring from "./pages/Routes";
import Access from "./pages/Access";
import { Attention, DailyHandover } from "./pages/Operations";
import { Areas, AreaDetails, Calendar } from "./pages/Areas";
import Catalogue from "./pages/Catalogue";
import { Plans, PlanEditor } from "./pages/Plans";
import { PricingVersions, PricingEditor } from "./pages/Pricing";
import PricePreview from "./pages/PricePreview";
import { Subscriptions, SubscriptionDetails } from "./pages/Subscriptions";
import { Customers, CustomerDetails } from "./pages/Customers";
import { Drivers, DriverDetails } from "./pages/Drivers";
import { Employees, EmployeeDetails } from "./pages/Employees";
import { Vehicles, VehicleDetails } from "./pages/Vehicles";
import {
  Payments,
  PaymentDetails,
  Refunds,
  RefundDetails,
  Reconciliation,
  SettlementDetails,
} from "./pages/Finance";
import {
  CompanyBins,
  BinDetails,
  WashingQueue,
  WashDetails,
  ReturnPlanner,
  ReturnTaskDetails,
} from "./pages/Bins";
import {RolesPermissions,AuditHistory,SettingsPolicy,ImportsOpenings,SystemRecovery,MediaDeletionMonitor} from './pages/Administration';
import {routeRequirement} from '@dumpiit/domain';
function Content() {
  const mock = useWorkspace();
  const location=useLocation(),required=routeRequirement(location.pathname);
  if (mock.scenario === "crash")
    throw new Error("Requested sample render failure");
  if (mock.loading) return <Loading />;
  if(required&&(!mock.actor.active||!mock.actor.permissions.includes(required)))return <section className="state-panel"><h1>Restricted access</h1><p role="alert">This mock session cannot access this protected source. Required capability: {required}. No accepted record changed.</p><Link to="/">Dashboard</Link>{mock.actor.permissions.includes('support-read')&&<Link to="/support">Open permitted Support</Link>}</section>;
  return (
    <>
      {mock.scenario === "error" && (
        <div className="error-banner" role="alert">
          <div>
            <strong>Sample records could not be refreshed.</strong>
            <p>Showing the last loaded sample records.</p>
          </div>
          <Button onClick={mock.refresh}>Retry</Button>
        </div>
      )}
      <Routes>
        <Route path="/roles" element={<RolesPermissions/>}/><Route path="/audit" element={<AuditHistory/>}/><Route path="/settings" element={<SettingsPolicy/>}/><Route path="/imports" element={<ImportsOpenings/>}/><Route path="/system-recovery" element={<SystemRecovery/>}/><Route path="/media-cleanup" element={<MediaDeletionMonitor/>}/>
        <Route path="/support" element={<SupportCases />} />
        <Route path="/support/:id" element={<SupportCaseDetails />} />
        <Route path="/service-recovery" element={<ServiceRecovery />} />
        <Route path="/notifications" element={<NotificationsTemplates />} />
        <Route path="/deletion-requests" element={<DeletionCoordination />} />
        <Route path="/financial-overview" element={<FinancialOverview />} />
        <Route path="/income-ledger" element={<IncomeLedger />} />
        <Route
          path="/financial-adjustments"
          element={<FinancialAdjustments />}
        />
        <Route path="/profit-loss" element={<ProvisionalProfitLoss />} />
        <Route path="/reports" element={<ReportsAnalytics />} />
        <Route path="/fuel" element={<FuelBalances />} />
        <Route path="/fuel-purchases" element={<FuelPurchases />} />
        <Route path="/fuel-issues" element={<FuelIssues />} />
        <Route path="/fuel-counts" element={<FuelCounts />} />
        <Route path="/stock" element={<ConsumableStock />} />
        <Route path="/stock/:id" element={<StockItemDetails />} />
        <Route path="/stock-movements" element={<StockMovements />} />
        <Route path="/stock-counts" element={<PhysicalStockCount />} />
        <Route path="/assets" element={<CompanyAssets />} />
        <Route path="/incidents" element={<LossesDamage />} />
        <Route path="/salary-periods" element={<SalaryPeriods />} />
        <Route path="/salary-periods/:id" element={<SalaryPeriodReview />} />
        <Route path="/staff-funds" element={<AdvancesFloats />} />
        <Route path="/money-accounts" element={<MoneyAccounts />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/expenses/:id" element={<ExpenseDetails />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/suppliers/:id" element={<SupplierDetails />} />
        <Route path="/purchases" element={<Purchases />} />
        <Route path="/purchases/:id" element={<PurchaseDetails />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/payments/:id" element={<PaymentDetails />} />
        <Route path="/refunds" element={<Refunds />} />
        <Route path="/refunds/:id" element={<RefundDetails />} />
        <Route path="/reconciliation" element={<Reconciliation />} />
        <Route path="/settlements/:id" element={<SettlementDetails />} />
        <Route path="/bins" element={<CompanyBins />} />
        <Route path="/bins/:id" element={<BinDetails />} />
        <Route path="/washing" element={<WashingQueue />} />
        <Route path="/washing/:id" element={<WashDetails />} />
        <Route path="/returns" element={<ReturnPlanner />} />
        <Route path="/returns/:id" element={<ReturnTaskDetails />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/employees/:id" element={<EmployeeDetails />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/vehicles/:id" element={<VehicleDetails />} />
        <Route path="/subscriptions" element={<Subscriptions />} />
        <Route path="/subscriptions/:id" element={<SubscriptionDetails />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/customers/:id" element={<CustomerDetails />} />
        <Route path="/drivers" element={<Drivers />} />
        <Route path="/drivers/:id" element={<DriverDetails />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/plans/:id" element={<PlanEditor />} />
        <Route path="/pricing" element={<PricingVersions />} />
        <Route path="/pricing/:id" element={<PricingEditor />} />
        <Route path="/price-preview" element={<PricePreview />} />
        <Route path="/areas" element={<Areas />} />
        <Route path="/areas/:id" element={<AreaDetails />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/bookings/:id" element={<BookingDetails />} />
        <Route path="/dispatch" element={<Dispatch />} />
        <Route path="/routes" element={<Monitoring />} />
        <Route path="/attention" element={<Attention />} />
        <Route path="/handover" element={<DailyHandover />} />
        <Route
          path="*"
          element={
            <section className="state-panel">
              <h1>Page unavailable</h1>
              <p>This page is outside the implemented milestone.</p>
              <Link className="button primary" to="/">
                Dashboard
              </Link>
            </section>
          }
        />
      </Routes>
    </>
  );
}
function WorkspaceApp() {
  const mock = useWorkspace();
  const location = useLocation();
  if (location.pathname === "/access") return <Access />;
  return (
    <Layout>
      {mock.storageIssue && (
        <div className="error-banner" role="alert">
          <div>
            <strong>Demo storage needs recovery</strong>
            <p>{mock.storageIssue}</p>
            <p>
              Showing a read-only snapshot. No stored record has been replaced.
              Use Super Admin → Reset Demo Data only if you want to discard the
              saved demo.
            </p>
          </div>
          <Button onClick={() => window.location.reload()}>
            Reload stored demo
          </Button>
        </div>
      )}
      <SessionBoundary>
        <ErrorBoundary
          key={`${location.pathname}-${mock.scenario === "crash" ? "crash" : "view"}`}
          onRetry={mock.refresh}
        >
          <Content />
        </ErrorBoundary>
      </SessionBoundary>
    </Layout>
  );
}
export default function App() {
  return (
    <MockWorkspace>
      <WorkspaceApp />
    </MockWorkspace>
  );
}
