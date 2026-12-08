import { jwtDecode } from "jwt-decode";
import type { IdentifierSpecification, VersionedAttributeName } from "./types";
import type { GetAttributesResponse } from "./models/GetAttributesResponse";

export function removeTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

/**
 * Returns true if the token has expired, or will expire within `leewaySeconds`.
 */
export function isJwtExpired(token: string, leewaySeconds = 0): boolean {
  const decodedToken = jwtDecode(token);
  const currentTime = Date.now() / 1000;
  if (!decodedToken.exp) {
    throw new Error("Token invalid: no expiry date");
  }
  return currentTime + leewaySeconds >= decodedToken.exp;
}

export function formatVersionedGroupAttributes({
  attributes,
  groupName,
  groupVersion,
}: {
  attributes: string[];
  groupName: string;
  groupVersion: number;
}): VersionedAttributeName[] {
  return attributes.map(
    (attribute): VersionedAttributeName =>
      `${groupName}_v${groupVersion}:${attribute}`
  );
}

export function formatGetAttributesResponse(
  response: GetAttributesResponse
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const key in response) {
    const value = response[key];
    if (Array.isArray(value)) {
      result[key] = value[0];
    } else {
      result[key] = value;
    }
  }
  return result;
}

export function formatGetBatchAttributesResponse(
  response: GetAttributesResponse
): Record<string, unknown[]> {
  const result: Record<string, unknown[]> = {};
  for (const key in response) {
    const value = response[key];
    result[key] = Array.isArray(value)
      ? value.map((v) => {
          if (Array.isArray(v)) {
            return v.length > 1 ? v : v[0];
          }
          return v;
        })
      : [value];
  }
  return result;
}

/**
 * Maps a multi-identifier response to one array per attribute, holding one
 * value per identifier in request order. Values are kept as they are, so a
 * list-valued attribute stays a list even when it has a single element.
 * A non-array value is wrapped as `[value]`.
 */
export function formatGetBatchGroupAttributesResponse(
  response: GetAttributesResponse
): Record<string, unknown[]> {
  const result: Record<string, unknown[]> = {};
  for (const key in response) {
    const value = response[key];
    result[key] = Array.isArray(value) ? value : [value];
  }
  return result;
}

export function getOnlineAttributesApiAttributeKey({
  attribute_key,
  identifier,
}: IdentifierSpecification) {
  return {
    [attribute_key]: [identifier],
  };
}
