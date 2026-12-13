const monthNames = ["януари", "февруари", "март", "април", "май", "юни", "юли", "август", "септември", "октомври", "ноември", "декември"];

export function monthLabel(value) {
  const [year, month] = String(value || "").split("-");
  const index = Number(month) - 1;
  if (!year || index < 0 || index > 11) return value;
  return `${monthNames[index]} ${year}`;
}

function monthKey(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value).slice(0, 7);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function searchOptionsFromTrips(trips) {
  const places = (trips || [])
    .filter((item) => item.destinationCountry)
    .map((item) => ({ country: item.destinationCountry, city: item.destinationCity || "" }));
  return {
    places,
    transports: [...new Set((trips || []).map((item) => item.transport).filter(Boolean))],
    months: [...new Set((trips || []).map((item) => monthKey(item.startDate)).filter((value) => value.length === 7))].sort(),
  };
}
