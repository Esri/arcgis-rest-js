/* Copyright (c) 2017-2020 Environmental Systems Research Institute, Inc.
 * Apache-2.0 */

function decodeSegment(segment: string): string {
  const normalized = segment.includes("+")
    ? segment.replace(/\+/g, " ")
    : segment;
  return normalized.includes("%") ? decodeURIComponent(normalized) : normalized;
}

export function decodeParam(param: string): { key: string; value: string } {
  const separatorIndex = param.indexOf("=");
  if (separatorIndex === -1) {
    return { key: decodeSegment(param), value: "" };
  }
  return {
    key: decodeSegment(param.slice(0, separatorIndex)),
    value: decodeSegment(param.slice(separatorIndex + 1))
  };
}

/**
 * Decodes the passed query string as an object.
 *
 * @param query A string to be decoded.
 * @returns A decoded query param object.
 */
export function decodeQueryString(query?: string): { [key: string]: string } {
  if (!query || query.length <= 0) {
    return {};
  }

  return query
    .replace(/^#/, "")
    .replace(/^\?/, "")
    .split("&")
    .reduce((acc, entry) => {
      const { key, value } = decodeParam(entry);
      acc[key] = value;
      return acc;
    }, {} as any);
}
