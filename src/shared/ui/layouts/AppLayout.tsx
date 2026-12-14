import { Container } from "@mui/material";

import styles from "./AppLayout.module.scss";
import { AppLayoutProps } from "./types";

export const AppLayout: React.FC<AppLayoutProps> = ({ header, children }) => {
  return (
    <>
      {header}
      <Container classes={{ root: styles.root }}>{children}</Container>
    </>
  );
};
