import { Typography, Box } from "@mui/material";

import { NoteProps } from "./types";

import styles from "./Note.module.scss";

export const Note = ({ text, actions }: NoteProps) => {
  return (
    <Box className={styles.root}>
      <Typography className={styles.text}>{text}</Typography>

      <div className={styles.actions}>{actions}</div>
    </Box>
  );
};
