/** House easing: fast start, long soft landing. Nothing overshoots, nothing bounces. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Shared settings for scroll reveals (whileInView / useInView): once, a little before fully in view. */
export const IN_VIEW = { once: true, margin: "0px 0px -15% 0px" } as const;
