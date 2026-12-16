function getDateInTimezone(timeZone, date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  );

  return `${values.year}-${values.month}-${values.day}`;
}

function zonedDateTimeToUtc(dateString, timeZone) {
  const [year, month, day] = dateString.split("-").map(Number);

  const targetUtc = Date.UTC(year, month - 1, day);

  let result = targetUtc;

  for (let index = 0; index < 3; index += 1) {
    const formatted = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date(result));

    const values = Object.fromEntries(
      formatted.map(({ type, value }) => [type, value])
    );

    const representedUtc = Date.UTC(
      Number(values.year),
      Number(values.month) - 1,
      Number(values.day),
      Number(values.hour),
      Number(values.minute),
      Number(values.second)
    );

    result += targetUtc - representedUtc;
  }

  return result;
}

export function getSiteDayRange(timeZone, date = new Date()) {
  const dateString = getDateInTimezone(timeZone, date);

  const [year, month, day] = dateString.split("-").map(Number);

  const nextDay = new Date(Date.UTC(year, month - 1, day + 1));

  const nextDateString = [
    nextDay.getUTCFullYear(),
    String(nextDay.getUTCMonth() + 1).padStart(2, "0"),
    String(nextDay.getUTCDate()).padStart(2, "0"),
  ].join("-");

  return {
    fromUtc: zonedDateTimeToUtc(dateString, timeZone),
    toUtc: zonedDateTimeToUtc(nextDateString, timeZone),
  };
}

export function formatSiteTime(timestamp, timeZone) {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone,
  }).format(new Date(timestamp));
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-IN").format(value ?? 0);
}

export function formatDwellTime(minutes) {
  if (minutes == null || !Number.isFinite(Number(minutes))) {
    return "—";
  }

  const totalSeconds = Math.round(Number(minutes) * 60);
  const hours = Math.floor(totalSeconds / 3600);
  const remainingMinutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${remainingMinutes}m`;
  }

  return `${remainingMinutes}m ${seconds}s`;
}
