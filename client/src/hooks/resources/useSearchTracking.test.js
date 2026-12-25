/** @vitest-environment jsdom */
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { trackSearch } from "@/lib/services/index.js";
import useSearchTracking, { TRACK_DELAY } from "./useSearchTracking.js";

vi.mock("@/lib/services/index.js", () => ({ trackSearch: vi.fn() }));

const IDLE = { search: "", searchTerm: "", enabled: true, resultsCount: 0 };
const TYPED = { search: "react", searchTerm: "react", enabled: true, resultsCount: 4 };

const setup = (initial = IDLE) =>
  renderHook((props) => useSearchTracking(props), { initialProps: initial });

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("useSearchTracking", () => {
  it("tracks a settled search once the delay passes, with the result count", () => {
    const { rerender } = setup();
    rerender(TYPED);

    vi.advanceTimersByTime(TRACK_DELAY - 1);
    expect(trackSearch).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(trackSearch).toHaveBeenCalledExactlyOnceWith("react", 4);
  });

  it("ignores terms shorter than three characters", () => {
    const { rerender } = setup();
    rerender({ ...TYPED, search: "re", searchTerm: "re" });
    vi.advanceTimersByTime(TRACK_DELAY * 2);
    expect(trackSearch).not.toHaveBeenCalled();
  });

  it("waits while the user is still typing", () => {
    const { rerender } = setup();
    rerender({ ...TYPED, searchTerm: "reactjs" });
    vi.advanceTimersByTime(TRACK_DELAY * 2);
    expect(trackSearch).not.toHaveBeenCalled();
  });

  it("waits until the list is usable", () => {
    const { rerender } = setup();
    rerender({ ...TYPED, enabled: false });
    vi.advanceTimersByTime(TRACK_DELAY * 2);
    expect(trackSearch).not.toHaveBeenCalled();

    rerender(TYPED);
    vi.advanceTimersByTime(TRACK_DELAY);
    expect(trackSearch).toHaveBeenCalledTimes(1);
  });

  it("does not track the same term twice", () => {
    const { rerender } = setup();
    rerender(TYPED);
    vi.advanceTimersByTime(TRACK_DELAY);

    rerender({ ...TYPED, resultsCount: 9 });
    vi.advanceTimersByTime(TRACK_DELAY * 2);
    expect(trackSearch).toHaveBeenCalledTimes(1);
  });

  it("counts the same term again after the box is cleared", () => {
    const { rerender } = setup();
    rerender(TYPED);
    vi.advanceTimersByTime(TRACK_DELAY);

    rerender(IDLE);
    rerender(TYPED);
    vi.advanceTimersByTime(TRACK_DELAY);
    expect(trackSearch).toHaveBeenCalledTimes(2);
  });

  it("does not log a term that arrived from the URL", () => {
    setup(TYPED);
    vi.advanceTimersByTime(TRACK_DELAY * 5);
    expect(trackSearch).not.toHaveBeenCalled();
  });

  it("restarts the wait and reports the latest count if results change mid-wait", () => {
    const { rerender } = setup();
    rerender(TYPED);
    vi.advanceTimersByTime(TRACK_DELAY - 200);

    rerender({ ...TYPED, resultsCount: 7 });
    vi.advanceTimersByTime(TRACK_DELAY - 1);
    expect(trackSearch).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(trackSearch).toHaveBeenCalledExactlyOnceWith("react", 7);
  });
});
