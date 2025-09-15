export const BASE_URL = "https://68bb0dfe84055bce63f106af.mockapi.io/api/v1";
export const RESOURCE = "luces_IOT";

export function nowCDMXString() {
  const fmt = new Intl.DateTimeFormat("es-MX", {
    timeZone: "America/Mexico_City",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
    hour12: false
  });
  const parts = fmt.formatToParts(new Date());
  const get = t => parts.find(p => p.type === t).value;
  const yyyy = get("year"), mm = get("month"), dd = get("day");
  const hh = get("hour"), mi = get("minute"), ss = get("second");
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss}`;
}

export function isHexColor(v) {
  return /^#([0-9a-fA-F]{6})$/.test(v);
}
