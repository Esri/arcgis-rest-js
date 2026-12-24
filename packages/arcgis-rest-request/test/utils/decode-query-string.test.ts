import { decodeParam, decodeQueryString } from "../../src/index.js";
import { describe, test, expect } from "vitest";

describe("decodeParam()", () => {
  test("should preserve '=' characters in parameter values", () => {
    expect(decodeParam("token=abc==")).toEqual({
      key: "token",
      value: "abc=="
    });
    expect(decodeParam("where=1=1")).toEqual({ key: "where", value: "1=1" });
  });

  test("should return an empty string value for bare keys without '='", () => {
    expect(decodeParam("flag")).toEqual({ key: "flag", value: "" });
  });

  test("should decode '+' as space and preserve percent-encoded '+'", () => {
    expect(decodeParam("error_description=Invalid+client_id")).toEqual({
      key: "error_description",
      value: "Invalid client_id"
    });
    expect(decodeParam("a%2Bb=c%2Bd")).toEqual({ key: "a+b", value: "c+d" });
  });
});

describe("decodeQueryString()", () => {
  test("should decode a query string to an object", () => {
    const { foo, bar } = decodeQueryString("foo=one&bar=two");
    expect(foo).toBe("one");
    expect(bar).toBe("two");
  });

  test("should handle a leading hash (#)", () => {
    const { foo, bar } = decodeQueryString("#foo=one&bar=two");
    expect(foo).toBe("one");
    expect(bar).toBe("two");
  });

  test("should handle a leading question mark (?)", () => {
    const { foo, bar } = decodeQueryString("?foo=one&bar=two");
    expect(foo).toBe("one");
    expect(bar).toBe("two");
  });

  test("should match URLSearchParams for '=', bare keys, and '+'", () => {
    expect(
      decodeQueryString("?where=1=1&flag&error_description=Invalid+client_id")
    ).toEqual({
      where: "1=1",
      flag: "",
      error_description: "Invalid client_id"
    });
  });

  test("should return an empty query string for no input", () => {
    expect(decodeQueryString("")).toEqual({});
    expect(decodeQueryString()).toEqual({});
  });
});
