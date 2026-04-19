/**
 * Homepage stats — edit numbers and labels anytime.
 */
export type StatEntry = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export const impactStats: StatEntry[] = [
  { label: "meals & relief items shared (single-day distribution snapshots)", value: 300, suffix: "+" },
  { label: "years of student-led mobilization across NJ", value: 2, suffix: "+" },
  { label: "cities served across our timeline (and growing)", value: 3, suffix: "+" },
  { label: "community partners spotlighted on our journey", value: 4, suffix: "+" },
];
