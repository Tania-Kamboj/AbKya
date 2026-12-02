export const feedbackEmail = (
  student: { name: string; email: string },
  feedback: { category: string; message: string; rating?: number },
) => ({
  subject: `Feedback (${feedback.category}) from ${student.name}`,
  text: `From: ${student.name} <${student.email}>\nRating: ${feedback.rating ?? "not given"}\n\n${feedback.message}`,
  replyTo: student.email,
});
