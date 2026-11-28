import "./a01-dashboard-1440-main.css";

export function A01Dashboard1440Main() {
  return (
    <div className="a01-dashboard-1440-main">
      <div className="shared-sidebar">
        <B01Sidebar />
      </div>
      <div className="shared-top-navigation">
        <B01TopNavigation />
      </div>
      <div className="main-content-scroll-region">
        <div className="page-content">
          <div className="page-heading-and-date">
            <p className="page-heading">Dashboard</p>
            <p className="date-and-area">Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40</p>
            <div className="layer-15-feb-spintex-baatsona">
              <B01ButtonSecondary label="15 Feb · Spintex / Baatsona" />
            </div>
          </div>
          <div className="operational-counts">
            <B01KPI label="Scheduled collections" />
            <B01KPI label="Completed" value="2" />
            <B01KPI label="Unassigned" value="2" />
            <B01KPI label="In progress" value="1" />
            <B01KPI label="Original returns" value="2" />
            <B01KPI label="Exceptions" value="1" />
          </div>
          <div className="activity-and-custody">
            <div className="collection-progress">
              <p className="section-heading">Collection progress</p>
              <p className="layer-5-confirmed-collections-selected-day">5 confirmed collections · Selected day</p>
              <div className="completed-2">
                <p className="label">Completed</p>
                <div className="count-track">
                  <div className="count-2"></div>
                </div>
                <p className="value">2</p>
              </div>
              <div className="in-progress-2">
                <p className="label-2">In progress</p>
                <div className="count-track-2">
                  <div className="count-1"></div>
                </div>
                <p className="value-2">1</p>
              </div>
              <div className="not-started">
                <p className="label-3">Not started</p>
                <div className="count-track-3">
                  <div className="count-2-2"></div>
                </div>
                <p className="value-3">2</p>
              </div>
              <B01ButtonQuiet label="View source bookings" />
            </div>
            <div className="bin-obligations">
              <p className="section-heading-2">Bin obligations</p>
              <div className="originals-ready-for-return">
                <p className="obligation">Originals ready for return</p>
                <p className="count">1</p>
              </div>
              <div className="divider"></div>
              <div className="originals-being-washed">
                <p className="obligation-2">Originals being washed</p>
                <p className="count-3">1</p>
              </div>
              <div className="divider-2"></div>
              <div className="temporary-bins-to-retrieve">
                <p className="obligation-3">Temporary bins to retrieve</p>
                <p className="count-4">1</p>
              </div>
              <div className="divider-3"></div>
              <B01ButtonSecondary label="View bin work" />
            </div>
          </div>
          <div className="work-and-resources">
            <div className="ready-to-assign">
              <p className="section-heading-3">Ready to assign</p>
              <div className="col-b01-03">
                <div className="adjoa-asare">
                  <p className="customer">Adjoa Asare</p>
                  <p className="col-b01-03-paid-ghc42-00">COL-B01-03 · Paid GH₵42.00</p>
                </div>
                <B01ButtonQuiet label="Open" />
              </div>
              <div className="col-b01-05">
                <div className="abena-addo">
                  <p className="customer-2">Abena Addo</p>
                  <p className="col-b01-05-monthly-collection-covered">COL-B01-05 · Monthly collection covered</p>
                </div>
                <B01ButtonQuiet label="Open" />
              </div>
              <p className="layer-1-company-driver-available">1 company driver available · Yaw Owusu</p>
              <B01ButtonPrimary label="Open dispatch" />
            </div>
            <div className="resources-exceptions">
              <p className="section-heading-4">Financial snapshot</p>
              <div className="payments-received">
                <p className="financial-label">Payments received</p>
                <p className="financial-amount">GH₵82.00</p>
              </div>
              <p className="layer-3-matched-sample-receipts">3 matched sample receipts</p>
              <div className="recorded-expenses">
                <p className="financial-label-2">Recorded expenses</p>
                <p className="financial-amount-2">GH₵12.00</p>
              </div>
              <p className="layer-1-sample-office-expense">1 sample office expense</p>
              <div className="divider-4"></div>
              <div className="payment-exception">
                <B01IconAlert />
                <div className="payment-state">
                  <p className="issue">1 payment needs service review</p>
                  <p className="pay-b01-06-ghc20-00">PAY-B01-06 · GH₵20.00</p>
                </div>
              </div>
              <p className="earned-revenue-basis-not-configured">Accounting basis not configured</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* a01-dashboard-1440-main.css */
.a01-dashboard-1440-main {
  position: relative;
  width: 1440px;
  height: 900px;
  background: #080808;
}
.shared-sidebar {
  position: absolute;
  left: 0px;
  top: 0px;
}
.shared-top-navigation {
  position: absolute;
  left: 240px;
  top: 0px;
}
.main-content-scroll-region {
  position: absolute;
  left: 272px;
  top: 96px;
  width: 1136px;
  height: 780px;
}
.page-content {
  position: absolute;
  left: 0px;
  top: 0px;
  width: 1136px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0px 0px 48px 0px;
  justify-content: flex-start;
  align-items: flex-start;
}
.page-heading-and-date {
  width: 1136px;
  height: 72px;
  position: relative;
}
.page-heading {
  position: absolute;
  left: 0px;
  top: 0px;
  width: 896px;
  height: 40px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 32px;
  font-weight: 700;
  line-height: 40px;
}
.date-and-area {
  position: absolute;
  left: 0px;
  top: 48px;
  width: 896px;
  color: #B8B8B8;
  font-family: "Segoe UI";
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}
.layer-15-feb-spintex-baatsona {
  position: absolute;
  left: 920px;
  top: 8px;
}
.operational-counts {
  width: 1136px;
  display: flex;
  flex-direction: row;
  gap: 16px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.activity-and-custody {
  width: 1136px;
  display: flex;
  flex-direction: row;
  gap: 24px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: flex-start;
}
.collection-progress {
  width: 689px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px 20px 20px 20px;
  justify-content: flex-start;
  align-items: flex-start;
  border-radius: 12px;
  background: #121212;
  border: 1px solid #414141;
}
.section-heading {
  width: 649px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}
.layer-5-confirmed-collections-selected-day {
  width: 649px;
  color: #B8B8B8;
  font-family: "Segoe UI";
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}
.completed-2 {
  width: 649px;
  height: 24px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.label {
  width: 104px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}
.count-track {
  width: 497px;
  height: 16px;
  border-radius: 3px;
  background: #1C1C1C;
  position: relative;
}
.count-2 {
  position: absolute;
  left: 0px;
  top: 0px;
  width: 198.8px;
  height: 16px;
  border-radius: 3px;
  background: #F5F5F5;
}
.value {
  width: 24px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  text-align: right;
}
.in-progress-2 {
  width: 649px;
  height: 24px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.label-2 {
  width: 104px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}
.count-track-2 {
  width: 497px;
  height: 16px;
  border-radius: 3px;
  background: #1C1C1C;
  position: relative;
}
.count-1 {
  position: absolute;
  left: 0px;
  top: 0px;
  width: 99.4px;
  height: 16px;
  border-radius: 3px;
  background: #B8B8B8;
}
.value-2 {
  width: 24px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  text-align: right;
}
.not-started {
  width: 649px;
  height: 24px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.label-3 {
  width: 104px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}
.count-track-3 {
  width: 497px;
  height: 16px;
  border-radius: 3px;
  background: #1C1C1C;
  position: relative;
}
.count-2-2 {
  position: absolute;
  left: 0px;
  top: 0px;
  width: 198.8px;
  height: 16px;
  border-radius: 3px;
  background: #8F8F8F;
}
.value-3 {
  width: 24px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  text-align: right;
}
.bin-obligations {
  width: 423px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px 20px 20px 20px;
  justify-content: flex-start;
  align-items: flex-start;
  border-radius: 12px;
  background: #121212;
  border: 1px solid #414141;
}
.section-heading-2 {
  width: 383px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}
.originals-ready-for-return {
  width: 383px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.obligation {
  width: 343px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}
.count {
  width: 28px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  text-align: right;
}
.divider {
  width: 383px;
  height: 1px;
  background: #303030;
}
.originals-being-washed {
  width: 383px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.obligation-2 {
  width: 343px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}
.count-3 {
  width: 28px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  text-align: right;
}
.divider-2 {
  width: 383px;
  height: 1px;
  background: #303030;
}
.temporary-bins-to-retrieve {
  width: 383px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.obligation-3 {
  width: 343px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}
.count-4 {
  width: 28px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  text-align: right;
}
.divider-3 {
  width: 383px;
  height: 1px;
  background: #303030;
}
.work-and-resources {
  width: 1136px;
  display: flex;
  flex-direction: row;
  gap: 24px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: flex-start;
}
.ready-to-assign {
  width: 689px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 20px 20px 20px;
  justify-content: flex-start;
  align-items: flex-start;
  border-radius: 12px;
  background: #121212;
  border: 1px solid #414141;
}
.section-heading-3 {
  width: 649px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}
.col-b01-03 {
  width: 649px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.adjoa-asare {
  width: 545px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: flex-start;
}
.customer {
  width: 545px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}
.col-b01-03-paid-ghc42-00 {
  width: 545px;
  color: #B8B8B8;
  font-family: "Segoe UI";
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}
.col-b01-05 {
  width: 649px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.abena-addo {
  width: 545px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: flex-start;
}
.customer-2 {
  width: 545px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}
.col-b01-05-monthly-collection-covered {
  width: 545px;
  color: #B8B8B8;
  font-family: "Segoe UI";
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}
.layer-1-company-driver-available {
  width: 649px;
  color: #B8B8B8;
  font-family: "Segoe UI";
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}
.resources-exceptions {
  width: 423px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px 20px 20px 20px;
  justify-content: flex-start;
  align-items: flex-start;
  border-radius: 12px;
  background: #121212;
  border: 1px solid #414141;
}
.section-heading-4 {
  width: 383px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}
.payments-received {
  width: 383px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.financial-label {
  width: 199px;
  color: #B8B8B8;
  font-family: "Segoe UI";
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}
.financial-amount {
  width: 172px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 24px;
  font-weight: 700;
  line-height: 28px;
  text-align: right;
}
.layer-3-matched-sample-receipts {
  width: 383px;
  color: #B8B8B8;
  font-family: "Segoe UI";
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}
.recorded-expenses {
  width: 383px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.financial-label-2 {
  width: 199px;
  color: #B8B8B8;
  font-family: "Segoe UI";
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}
.financial-amount-2 {
  width: 172px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 24px;
  font-weight: 700;
  line-height: 28px;
  text-align: right;
}
.layer-1-sample-office-expense {
  width: 383px;
  color: #B8B8B8;
  font-family: "Segoe UI";
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}
.divider-4 {
  width: 383px;
  height: 1px;
  background: #303030;
}
.payment-exception {
  width: 383px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: center;
}
.payment-state {
  width: 351px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 0px 0px 0px 0px;
  justify-content: flex-start;
  align-items: flex-start;
}
.issue {
  align-self: stretch;
  width: 351px;
  color: #F5F5F5;
  font-family: "Segoe UI";
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}
.pay-b01-06-ghc20-00 {
  align-self: stretch;
  width: 351px;
  color: #B8B8B8;
  font-family: "Segoe UI";
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}
.earned-revenue-basis-not-configured {
  width: 383px;
  color: #B8B8B8;
  font-family: "Segoe UI";
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}
