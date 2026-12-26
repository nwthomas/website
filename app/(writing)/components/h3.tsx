import * as stylex from "@stylexjs/stylex";

import { HeadingLevel } from "@/app/(writing)/utils/types";
import type { ReactNode } from "react";
import { getHeading } from "@/app/(writing)/utils/heading";
import { sharedStyles } from "@/app/styles";

export function H3({ children }: { children: ReactNode }) {
  return (
    <div {...stylex.props(styles.wrapper)}>
      <div {...stylex.props(sharedStyles.pageSection)}>{getHeading(children, HeadingLevel.H3)}</div>
    </div>
  );
}

const styles = stylex.create({
  wrapper: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "1.25rem",
    width: "100%",
  },
});
