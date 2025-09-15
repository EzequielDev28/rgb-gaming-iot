// api.js — versión compatible con MockAPI SIN PATCH
import { BASE_URL, RESOURCE } from "./config.js";

async function req(path, opts = {}) {
  const res = await fetch(`${BASE_URL}/${path}`, {
    headers: { "Content-Type": "application/json" },
    ...opts
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const listDevices  = () => req(`${RESOURCE}`);
export const getDevice    = (id) => req(`${RESOURCE}/${id}`);
export const createDevice = (data) => req(`${RESOURCE}`, { method: "POST", body: JSON.stringify(data) });
export const deleteDevice = (id) => req(`${RESOURCE}/${id}`, { method: "DELETE" });

/**
 * Actualiza usando PUT (MockAPI a veces bloquea PATCH).
 * Hace merge con el objeto actual para enviar el recurso COMPLETO.
 */
export async function updateDevice(id, partial) {
  const current = await getDevice(id);
  const merged  = { ...current, ...partial };
  return req(`${RESOURCE}/${id}`, { method: "PUT", body: JSON.stringify(merged) });
}

/**
 * Inserta un snapshot al inicio de historial y recorta a 50 entradas.
 * Usa PUT para guardar el objeto completo.
 * Soporta 'historial' o 'Historial' por si el schema quedó con mayúscula.
 */
export async function appendHistorial(deviceOrId, entry) {
  const dev = typeof deviceOrId === "string" ? await getDevice(deviceOrId) : deviceOrId;

  const histKey = Array.isArray(dev.historial) ? "historial"
                : Array.isArray(dev.Historial) ? "Historial"
                : "historial";

  const prev = Array.isArray(dev[histKey]) ? dev[histKey].slice() : [];
  prev.unshift(entry);
  if (prev.length > 50) prev.length = 50;

  const merged = { ...dev, [histKey]: prev };
  // PUT con el objeto completo
  return req(`${RESOURCE}/${dev.id}`, { method: "PUT", body: JSON.stringify(merged) });
}
