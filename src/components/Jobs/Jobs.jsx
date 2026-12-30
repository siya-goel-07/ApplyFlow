import JobsCard from './JobsCard'
import { useState } from 'react'
import supabase from '../../supabase/supabaseClient'
function Jobs(){
const [jobs, setJobs] = useState([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState('')
const [query, setQuery] = useState("");

const fetchJobs = async (e) => {
  e.preventDefault();

  if (!query.trim()) {
    setError("Please enter a job title or keyword.");
    return;
  }

  setLoading(true);
  setError("");
  setJobs([]);

  try {
    const { data, error } = await supabase.functions.invoke(
      "search-jobs",
      {
        body: {
          query: query.trim(),
          page: 1,
        },
      }
    );

    if (error) {
      const body = error.context
        ? await error.context.clone().text()
        : "";

      throw new Error(body || error.message);
    }

    if (data?.error) {
      throw new Error(data.error);
    }

    setJobs(data?.data?.jobs || []);

  } catch (err) {
    console.error("Job search failed:", err);
    setError(err.message || "Unable to fetch jobs.");
  } finally {
    setLoading(false);
  }
};

    
    return(
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-9">
          <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-indigo-600">Find your next role</p>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Explore opportunities</h1>
        </div>
      <form onSubmit={fetchJobs} className="mb-10 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row">
        <div className="flex min-w-0 flex-1 items-center px-2">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-slate-400"><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2"/><path d="M16 16l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Job title, skill, or company"
            className="h-12 w-full border-0 bg-transparent px-3 text-slate-900 outline-none placeholder:text-slate-400"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="h-12 rounded-xl bg-slate-950 px-6 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Searching..." : "Search jobs"}
        </button>
      </form>

{error && (
  <div className="mb-6 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>
)}

{loading && (
  <div className="grid gap-4 md:grid-cols-2">
    {[1,2,3,4].map((item) => <div key={item} className="h-52 animate-pulse rounded-2xl border border-slate-100 bg-white" />)}
  </div>
)}

{!loading && jobs.length === 0 && !error && (
  <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7"><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2m-11 3h14l-1 10H6L5 10zm0 0V8h14v2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>
    </div>
    <h2 className="mt-5 text-xl font-black text-slate-900">Ready to find your next opportunity?</h2>
    <p className="mt-2 text-slate-500">Try a role, skill, or company name above.</p>
  </div>
)}
{jobs.length > 0 && (
  <div className="mb-5 flex items-center justify-between">
    <p className="font-bold text-slate-800">{jobs.length} opportunities found</p>
  </div>
)}
<div className="grid gap-4 md:grid-cols-2">

  {jobs.map((job) => (
    <JobsCard
      key={job.job_id}
      job={{
        id: job.job_id,
        title: job.job_title,
        company: job.employer_name,
        location: [
          job.job_city,
          job.job_country
        ].filter(Boolean).join(", "),
        type: job.job_employment_type,
        salary: job.job_min_salary,
        applyLink: job.job_apply_link,
        logo: job.employer_logo
      }}
    />
  ))}

</div>
        </section>
    )
}

export default Jobs;
