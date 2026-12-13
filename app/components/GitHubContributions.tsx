import * as Sentry from "@sentry/nextjs";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import * as stylex from "@stylexjs/stylex";
import {
  GITHUB_PROFILE_URL,
  getHourlyContributions,
  type ContributionDay,
  type ContributionWeek,
} from "@/app/utils/github";
import { withNewTabHint } from "@/app/utils/a11y";

const CELL_SIZE = 9;
const CELL_GAP = 2;
const CELL_RADIUS = 1.5;
const CELL_STEP = CELL_SIZE + CELL_GAP;
const DAYS_PER_WEEK = 7;

const BORDER_WIDTH = 1;
const BORDER_INSET = BORDER_WIDTH / 2;

function parseDate(date: string) {
  return new Date(`${date}T00:00:00Z`);
}

function formatDayTitle(day: ContributionDay) {
  const label = day.count === 1 ? "contribution" : "contributions";
  return `${day.count === 0 ? "No" : day.count} ${label} on ${day.date}`;
}

export async function GitHubContributions() {
  let weeks: ContributionWeek[] = [];
  try {
    weeks = await getHourlyContributions();
  } catch (error) {
    Sentry.captureException(error);

    // Throwing keeps the last good page; the build and dev have none, so render without the graph
    if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) {
      throw error;
    }
  }

  if (!weeks.length) {
    return null;
  }

  const width = weeks.length * CELL_STEP - CELL_GAP;
  const height = DAYS_PER_WEEK * CELL_STEP - CELL_GAP;

  return (
    <div {...stylex.props(styles.container)}>
      <a
        href={GITHUB_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={withNewTabHint("Nathan's GitHub contributions over the past year")}
        {...stylex.props(styles.link)}
      >
        <svg aria-hidden="true" focusable="false" viewBox={`0 0 ${width} ${height}`} {...stylex.props(styles.graph)}>
          {weeks.map((week, weekIndex) =>
            week.days.map((day) => (
              <rect
                key={day.date}
                x={weekIndex * CELL_STEP + BORDER_INSET}
                y={parseDate(day.date).getUTCDay() * CELL_STEP + BORDER_INSET}
                width={CELL_SIZE - BORDER_WIDTH}
                height={CELL_SIZE - BORDER_WIDTH}
                rx={CELL_RADIUS - BORDER_INSET}
                strokeWidth={BORDER_WIDTH}
                {...stylex.props(styles.cell, levelStyles[day.level])}
              >
                <title>{formatDayTitle(day)}</title>
              </rect>
            )),
          )}
        </svg>
      </a>
    </div>
  );
}

const styles = stylex.create({
  cell: {
    stroke: "var(--contribution-border)",
  },
  container: {
    marginTop: "2.5rem",
  },
  graph: {
    display: "block",
    height: "auto",
    width: "100%",
  },
  link: {
    display: "block",
    width: "100%",
  },
});

const levelStyles = stylex.create({
  0: { fill: "var(--contribution-0)" },
  1: { fill: "var(--contribution-1)" },
  2: { fill: "var(--contribution-2)" },
  3: { fill: "var(--contribution-3)" },
  4: { fill: "var(--contribution-4)" },
});
