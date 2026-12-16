import { useCallback, useEffect, useState } from "react";

import {
  Alert,
  Avatar,
  Button,
  CircularProgress,
  Pagination,
  Typography,
} from "@mui/material";

import {
  Users,
  RefreshCw,
  Clock3,
  UserRound,
} from "lucide-react";

import AppLayout from "../components/layout/AppLayout";
import siteService from "../services/siteService";
import entriesService from "../services/entriesService";

import {
  getSiteDayRange,
  formatNumber,
  formatDwellTime,
} from "../utils/dateUtils";

import "./Dashboard.css";
import "./CrowdEntries.css";

const PAGE_SIZE = 10;

function CrowdEntries() {
  const [sites, setSites] = useState([]);
  const [selectedSite, setSelectedSite] = useState(null);

  const [entries, setEntries] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);

  const [loadingSites, setLoadingSites] = useState(true);
  const [loadingEntries, setLoadingEntries] = useState(false);
  const [error, setError] = useState("");

  const loadSites = useCallback(async () => {
    try {
      setLoadingSites(true);
      setError("");

      const response = await siteService.getSites();

      setSites(response);

      const defaultSite =
        response.find((site) => site.name === "Phoenix Marketcity Bengaluru") ||
        response[0];

      setSelectedSite((current) => {
        if (current) {
          return (
            response.find((site) => site.siteId === current.siteId) ||
            defaultSite
          );
        }

        return defaultSite;
      });
    } catch (err) {
      setError(
        err.response?.data?.errorMessage ||
          "Unable to load sites. Please try again.",
      );
    } finally {
      setLoadingSites(false);
    }
  }, []);

  const loadEntries = useCallback(async () => {
    if (!selectedSite) return;

    try {
      setLoadingEntries(true);
      setError("");

      const { fromUtc, toUtc } = getSiteDayRange(selectedSite.timezone);

      const response = await entriesService.getEntries({
        siteId: selectedSite.siteId,
        fromUtc,
        toUtc,
        pageSize: PAGE_SIZE,
        pageNumber: page,
      });

      setEntries(response.records || []);
      setTotalRecords(response.totalRecords || 0);
      setTotalPages(response.totalPages || 0);
    } catch (err) {
      setEntries([]);
      setTotalRecords(0);
      setTotalPages(0);

      setError(
        err.response?.data?.errorMessage ||
          err.response?.data?.message ||
          "Unable to load visitor records.",
      );
    } finally {
      setLoadingEntries(false);
    }
  }, [selectedSite, page]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSites();
  }, [loadSites]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadEntries();
  }, [loadEntries]);

  const handleSiteChange = (siteId) => {
    const site = sites.find((item) => item.siteId === siteId);

    if (site) {
      setSelectedSite(site);
      setPage(1);
    }
  };

  const handlePageChange = (_, value) => {
    setPage(value);
  };

  const getSeverityClass = (severity) => {
    const value = String(severity || "").toLowerCase();

    if (value === "high" || value === "critical") return "severity-high";
    if (value === "medium") return "severity-medium";

    return "severity-low";
  };

  return (
    <AppLayout
      sites={sites}
      selectedSite={selectedSite}
      onSiteChange={handleSiteChange}
      loadingSites={loadingSites}
    >
      <div className="entries-welcome">
        <div>
          <Typography className="welcome-title">Crowd Entries</Typography>

          <Typography className="welcome-description">
            Track visitor entry and exit activity across your locations.
          </Typography>
        </div>

        <Button
          className="refresh-button"
          onClick={loadEntries}
          disabled={loadingEntries || !selectedSite}
          startIcon={
            loadingEntries ? (
              <CircularProgress size={15} />
            ) : (
              <RefreshCw size={16} />
            )
          }
        >
          Refresh records
        </Button>
      </div>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <div className="entries-summary">
        <div className="entries-summary-icon">
          <Users size={21} />
        </div>

        <div>
          <Typography className="entries-summary-label">
            Total visitor records
          </Typography>

          <Typography className="entries-summary-value">
            {loadingEntries ? "—" : formatNumber(totalRecords)}
          </Typography>
        </div>

        <div className="entries-summary-note">
          <span className="status-indicator" />
          Backend records
        </div>
      </div>

      <section className="entries-table-panel">
        <div className="entries-table-heading">
          <div>
            <Typography className="chart-title">
              Visitor activity
            </Typography>

            <Typography className="chart-subtitle">
              Entry and exit records for{" "}
              {selectedSite?.name || "selected site"}
            </Typography>
          </div>

          <span className="entries-count">
            {loadingEntries
              ? "Loading..."
              : `${entries.length} records on this page`}
          </span>
        </div>

        {loadingSites || loadingEntries ? (
          <div className="entries-loading">
            <CircularProgress size={28} />
            <Typography>Loading visitor records...</Typography>
          </div>
        ) : entries.length === 0 ? (
          <div className="entries-empty">
            <div className="entries-empty-icon">
              <Users size={27} />
            </div>

            <Typography className="entries-empty-title">
              No visitor records found
            </Typography>

            <Typography className="entries-empty-description">
              There are no entry or exit records for this site today.
            </Typography>
          </div>
        ) : (
          <>
            <div className="entries-table-scroll">
              <table className="entries-table">
                <thead>
                  <tr>
                    <th>VISITOR</th>
                    <th>ZONE</th>
                    <th>SEVERITY</th>
                    <th>ENTRY TIME</th>
                    <th>EXIT TIME</th>
                    <th>DWELL TIME</th>
                  </tr>
                </thead>

                <tbody>
                  {entries.map((entry) => (
                    <tr key={`${entry.personId}-${entry.entryUtc}`}>
                      <td>
                        <div className="visitor-cell">
                          <Avatar className="visitor-avatar">
                            <UserRound size={16} />
                          </Avatar>

                          <div>
                            <strong>
                              {entry.personName || "Unknown visitor"}
                            </strong>

                            <span>
                              ID:{" "}
                              {String(entry.personId || "—").slice(0, 12)}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className="zone-name">
                          {entry.zoneName || "—"}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`severity-badge ${getSeverityClass(
                            entry.severity,
                          )}`}
                        >
                          {entry.severity || "Unknown"}
                        </span>
                      </td>

                      <td>
                        <span className="time-cell">
                          <Clock3 size={14} />
                          {entry.entryLocal || "—"}
                        </span>
                      </td>

                      <td>
                        <span className="time-cell">
                          <Clock3 size={14} />
                          {entry.exitLocal || "—"}
                        </span>
                      </td>

                      <td>
                        <strong className="dwell-cell">
                          {entry.dwellMinutes != null
                            ? formatDwellTime(entry.dwellMinutes)
                            : "—"}
                        </strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="entries-pagination">
              <Typography className="pagination-info">
                Showing {(page - 1) * PAGE_SIZE + 1}–
                {(page - 1) * PAGE_SIZE + entries.length} of{" "}
                {formatNumber(totalRecords)} records
              </Typography>

              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
                shape="rounded"
                size="small"
                disabled={loadingEntries}
              />
            </div>
          </>
        )}
      </section>
    </AppLayout>
  );
}

export default CrowdEntries;
