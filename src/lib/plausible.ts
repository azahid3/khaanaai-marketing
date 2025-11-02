import Plausible from "@plausible-analytics/tracker";

type PlausibleTracker = ReturnType<typeof Plausible>;

let tracker: PlausibleTracker | null = null;

/**
 * Initializes Plausible Analytics client-side and enables default tracking.
 * Safe to call multiple times; only the first call has an effect.
 */
export const initPlausible = () => {
  if (tracker || typeof window === "undefined") {
    return;
  }

  const domain =
    import.meta.env.VITE_PLAUSIBLE_DOMAIN || window.location.hostname;

  tracker = Plausible({
    domain,
    trackLocalhost: import.meta.env.DEV,
  });

  console.info("[plausible] initialized with domain:", domain);

  tracker.enableAutoPageviews();
  tracker.enableAutoOutboundTracking();
  tracker.trackPageview();
};

export const trackCustomEvent: PlausibleTracker["trackEvent"] = (...args) => {
  tracker?.trackEvent(...args);
};

export const trackPageview: PlausibleTracker["trackPageview"] = (...args) => {
  tracker?.trackPageview(...args);
};
