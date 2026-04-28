import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import 'bootstrap/dist/css/bootstrap.min.css';

const LABELS = ['Computer', 'IT', 'Mechanical', 'Civil', 'ENTC'];
const TOTAL  = [120, 90, 70, 50, 80];
const BOYS   = [70, 50, 40, 30, 45];
const GIRLS  = [50, 40, 30, 20, 35];

const CHART_DEFAULTS = {
  plugins: {
    legend: {
      labels: { font: { family: "'DM Sans', sans-serif", size: 13 }, color: '#374151', padding: 20 },
    },
    tooltip: { backgroundColor: '#1e293b', titleFont: { family: "'DM Sans', sans-serif" }, bodyFont: { family: "'DM Sans', sans-serif" } },
  },
  scales: {
    x: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { family: "'DM Sans', sans-serif" }, color: '#6b7280' } },
    y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { family: "'DM Sans', sans-serif" }, color: '#6b7280' } },
  },
};

const CARD_META = [
  { label: 'Total Departments', value: LABELS.length, bg: '#e0f2fe', accent: '#0284c7' },
  { label: 'Total Students',    value: TOTAL.reduce((a, b) => a + b, 0), bg: '#dcfce7', accent: '#16a34a' },
  { label: 'Gender Ratio (B:G)', value: `${BOYS.reduce((a,b)=>a+b,0)}:${GIRLS.reduce((a,b)=>a+b,0)}`, bg: '#fef9c3', accent: '#ca8a04' },
];

function ChartCard({ title, badge, badgeColor, children }) {
  return (
    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 16 }}>
      <div className="card-header bg-white border-0 pt-4 pb-2 px-4 d-flex align-items-center gap-2" style={{ borderRadius: '16px 16px 0 0' }}>
        <span className="badge rounded-pill fw-semibold px-3 py-2" style={{ background: badgeColor.bg, color: badgeColor.text, fontSize: '0.78rem' }}>
          {badge}
        </span>
        <span className="fw-bold text-dark" style={{ fontSize: '1rem' }}>{title}</span>
      </div>
      <div className="card-body px-4 pb-4 pt-2" style={{ minHeight: 280 }}>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const barRef        = useRef(null);
  const horizontalRef = useRef(null);
  const stackedRef    = useRef(null);

  useEffect(() => {
    const barChart = new Chart(barRef.current, {
      type: 'bar',
      data: {
        labels: LABELS,
        datasets: [{
          label: 'Students',
          data: TOTAL,
          backgroundColor: LABELS.map((_, i) =>
            `hsla(${170 + i * 18}, 65%, 52%, 0.80)`
          ),
          borderRadius: 7,
          borderSkipped: false,
        }],
      },
      options: {
        ...CHART_DEFAULTS,
        plugins: { ...CHART_DEFAULTS.plugins, legend: { display: false } },
        responsive: true,
        scales: {
          x: CHART_DEFAULTS.scales.x,
          y: { ...CHART_DEFAULTS.scales.y, beginAtZero: true },
        },
      },
    });

    const horizontalChart = new Chart(horizontalRef.current, {
      type: 'bar',
      data: {
        labels: LABELS,
        datasets: [{
          label: 'Students',
          data: TOTAL,
          backgroundColor: LABELS.map((_, i) =>
            `hsla(${260 + i * 20}, 65%, 58%, 0.80)`
          ),
          borderRadius: 7,
          borderSkipped: false,
        }],
      },
      options: {
        ...CHART_DEFAULTS,
        indexAxis: 'y',
        plugins: { ...CHART_DEFAULTS.plugins, legend: { display: false } },
        responsive: true,
        scales: {
          x: { ...CHART_DEFAULTS.scales.x, beginAtZero: true },
          y: CHART_DEFAULTS.scales.y,
        },
      },
    });

    const stackedChart = new Chart(stackedRef.current, {
      type: 'bar',
      data: {
        labels: LABELS,
        datasets: [
          {
            label: 'Boys',
            data: BOYS,
            backgroundColor: 'rgba(37, 99, 235, 0.75)',
            borderRadius: 6,
            borderSkipped: false,
          },
          {
            label: 'Girls',
            data: GIRLS,
            backgroundColor: 'rgba(236, 72, 153, 0.75)',
            borderRadius: 6,
            borderSkipped: false,
          },
        ],
      },
      options: {
        ...CHART_DEFAULTS,
        responsive: true,
        scales: {
          x: { ...CHART_DEFAULTS.scales.x, stacked: true },
          y: { ...CHART_DEFAULTS.scales.y, stacked: true, beginAtZero: true },
        },
      },
    });

    return () => {
      barChart.destroy();
      horizontalChart.destroy();
      stackedChart.destroy();
    };
  }, []);

  return (
    <div style={{ background: '#f1f5f9', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>
      {/* Google Font */}
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet" />

      {/* Navbar */}
      <nav className="navbar navbar-dark px-0" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)', borderBottom: '3px solid #2563eb' }}>
        <div className="container-xl">
          <span className="navbar-brand fw-bold fs-4 d-flex align-items-center gap-2">
            Department Analytics
          </span>
          <span className="text-white-50 d-none d-sm-block" style={{ fontSize: '0.82rem' }}>
            Engineering College · 2024–25
          </span>
        </div>
      </nav>

      <div className="container-xl py-4">

        {/* Page title */}
        <div className="mb-4">
          <h5 className="fw-bold text-dark mb-1">Student Distribution Charts</h5>
          <p className="text-muted mb-0" style={{ fontSize: '0.87rem' }}>
            Enrolment breakdown across Computer, IT, Mechanical, Civil & ENTC departments
          </p>
        </div>

        {/* KPI strip */}
        <div className="row g-3 mb-4">
          {CARD_META.map((m) => (
            <div className="col-sm-4" key={m.label}>
              <div className="rounded-3 px-4 py-3 d-flex align-items-center gap-3 shadow-sm"
                style={{ background: m.bg, border: `1.5px solid ${m.accent}22` }}>
                <span style={{ fontSize: '2rem' }}>{m.icon}</span>
                <div>
                  <div className="fw-bold" style={{ fontSize: '1.55rem', color: m.accent, lineHeight: 1 }}>{m.value}</div>
                  <div className="text-muted" style={{ fontSize: '0.78rem' }}>{m.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Top row: Vertical + Horizontal */}
        <div className="row g-4 mb-4">
          <div className="col-lg-6">
            <ChartCard
              title="Vertical Bar Chart"
              badge="Dept. Enrolment"
              badgeColor={{ bg: '#d1fae5', text: '#065f46' }}
            >
              <canvas ref={barRef} />
            </ChartCard>
          </div>
          <div className="col-lg-6">
            <ChartCard
              title="Horizontal Bar Chart"
              badge="Ranking View"
              badgeColor={{ bg: '#ede9fe', text: '#5b21b6' }}
            >
              <canvas ref={horizontalRef} />
            </ChartCard>
          </div>
        </div>

        {/* Bottom row: Stacked centred */}
        <div className="row g-4 justify-content-center">
          <div className="col-lg-8">
            <ChartCard
              title="Stacked Bar Chart — Gender Breakdown"
              badge="Boys vs Girls"
              badgeColor={{ bg: '#fce7f3', text: '#9d174d' }}
            >
              <canvas ref={stackedRef} />
            </ChartCard>
          </div>
        </div>

      </div>
    </div>
  );
}