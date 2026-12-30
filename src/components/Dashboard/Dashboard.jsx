import { useEffect, useState } from "react";
import { useApplications } from "../Context/ApplicationContext";
import { useAuth } from "../Context/AuthContext";
import supabase from "../../supabase/supabaseClient";

const statuses = ["Applied", "Interview", "Selected", "Rejected"];
const accentOptions = [
  { id: "indigo", label: "Indigo", color: "#4f46e5" },
  { id: "blue", label: "Blue", color: "#2563eb" },
  { id: "emerald", label: "Emerald", color: "#059669" },
  { id: "rose", label: "Rose", color: "#e11d48" },
];

function Dashboard() {
  const { applications, setApplications, loading } = useApplications();
  const { session } = useAuth();
  const [sortOrder, setSortOrder] = useState("newest");
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [savingAppearance, setSavingAppearance] = useState(false);
  const [appearanceMessage, setAppearanceMessage] = useState("");
  const metadata = session?.user?.user_metadata || {};
  const theme = metadata.appearance_mode === "dark" ? "dark" : "light";
  const accent = accentOptions.some((option) => option.id === metadata.text_accent) ? metadata.text_accent : "indigo";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.accent = accent;
    return () => {
      delete document.documentElement.dataset.theme;
      delete document.documentElement.dataset.accent;
    };
  }, [theme, accent]);

  const saveAppearance = async (nextTheme, nextAccent) => {
    if (!session?.user) return;
    setSavingAppearance(true);
    setAppearanceMessage("");

    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          appearance_mode: nextTheme,
          text_accent: nextAccent,
        },
      });

      if (error) throw error;
      setAppearanceMessage("Appearance saved to your account.");
    } catch (error) {
      console.error("Unable to save appearance preferences:", error.message);
      setAppearanceMessage("Could not save your appearance settings. Please try again.");
    } finally {
      setSavingAppearance(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    const { error } = await supabase.from("applications").update({ status: newStatus }).eq("id", id);
    if (error) { console.error(error.message); return; }
    setApplications((prev) => prev.map((job) => (job.id === id ? { ...job, status: newStatus } : job)));
  };

  const deleteApplication = async (id) => {
    const { error } = await supabase.from("applications").delete().eq("id", id);
    if (error) { console.error(error.message); return; }
    setApplications((prev) => prev.filter((job) => job.id !== id));
  };

  const updateNotes = async (id, newNotes) => {
    const { error } = await supabase.from("applications").update({ notes: newNotes }).eq("id", id);
    if (error) { console.error(error.message); return; }
    setApplications((prev) => prev.map((job) => (job.id === id ? { ...job, notes: newNotes } : job)));
  };

  const updateFollowUpDate = async (id, date) => {
    const { error } = await supabase.from("applications").update({ follow_up_date: date || null }).eq("id", id);
    if (error) { console.error(error.message); return; }
    setApplications((prev) => prev.map((job) => (job.id === id ? { ...job, follow_up_date: date || null } : job)));
  };

  const totalApplications = applications.length;
  const appliedCount = applications.filter((job) => job.status === "Applied").length;
  const interviewCount = applications.filter((job) => job.status === "Interview").length;
  const selectedCount = applications.filter((job) => job.status === "Selected").length;
  const monthBuckets = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));
    return {
      key: `${date.getFullYear()}-${date.getMonth()}`,
      label: new Intl.DateTimeFormat("en", { month: "short" }).format(date),
      count: 0,
    };
  });
  applications.forEach((job) => {
    const createdAt = new Date(job.created_at);
    if (Number.isNaN(createdAt.getTime())) return;
    const bucket = monthBuckets.find(
      (month) => month.key === `${createdAt.getFullYear()}-${createdAt.getMonth()}`
    );
    if (bucket) bucket.count += 1;
  });
  const maxMonthlyApplications = Math.max(1, ...monthBuckets.map((month) => month.count));
  const statusCounts = statuses.map((status) => ({
    status,
    count: applications.filter((job) => (job.status || "Applied") === status).length,
    color: {
      Applied: "bg-indigo-500",
      Interview: "bg-violet-500",
      Selected: "bg-emerald-500",
      Rejected: "bg-rose-400",
    }[status],
  }));
  const filteredApplications = applications
    .filter((job) => {
      const matchesSearch = (job.company || "").toLowerCase().includes(search.toLowerCase()) || (job.title || "").toLowerCase().includes(search.toLowerCase());
      return matchesSearch && (statusFilter === "All" || job.status === statusFilter);
    })
    .sort((a, b) => sortOrder === "newest" ? new Date(b.created_at) - new Date(a.created_at) : new Date(a.created_at) - new Date(b.created_at));

  const today = new Date();
  const todayDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="h-10 w-56 animate-pulse rounded-lg bg-slate-200" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => <div key={item} className="h-32 animate-pulse rounded-2xl bg-slate-100" />)}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-9">
        <p className="mb-2 text-base font-black uppercase tracking-[0.16em] text-indigo-600">Your workspace</p>
        <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">My applications</h1>
        <p className="mt-3 text-lg text-slate-600 sm:text-xl">Your saved applications, progress, and next steps.</p>
      </div>

      <div className="mb-8 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="text-xl font-black text-slate-950">Appearance</h2>
          <p className="mt-1 text-base text-slate-500">Saved to your account and applied across the app.</p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <div className="flex items-center gap-3">
            <span className="text-base font-bold text-slate-600">Light</span>
            <button
              type="button"
              role="switch"
              aria-label="Dark mode"
              aria-checked={theme === "dark"}
              disabled={savingAppearance}
              onClick={() => saveAppearance(theme === "dark" ? "light" : "dark", accent)}
              className={`relative h-7 w-12 rounded-full transition disabled:opacity-60 ${theme === "dark" ? "bg-indigo-600" : "bg-slate-300"}`}
            >
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${theme === "dark" ? "translate-x-6" : "translate-x-1"}`} />
            </button>
            <span className="text-base font-bold text-slate-600">Dark</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-base font-semibold text-slate-500">Text color</span>
            <div className="flex gap-2" role="group" aria-label="Text accent color">
              {accentOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-label={`${option.label} text color`}
                  aria-pressed={accent === option.id}
                  disabled={savingAppearance}
                  onClick={() => saveAppearance(theme, option.id)}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition hover:scale-105 disabled:opacity-60 ${accent === option.id ? "border-slate-900" : "border-transparent"}`}
                  style={{ backgroundColor: option.color }}
                >
                  {accent === option.id && <span className="text-base font-black text-white">Aa</span>}
                </button>
              ))}
            </div>
          </div>
          {appearanceMessage && (
            <p role="status" className={`text-sm font-semibold ${appearanceMessage.startsWith("Could") ? "text-rose-600" : "text-emerald-700"}`}>
              {appearanceMessage}
            </p>
          )}
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7"><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2m-11 3h14l-1 10H6L5 10zm0 0V8h14v2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>
          </div>
          <h2 className="mt-5 text-2xl font-black text-slate-900">No applications yet</h2>
          <p className="mt-2 text-base text-slate-500">Explore jobs and track the roles you are interested in.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {[
              ["Total", totalApplications, "bg-slate-950 text-white"],
              ["Applied", appliedCount, "bg-white text-slate-950 border border-slate-200"],
              ["Interviews", interviewCount, "bg-violet-50 text-violet-800 border border-violet-100"],
              ["Selected", selectedCount, "bg-emerald-50 text-emerald-800 border border-emerald-100"],
            ].map(([label, value, style]) => (
              <div key={label} className={`rounded-2xl p-5 ${style}`}>
                <p className="text-base font-bold opacity-70">{label}</p>
                <p className="mt-2 text-4xl font-black">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="mb-6">
                <h2 className="text-xl font-black text-slate-950">Applications over time</h2>
                <p className="mt-1 text-base text-slate-500">Applications saved in the last six months</p>
              </div>
              <div className="flex h-44 items-end gap-3 sm:gap-5" role="img" aria-label={`Monthly application counts: ${monthBuckets.map((month) => `${month.label} ${month.count}`).join(", ")}`}>
                {monthBuckets.map((month) => (
                  <div key={month.key} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                    <span className="text-sm font-bold text-slate-600">{month.count}</span>
                    <div className="flex h-32 w-full items-end rounded-t-lg bg-slate-100">
                      <div
                        className="w-full rounded-t-lg bg-indigo-500 transition-[height]"
                        style={{ height: `${month.count ? Math.max(8, (month.count / maxMonthlyApplications) * 100) : 0}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-slate-500">{month.label}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="mb-6">
                <h2 className="text-xl font-black text-slate-950">Application pipeline</h2>
                <p className="mt-1 text-base text-slate-500">Current status of your saved applications</p>
              </div>
              <div className="space-y-5">
                {statusCounts.map(({ status, count, color }) => (
                  <div key={status}>
                    <div className="mb-2 flex items-center justify-between text-base">
                      <span className="font-bold text-slate-700">{status}</span>
                      <span className="font-semibold text-slate-500">{count}</span>
                    </div>
                    <div
                      className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                      role="img"
                      aria-label={`${status}: ${count} applications`}
                    >
                      <div className={`h-full rounded-full ${color}`} style={{ width: `${totalApplications ? (count / totalApplications) * 100 : 0}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 sm:flex-row">
            <input type="text" placeholder="Search company or job title" value={search} onChange={(e) => setSearch(e.target.value)} className="h-12 min-w-0 flex-1 rounded-xl border-0 px-3 text-base text-slate-900 outline-none placeholder:text-slate-400" />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-12 rounded-xl border border-slate-200 bg-white px-3 text-base font-semibold text-slate-700">
              <option value="All">All statuses</option>
              {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="h-12 rounded-xl border border-slate-200 bg-white px-3 text-base font-semibold text-slate-700">
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>

          <div className="mt-5 space-y-4">
            {filteredApplications.map((job) => (
              <article key={job.id} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="grid gap-5 lg:grid-cols-[1fr_220px]">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-black text-slate-950">{job.title}</h2>
                        <p className="mt-1 text-lg font-semibold text-slate-600">{job.company}</p>
                        <p className="mt-1 text-base text-slate-500">{job.location || "Location not specified"}</p>
                      </div>
                      <button onClick={() => deleteApplication(job.id)} className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600" aria-label={`Delete ${job.title}`}>
                        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M4 7h16M9 7V4h6v3m-9 0l1 13h10l1-13M10 11v5m4-5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </button>
                    </div>
                    <textarea placeholder="Add notes about this application..." value={job.notes || ""} onChange={(e) => updateNotes(job.id, e.target.value)} className="mt-5 min-h-24 w-full resize-y rounded-xl border border-slate-200 p-3 text-base text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400" />
                  </div>
                  <div className="rounded-xl bg-slate-50 p-4">
                    <label className="text-sm font-black uppercase tracking-wide text-slate-500">Status</label>
                    <select value={job.status || "Applied"} onChange={(e) => updateStatus(job.id, e.target.value)} className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-3 text-base font-bold text-slate-700">
                      {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                    </select>
                    <label className="mt-4 block text-sm font-black uppercase tracking-wide text-slate-500">Follow-up date</label>
                    <input type="date" value={job.follow_up_date || ""} onChange={(e) => updateFollowUpDate(job.id, e.target.value)} className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-slate-700" />
                    {job.follow_up_date && job.follow_up_date < todayDate && <p className="mt-2 text-base font-bold text-red-600">Follow-up overdue</p>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
