import {
  lazy,
  Suspense,
} from "react";

const ChartsContent = lazy(() => import("./DashboardChartsContent"));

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
    <Suspense
      fallback={
        <div className="charts-grid">
          <div className="chart-panel">
            <p>Loading occupancy chart...</p>
          </div>
          <div className="chart-panel">
            <p>Loading demographics chart...</p>
          </div>
        </div>
      }
    >
      <ChartsContent
        occupancyData={occupancyData}
        demographicsData={demographicsData}
        genderData={genderData}
        genderTotal={genderTotal}
        latestDemographics={latestDemographics}
        genderColors={genderColors}
        loading={loading}
      />
    </Suspense>
  );
}
