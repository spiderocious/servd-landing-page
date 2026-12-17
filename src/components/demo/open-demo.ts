export const DEMO_EVENT = "servd:open-demo";

/** Opens the booking popup from anywhere on the page. */
export const openDemo = () => window.dispatchEvent(new Event(DEMO_EVENT));
