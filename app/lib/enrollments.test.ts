import { describe, expect, it } from "vitest";
import { isLapsed } from "./enrollments";

describe("isLapsed", () => {
  it("is false while the student still has an Enrollment", () => {
    expect(isLapsed({ enrollmentId: 12 })).toBe(false);
  });

  it("is true once the student has lost their Enrollment", () => {
    expect(isLapsed({ enrollmentId: null })).toBe(true);
  });
});
