export const DEMO_EVENT = "servd:open-demo";

export type DemoEventDetail = { plan?: string };

/** Opens the booking popup from anywhere on the page. `plan` preselects a plan, e.g. "pro". */
export const openDemo = (detail: DemoEventDetail = {}) =>
  window.dispatchEvent(new CustomEvent<DemoEventDetail>(DEMO_EVENT, { detail }));
