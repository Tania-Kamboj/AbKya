export const passwordResetEmail = (link: string) => ({
  subject: "Reset your AbKya password",
  text: `Open this link to set a new password. It works once and expires in 30 minutes.\n\n${link}\n\nIf you did not ask for this, you can ignore this email.`,
});
