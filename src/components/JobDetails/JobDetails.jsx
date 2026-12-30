import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useApplications } from "../Context/ApplicationContext";
import { useAuth } from "../Context/AuthContext";
import supabase from "../../supabase/supabaseClient";

function JobDetails() {
  const { id } = useParams();
  const { applications, setApplications } = useApplications();
  const { session } = useAuth();
  const [job, setJob] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchJobDetails = async () => {
      setFetching(true);
      setError("");
      setJob(null);
      try {
        const { data, error } = await supabase.functions.invoke("search-jobs", {
          body: { action: "details", job_id: id },
        });
        if (error) {
          const responseBody = error.context ? await error.context.clone().text() : error.message;
          throw new Error(responseBody);
        }
        if (data?.error) throw new Error(data.error);
        const details = Array.isArray(data?.data) ? data.data[0] : data?.data?.jobs?.[0] || data?.data;
        if (!details?.job_id) throw new Error("Job details not found.");
        setJob(details);
      } catch (err) {
        setError(err.message || "Unable to load job details.");
      } finally {
        setFetching(false);
      }
    };
    if (id) fetchJobDetails();
  }, [id]);

  const hasApplied = applications.some((application) => String(application.job_id) === String(id));

  const handleApply = async () => {
    if (!session) {
      setMessage("Please login to track this application.");
      return;
    }
    if (hasApplied || !job) return;
    setLoading(true);
    setMessage("");
    try {
      const { data, error } = await supabase
        .from("applications")
        .insert([{
          user_id: session.user.id,
          job_id: String(job.job_id),
          title: job.job_title,
          company: job.employer_name,
          location: [job.job_city, job.job_state, job.job_country].filter(Boolean).join(", "),
          job_type: job.job_employment_type,
          description: job.job_description,
          application_url: job.job_apply_link,
          status: "Applied",
        }])
        .select()
        .single();
      if (error) throw error;
      setApplications((prev) => [data, ...prev]);
      setMessage("Application saved successfully!");
    } catch (err) {
      setMessage(err.message || "Unable to save application.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <div className="h-8 w-32 animate-pulse rounded-lg bg-slate-200" />
        <div className="mt-6 h-56 animate-pulse rounded-3xl bg-slate-100" />
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8">
        <h2 className="text-2xl font-black text-slate-950">Unable to load job</h2>
        <p className="mt-3 text-slate-500">{error}</p>
        <Link to="/jobs" className="mt-6 inline-flex rounded-xl bg-slate-950 px-5 py-3 font-bold text-white">Back to jobs</Link>
      </section>
    );
  }
  if (!job) return <p className="px-5 py-16 text-center text-slate-500">Job not found.</p>;

  const location = [job.job_city, job.job_state, job.job_country].filter(Boolean).join(", ");

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <Link to="/jobs" className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-indigo-600">
        <svg viewBox="0 0 20 20" fill="none" className="mr-2 h-4 w-4"><path d="M16 10H4m5-5-5 5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Back to jobs
      </Link>

      <div className="mt-6 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
              {job.employer_logo ? (
                <img src={job.employer_logo} alt={`${job.employer_name} logo`} className="h-full w-full object-contain p-2"/>
              ) : (
                <span className="text-xl font-black text-slate-700">{job.employer_name?.[0] || "C"}</span>
              )}
            </div>
            <div className="min-w-0">
              <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">{job.job_title}</h1>
              <p className="mt-2 font-bold text-slate-600">{job.employer_name}</p>
              <p className="mt-1 text-sm text-slate-500">{location || "Location not specified"}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {job.job_employment_type && <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-sm font-bold text-indigo-700">{job.job_employment_type}</span>}
            {job.job_is_remote && <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-700">Remote</span>}
            {(job.job_min_salary || job.job_max_salary) && (
              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-700">
                {job.job_min_salary || "Not specified"} - {job.job_max_salary || "Not specified"}{job.job_salary_currency ? ` ${job.job_salary_currency}` : ""}
              </span>
            )}
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_280px]">
          <div>
            <h2 className="text-xl font-black text-slate-950">About the role</h2>
            <p className="mt-4 whitespace-pre-line text-[15px] leading-7 text-slate-600">{job.job_description || "Description not available."}</p>
          </div>

          <aside className="h-fit rounded-2xl bg-slate-950 p-5 text-white lg:sticky lg:top-28">
            <p className="text-sm font-bold text-slate-300">Your next step</p>
            <button onClick={handleApply} disabled={hasApplied || loading} className="mt-4 h-12 w-full rounded-xl bg-white font-black text-slate-950 transition hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-70">
              {loading ? "Saving..." : hasApplied ? "Already tracked" : "Track application"}
            </button>
            {job.job_apply_link && (
              <a href={job.job_apply_link} target="_blank" rel="noopener noreferrer" className="mt-3 flex h-12 items-center justify-center rounded-xl border border-white/20 font-bold text-white transition hover:bg-white/10">
                Apply on website
                <svg viewBox="0 0 20 20" fill="none" className="ml-2 h-4 w-4"><path d="M6 14l8-8m-6 0h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            )}
            {message && <p className="mt-4 text-sm font-semibold leading-5 text-slate-200">{message}</p>}
          </aside>
        </div>
      </div>
    </section>
  );
}

export default JobDetails;
