export const contactEmail = (message: { name: string; email: string; subject: string; message: string }) => ({
  subject: `Contact form: ${message.subject}`,
  text: `From: ${message.name} <${message.email}>\n\n${message.message}`,
  replyTo: message.email,
});
