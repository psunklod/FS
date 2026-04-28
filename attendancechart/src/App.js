import React, { useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Chart from "chart.js/auto";
import * as d3 from "d3";
import FusionCharts from "fusioncharts";
import Charts from "fusioncharts/fusioncharts.charts";
import ReactFC from "react-fusioncharts";
ReactFC.fcRoot(FusionCharts, Charts);

const COLORS = ["#198754", "#dc3545", "#fd7e14"];

const data = {
  labels: ["Present", "Absent", "Leave"],
  values: [70, 20, 10],
};

const statsMeta = [
  { label: "Present", color: "#198754", bg: "#d1e7dd" },
  { label: "Absent", color: "#dc3545", bg: "#f8d7da" },
  { label: "Leave", color: "#fd7e14", bg: "#fff3cd" },
];

export default function App() {
  const chartRef = useRef(null);
  const d3Ref = useRef(null);
  const chartInstance = useRef(null);

  // Chart.js doughnut
  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");
    if (chartInstance.current) chartInstance.current.destroy();
    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: data.labels,
        datasets: [{
          data: data.values,
          backgroundColor: COLORS,
          borderWidth: 3,
          borderColor: "#fff",
          hoverOffset: 8,
        }],
      },
      options: {
        cutout: "65%",
        plugins: {
          legend: {
            position: "bottom",
            labels: { padding: 16, font: { size: 13 } },
          },
        },
      },
    });
  }, []);

  // D3 doughnut
  useEffect(() => {
    const W = 220, H = 220, R = Math.min(W, H) / 2 - 8;
    const svg = d3.select(d3Ref.current).html("")
      .append("svg").attr("width", W).attr("height", H)
      .append("g").attr("transform", `translate(${W / 2},${H / 2})`);

    const pie = d3.pie().sort(null)(data.values);
    const arc = d3.arc().innerRadius(R * 0.55).outerRadius(R);

    svg.selectAll("path").data(pie).enter().append("path")
      .attr("d", arc)
      .attr("fill", (_, i) => COLORS[i])
      .attr("stroke", "#fff")
      .attr("stroke-width", 3);
    svg.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .style("font-size", "13px")
      .style("fill", "#6c757d")
      .text("Total: 100");
    const legend = d3.select(d3Ref.current).append("div")
      .style("display", "flex")
      .style("justify-content", "center")
      .style("gap", "12px")
      .style("margin-top", "8px");

    data.labels.forEach((l, i) => {
      const item = legend.append("div").style("display", "flex").style("align-items", "center").style("gap", "5px");
      item.append("div")
        .style("width", "12px").style("height", "12px")
        .style("border-radius", "50%")
        .style("background", COLORS[i]);
      item.append("span").style("font-size", "12px").style("color", "#555").text(l);
    });
  }, []);

  const fusionConfig = {
    type: "doughnut2d",
    width: "100%",
    height: "240",
    dataFormat: "json",
    dataSource: {
      chart: {
        showlegend: "1",
        legendPosition: "bottom",
        theme: "fusion",
        doughnutRadius: "55%",
        showBorder: "0",
        bgColor: "#ffffff",
        bgAlpha: "0",
      },
      data: data.labels.map((l, i) => ({
        label: l,
        value: data.values[i],
        color: COLORS[i],
      })),
    },
  };

  return (
    <div style={{ backgroundColor: "#f4f6f9", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif" }}>

      {/* Navbar */}
      <nav className="navbar navbar-dark" style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", borderBottom: "3px solid #0f3460" }}>
        <div className="container-lg">
          <span className="navbar-brand fw-bold fs-4 d-flex align-items-center gap-2">
            <span style={{ fontSize: "1.4rem" }}>📊</span>
            Attendance Dashboard
          </span>
          <span className="badge text-bg-light fs-6 px-3 py-2">
            {new Date().toLocaleDateString("en-IN", { weekday: "short", year: "numeric", month: "short", day: "numeric" })}
          </span>
        </div>
      </nav>

      <div className="container-lg py-4">

        {/* Page heading */}
        <div className="mb-4">
          <h4 className="fw-bold text-dark mb-1">Attendance Overview</h4>
          <p className="text-muted mb-0" style={{ fontSize: "0.9rem" }}>
            Comparative visualisation across Chart.js, D3.js, and FusionCharts
          </p>
        </div>

        {/* Stats summary strip */}
        <div className="row g-3 mb-4">
          {statsMeta.map((s, i) => (
            <div className="col-sm-4" key={s.label}>
              <div className="d-flex align-items-center gap-3 rounded-3 px-4 py-3 shadow-sm"
                style={{ background: s.bg, border: `1.5px solid ${s.color}22` }}>
                <span style={{ fontSize: "2rem" }}>{s.icon}</span>
                <div>
                  <div className="fw-bold" style={{ fontSize: "1.6rem", color: s.color, lineHeight: 1 }}>
                    {data.values[i]}%
                  </div>
                  <div className="text-muted" style={{ fontSize: "0.82rem" }}>{s.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chart cards */}
        <div className="row g-4">

          {/* Chart.js */}
          <div className="col-lg-4 col-md-6">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "14px" }}>
              <div className="card-header border-0 bg-white pt-4 pb-2 px-4" style={{ borderRadius: "14px 14px 0 0" }}>
                <div className="d-flex align-items-center gap-2">
                  <span className="badge rounded-pill" style={{ background: "#e8f5e9", color: "#198754", fontWeight: 600 }}>Chart.js</span>
                  <span className="text-muted" style={{ fontSize: "0.78rem" }}>Doughnut Chart</span>
                </div>
              </div>
              <div className="card-body d-flex flex-column align-items-center justify-content-center px-4 pb-4">
                <canvas ref={chartRef} style={{ maxWidth: "240px", maxHeight: "240px" }} />
              </div>
            </div>
          </div>

          {/* D3.js */}
          <div className="col-lg-4 col-md-6">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "14px" }}>
              <div className="card-header border-0 bg-white pt-4 pb-2 px-4" style={{ borderRadius: "14px 14px 0 0" }}>
                <div className="d-flex align-items-center gap-2">
                  <span className="badge rounded-pill" style={{ background: "#fff3e0", color: "#e65100", fontWeight: 600 }}>D3.js</span>
                  <span className="text-muted" style={{ fontSize: "0.78rem" }}>SVG Doughnut</span>
                </div>
              </div>
              <div className="card-body d-flex flex-column align-items-center justify-content-center px-4 pb-4">
                <div ref={d3Ref} style={{ lineHeight: 0 }} />
              </div>
            </div>
          </div>

          {/* FusionCharts */}
          <div className="col-lg-4 col-md-12">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "14px" }}>
              <div className="card-header border-0 bg-white pt-4 pb-2 px-4" style={{ borderRadius: "14px 14px 0 0" }}>
                <div className="d-flex align-items-center gap-2">
                  <span className="badge rounded-pill" style={{ background: "#e3f2fd", color: "#1565c0", fontWeight: 600 }}>FusionCharts</span>
                  <span className="text-muted" style={{ fontSize: "0.78rem" }}>Doughnut 2D</span>
                </div>
              </div>
              <div className="card-body d-flex flex-column align-items-center justify-content-center px-4 pb-4">
                <ReactFC {...fusionConfig} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}