import { feedbackSchema, type FeedbackDto } from "@app/shared";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router";
import { SelectField } from "../../components/ui/SelectField";
import { Empty, LoadError, Loading } from "../../components/ui/states";
import { useForm } from "../../hooks/useForm";
import { useUi } from "../../store/ui.store";
import { feedbackService } from "../../services/feedback.service";

export function Support() {
  const qc = useQueryClient();
  const notify = useUi((s) => s.notify);
  const history = useQuery({ queryKey: ["feedback"], queryFn: async () => (await feedbackService.mine()).feedback });
  const [rating, setRating] = useState("");
  const form = useForm({ category: "idea", message: "" }, feedbackSchema, async (data) => {
    await feedbackService.send(data);
    form.reset();
    setRating("");
    notify("Thank you. We got your message.");
    qc.invalidateQueries({ queryKey: ["feedback"] });
  }, (v) => ({ ...v, rating: rating ? Number(rating) : undefined }));
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={form.submit} noValidate className="glass space-y-4 p-6">
        <h2 className="!text-2xl">Tell us</h2>
        <SelectField label="What is it about?" value={form.values.category} onChange={(category) => form.setValues((v) => ({ ...v, category }))} options={[["idea", "An idea"], ["bug", "Something is broken"], ["content", "Information on a page"], ["other", "Something else"]]} />
        <label className="block space-y-1.5"><span className="font-semibold">Your message</span><textarea className="field min-h-32" maxLength={2000} {...form.plain("message")} /></label>
        <SelectField label="How helpful is the site? (optional)" value={rating} onChange={setRating} options={[["", "Skip"], ["5", "Very helpful"], ["4", "Helpful"], ["3", "Okay"], ["2", "Not much"], ["1", "Not at all"]]} />
        {form.message && <p role="alert" className="text-danger">{form.message}</p>}
        <button className="btn btn-primary" disabled={form.busy}>Send</button>
        <p className="text-muted">Common questions are answered in the <Link className="link" to="/faq">FAQ</Link>.</p>
      </form>
      <section>
        <h2 className="mb-3 !text-2xl">Your past messages</h2>
        {history.isError ? <LoadError error={history.error} retry={() => history.refetch()} /> : !history.data ? <Loading /> : !history.data.length ? <Empty>Nothing yet.</Empty> : (
          <ul className="space-y-3">
            {history.data.map((f) => (
              <li key={f.id} className="glass p-4">
                <p className="flex gap-2"><span className="chip capitalize">{f.category}</span><span className="chip">{f.status}</span></p>
                <p className="mt-2 break-words">{f.message}</p>
                <p className="mt-1 text-sm text-muted">{new Date(f.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
