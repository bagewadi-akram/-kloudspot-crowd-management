import {
  Avatar,
  FormControl,
  MenuItem,
  Select,
} from "@mui/material";

import {
  MapPin,
  CalendarDays,
  Bell,
  UserRound,
  Menu,
} from "lucide-react";

export default function Header({
  sites = [],
  selectedSite,
  onSiteChange,
  loadingSites = false,
  onMenuClick,
}) {
  return (
    <header className="dashboard-header">
      <div className="header-title">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          aria-haspopup="true"
        >
          <Menu size={22} />
        </button>

        <div>
          <div className="header-eyebrow">
            CROWD MANAGEMENT
          </div>

          <div className="header-heading">
            Crowd Solutions
          </div>
        </div>
      </div>

      <div className="header-actions">
        <div className="site-selector">
          <MapPin size={17} />

          <FormControl size="small">
            <Select
              value={selectedSite?.siteId || ""}
              onChange={(event) =>
                onSiteChange?.(event.target.value)
              }
              displayEmpty
              disabled={loadingSites || sites.length === 0}
              className="site-select"
              inputProps={{
                "aria-label": "Select location",
              }}
            >
              {sites.map((site) => (
                <MenuItem
                  key={site.siteId}
                  value={site.siteId}
                >
                  {site.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>

        <div className="header-date">
          <CalendarDays size={17} />
          <span>Today</span>
        </div>

        <button
          type="button"
          className="notification-button"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <div className="header-profile">
          <Avatar className="profile-avatar">
            <UserRound size={19} />
          </Avatar>

          <div className="profile-details">
            <span className="profile-name">
              Administrator
            </span>

            <span className="profile-role">
              Workspace user
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}