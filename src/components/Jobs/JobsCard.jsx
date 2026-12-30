
import { Link } from "react-router-dom";

function JobsCard({ job }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/50 sm:p-6">

      <div className="flex items-start gap-4">

        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
          {job.logo ? (
            <img src={job.logo} alt={`${job.company} logo`} className="h-full w-full object-contain p-1"/>
          ) : (
            <span className="text-lg font-black text-slate-700">{job.company?.[0] || "J"}</span>
          )}
        </div>

        <div className="min-w-0">
          <h2 className="text-lg font-black leading-snug text-slate-950">
            {job.title}
          </h2>

          <p className="mt-1 font-semibold text-slate-600">
            {job.company}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {job.location || "Location not specified"}
          </p>
        </div>

      </div>

      <div className="flex flex-wrap gap-3 mt-4 text-sm">

        {job.type && (
          <span className="rounded-full bg-indigo-50 px-3 py-1.5 font-bold text-indigo-700">
            {job.type}
          </span>
        )}

        {job.salary && (
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 font-bold text-emerald-700">
            {job.salary}
          </span>
        )}

      </div>

      <div className="flex gap-4 mt-5">

        <Link
          to={`/jobs/${encodeURIComponent(job.id)}`}
          className="inline-flex items-center rounded-lg px-1 py-2 font-bold text-indigo-600 transition group-hover:text-indigo-800"
        >
          View details
        </Link>

        {job.applyLink && (
          <a
            href={job.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg px-1 py-2 font-bold text-slate-700 hover:text-indigo-700"
          >
            Apply now
            <svg viewBox="0 0 20 20" fill="none" className="ml-1 h-4 w-4"><path d="M6 14l8-8m-6 0h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
        )}

      </div>
    </article>
  );
}

export default JobsCard;
