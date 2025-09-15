import { isHexColor } from "./config.js";

export function renderModeBadge(mode) {
  if (isHexColor(mode)) {
    return `<span class="chip-color" style="background:${mode}"></span><code>${mode}</code>`;
  }
  if (mode) return `<span class="badge text-bg-info">${mode}</span>`;
  return `<span class="text-secondary">—</span>`;
}
