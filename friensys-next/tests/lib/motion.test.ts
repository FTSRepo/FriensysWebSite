import { describe, it, expect } from "vitest";
import * as motion from "@/lib/motion";

// Components animate from "hidden" to "show"; a missing state leaves content invisible.
describe("motion variants", () => {
  it.each(Object.entries(motion))("%s defines hidden and show", (_name, variants) => {
    expect(variants).toHaveProperty("hidden");
    expect(variants).toHaveProperty("show");
  });
});
