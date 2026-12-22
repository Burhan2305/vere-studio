"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Lets a visitor switch the animation layer on or off; the boot script in the layout reads the choice. */
export function MotionToggle() {
  const on = useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("motion"),
    () => false,
  );

  function toggle() {
    const url = new URL(location.href);
    url.searchParams.set("motion", on ? "off" : "on");
    location.assign(url.toString());
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      className="eyebrow -my-2 inline-flex min-h-11 items-center gap-2 text-[0.6875rem]"
    >
      <span aria-hidden="true" className={on ? "size-2 rounded-full bg-bronze" : "size-2 rounded-full border border-taupe"} />
      Animations: {on ? "On" : "Off"}
    </button>
  );
}
