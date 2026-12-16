import { CircularProgress, Typography } from "@mui/material";
import { Activity, Users } from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function DashboardCharts({
  occupancyData,
  demographicsData,
  genderData,
  genderTotal,
  latestDemographics,
  genderColors,
  loading,
}) {
  return (
    <div className="charts-grid">
      <section className="chart-panel occupancy-panel">
        <div className="chart-panel-header">
          <div>
            <Typography className="chart-title">
              Occupancy overview
            </Typography>
            <Typography className="chart-subtitle">
              Average visitor presence throughout the day
            </Typography>
          </div>
          <div className="chart-icon">
            <Activity size={19} />
          </div>
        </div>

        <div className="chart-visualization">
          {loading ? (
            <CircularProgress size={25} />
          ) : occupancyData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={occupancyData}
                margin={{ top: 15, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="occupancyGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#368F89" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#368F89" stopOpacity={0.01} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#EDF1F2"
                />

                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 10, fill: "#91A0A3" }}
                  axisLine={false}
                  tickLine={false}
                  minTickGap={25}
                />

                <YAxis
                  tick={{ fontSize: 10, fill: "#91A0A3" }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    border: "1px solid #E8EEEE",
                    borderRadius: "9px",
                    fontSize: "12px",
                  }}
                  formatter={(value) => [
                    `${Number(value).toFixed(1)} visitors`,
                    "Average occupancy",
                  ]}
                />

                <Area
                  type="monotone"
                  dataKey="occupancy"
                  stroke="#368F89"
                  strokeWidth={2.5}
                  fill="url(#occupancyGradient)"
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <Typography className="chart-empty">
              No occupancy data available for this period.
            </Typography>
          )}
        </div>
      </section>

      <section className="chart-panel demographics-panel">
        <div className="chart-panel-header">
          <div>
            <Typography className="chart-title">
              Visitor demographics
            </Typography>
            <Typography className="chart-subtitle">
              Gender distribution over time
            </Typography>
          </div>
          <div className="chart-icon">
            <Users size={19} />
          </div>
        </div>

        <div className="demographics-visualization">
          {loading ? (
            <CircularProgress size={25} />
          ) : demographicsData.length > 0 ? (
            <>
              <div className="demographics-summary">
                <div className="demographics-donut">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={genderData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={43}
                        outerRadius={61}
                        paddingAngle={4}
                        stroke="none"
                      >
                        {genderData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={genderColors[index]}
                          />
                        ))}
                      </Pie>

                      <Tooltip
                        formatter={(value) => [
                          Number(value).toFixed(1),
                          "Average visitors",
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="donut-center">
                    <strong>
                      {genderTotal > 0
                        ? `${Math.round(
                            (latestDemographics.male / genderTotal) * 100,
                          )}%`
                        : "—"}
                    </strong>
                    <span>Male</span>
                  </div>
                </div>

                <div className="gender-legend">
                  <div>
                    <span className="legend-dot male-dot" />
                    <span>Male</span>
                    <strong>
                      {genderTotal > 0
                        ? `${Math.round(
                            (latestDemographics.male / genderTotal) * 100,
                          )}%`
                        : "—"}
                    </strong>
                  </div>

                  <div>
                    <span className="legend-dot female-dot" />
                    <span>Female</span>
                    <strong>
                      {genderTotal > 0
                        ? `${Math.round(
                            (latestDemographics.female / genderTotal) * 100,
                          )}%`
                        : "—"}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="demographics-trend">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={demographicsData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#EDF1F2"
                    />

                    <XAxis
                      dataKey="time"
                      tick={{ fontSize: 9, fill: "#91A0A3" }}
                      axisLine={false}
                      tickLine={false}
                      minTickGap={30}
                    />

                    <YAxis hide />

                    <Tooltip
                      contentStyle={{
                        border: "1px solid #E8EEEE",
                        borderRadius: "9px",
                        fontSize: "11px",
                      }}
                    />

                    <Line
                      type="monotone"
                      dataKey="male"
                      name="Male"
                      stroke="#368F89"
                      strokeWidth={2}
                      dot={false}
                    />

                    <Line
                      type="monotone"
                      dataKey="female"
                      name="Female"
                      stroke="#8B9BD0"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </>
          ) : (
            <Typography className="chart-empty">
              No demographics data available for this period.
            </Typography>
          )}
        </div>
      </section>
    </div>
  );
}
