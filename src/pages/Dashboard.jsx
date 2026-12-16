import {
  Alert,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";

import {
  Users,
  ArrowUpRight,
  Clock3,
  Activity,
} from "lucide-react";

import AppLayout from "../components/layout/AppLayout";
import DashboardCharts from "../components/dashboard/DashboardCharts";
import useAnalytics from "../hooks/useAnalytics";
import { formatNumber, formatDwellTime } from "../utils/dateUtils";

import "./Dashboard.css";

const APP_START_TIME = Date.now();

function Dashboard() {
  const {
    sites,
    selectedSite,
    changeSite,
    analytics,
    loadingSites,
    loadingAnalytics,
    error,
    refresh,
  } = useAnalytics();

  const occupancyBuckets = analytics.occupancy?.buckets || [];
  const currentTime = APP_START_TIME;

  const validOccupancy = occupancyBuckets.filter(
    (bucket) => new Date(bucket.utc).getTime() <= currentTime,
  );

  const validDemographics = (analytics.demographics?.buckets || []).filter(
    (bucket) => new Date(bucket.utc).getTime() <= currentTime,
  );

  const occupancyChartData = validOccupancy.map((bucket) => ({
    time: bucket.local,
    occupancy: Number(bucket.avg) || 0,
  }));

  const demographicsChartData = validDemographics.map((bucket) => ({
    time: bucket.local,
    male: Number(bucket.male) || 0,
    female: Number(bucket.female) || 0,
  }));

  const latestDemographics =
    demographicsChartData.length > 0
      ? demographicsChartData[demographicsChartData.length - 1]
      : null;

  const genderData = latestDemographics
    ? [
        { name: "Male", value: latestDemographics.male },
        { name: "Female", value: latestDemographics.female },
      ]
    : [];

  const genderTotal = genderData.reduce(
    (total, item) => total + item.value,
    0,
  );

  const genderColors = ["#368F89", "#8B9BD0"];

  const latestOccupancy =
    validOccupancy.length > 0
      ? validOccupancy[validOccupancy.length - 1].avg
      : null;

  const metrics = [
    {
      title: "Average Occupancy",
      value:
        latestOccupancy !== null
          ? formatNumber(Math.round(latestOccupancy))
          : "—",
      subtitle: "Latest hourly average",
      icon: <Users size={21} />,
      className: "occupancy",
    },
    {
      title: "Today's Footfall",
      value:
        analytics.footfall?.footfall != null
          ? formatNumber(analytics.footfall.footfall)
          : "—",
      subtitle: "Total entry events",
      icon: <Activity size={21} />,
      className: "footfall",
    },
    {
      title: "Average Dwell Time",
      value:
        analytics.dwell?.avgDwellMinutes != null
          ? formatDwellTime(analytics.dwell.avgDwellMinutes)
          : "—",
      subtitle: "Average visitor duration",
      icon: <Clock3 size={21} />,
      className: "dwell",
    },
  ];

  return (
    <AppLayout
      sites={sites}
      selectedSite={selectedSite}
      onSiteChange={changeSite}
      loadingSites={loadingSites}
    >
      <div className="welcome-row">
        <div>
          <Typography className="welcome-title">Overview</Typography>
          <Typography className="welcome-description">
            Monitor visitor activity and understand what's happening across
            your space.
          </Typography>
        </div>

        <Button
          className="refresh-button"
          onClick={refresh}
          disabled={loadingAnalytics || !selectedSite}
          startIcon={
            loadingAnalytics ? (
              <CircularProgress size={15} />
            ) : (
              <ArrowUpRight size={17} />
            )
          }
        >
          Refresh data
        </Button>
      </div>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {loadingSites ? (
        <div className="dashboard-loading">
          <CircularProgress />
          <Typography>Loading your sites...</Typography>
        </div>
      ) : (
        <>
          <div className="section-heading">
            <div>
              <Typography className="section-title">Key metrics</Typography>
              <Typography className="section-description">
                {selectedSite?.name || "Selected location"}
                {selectedSite?.city ? ` · ${selectedSite.city}` : ""}
              </Typography>
            </div>

            <span className="data-period">
              <span className="status-indicator" />
              TODAY'S DATA
            </span>
          </div>

          <div className="metrics-grid">
            {metrics.map((metric) => (
              <div
                className={`metric-card ${metric.className}`}
                key={metric.title}
              >
                <div className="metric-top">
                  <div className="metric-icon">{metric.icon}</div>
                  <span className="metric-period">TODAY</span>
                </div>

                <Typography className="metric-title">
                  {metric.title}
                </Typography>

                <div className="metric-value-row">
                  <Typography className="metric-value">
                    {loadingAnalytics ? (
                      <CircularProgress size={23} />
                    ) : (
                      metric.value
                    )}
                  </Typography>
                </div>

                <Typography className="metric-subtitle">
                  {metric.subtitle}
                </Typography>
              </div>
            ))}
          </div>

          <DashboardCharts
            occupancyData={occupancyChartData}
            demographicsData={demographicsChartData}
            genderData={genderData}
            genderTotal={genderTotal}
            latestDemographics={latestDemographics}
            genderColors={genderColors}
            loading={loadingAnalytics}
          />
        </>
      )}
    </AppLayout>
  );
}

export default Dashboard;
