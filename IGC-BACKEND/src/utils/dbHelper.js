// src/utils/dbHelpers.js

export function firstRow(rows) {
  return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

export function normalizeNull(value) {
  return value === undefined ? null : value;
}
