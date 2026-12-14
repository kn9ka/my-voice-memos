import { Container } from "@mui/material";

import { AppLayoutProps } from "./types";

import styles from "./AppLayout.module.scss";

export const AppLayout: React.FC<AppLayoutProps> = ({ header, children }) => {
  return (
    <>
      {header}
      <Container classes={{ root: styles.root }}>{children}</Container>
    </>
  );
};
