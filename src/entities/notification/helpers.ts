export const notifyError = (err: unknown) => {
  console.error(err instanceof Error ? err.message : "Something went wrong");
};
