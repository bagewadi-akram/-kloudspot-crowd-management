import { useCallback, useEffect, useState } from "react";
import siteService from "../services/siteService";
import analyticsService from "../services/analyticsService";
import { getSiteDayRange } from "../utils/dateUtils";

const DEFAULT_SITE_NAME = "Phoenix Marketcity Bengaluru";

export default function useAnalytics() {
  const [sites, setSites] = useState([]);
  const [selectedSite, setSelectedSite] = useState(null);

  const [analytics, setAnalytics] = useState({
    footfall: null,
    dwell: null,
    occupancy: null,
    demographics: null,
  });

  const [loadingSites, setLoadingSites] = useState(true);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);
  const [error, setError] = useState("");

  const loadSites = useCallback(async () => {
    try {
      setLoadingSites(true);
      setError("");

      const response = await siteService.getSites();

      setSites(response);

      const defaultSite =
        response.find((site) => site.name === DEFAULT_SITE_NAME) || response[0];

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
        err.response?.data?.message ||
          "Unable to retrieve sites. Please try again.",
      );
    } finally {
      setLoadingSites(false);
    }
  }, []);

  const loadAnalytics = useCallback(async () => {
    if (!selectedSite) return;

    try {
      setLoadingAnalytics(true);
      setError("");

      const { fromUtc, toUtc } = getSiteDayRange(selectedSite.timezone);

      const payload = {
        siteId: selectedSite.siteId,
        fromUtc,
        toUtc,
      };

      const [footfall, dwell, occupancy, demographics] = await Promise.all([
        analyticsService.getFootfall(payload),
        analyticsService.getDwell(payload),
        analyticsService.getOccupancy(payload),
        analyticsService.getDemographics(payload),
      ]);

      setAnalytics({
        footfall,
        dwell,
        occupancy,
        demographics,
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.errorMessage ||
          "Unable to load analytics. Please try again.",
      );
    } finally {
      setLoadingAnalytics(false);
    }
  }, [selectedSite]);
  
  useEffect(() => {
    // These async functions synchronize data with the backend.
    // Their state updates happen as part of the asynchronous requests.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSites();
  }, [loadSites]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadAnalytics();
  }, [loadAnalytics]);

  const changeSite = (siteId) => {
    const site = sites.find((item) => item.siteId === siteId);

    if (site) {
      setSelectedSite(site);
    }
  };

  return {
    sites,
    selectedSite,
    changeSite,
    analytics,
    loadingSites,
    loadingAnalytics,
    error,
    refresh: loadAnalytics,
  };
}
