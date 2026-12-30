import { Link } from "react-router-dom";
import { useApplications } from "../Context/ApplicationContext";
import { useAuth } from "../Context/AuthContext";
import supabase from "../../supabase/supabaseClient";
function Home(){
  const { applications, setApplications, loading } = useApplications();
    return(
        <section className="relative overflow-hidden">
          <div className="absolute left-[8%] top-20 h-72 w-72 rounded-full bg-violet-100/70 blur-3xl" />
          <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
            <div className="relative">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-2 text-sm font-bold text-indigo-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Your career, all in one place
              </div>
              <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                Turn job hunting into <span className="text-indigo-600">real progress.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                Search opportunities, track every application, and stay on top of interviews without losing momentum.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link to="/jobs" className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-6 py-4 font-bold text-white shadow-lg shadow-slate-950/10 transition hover:-translate-y-0.5 hover:bg-indigo-700">
                  Explore jobs
                  <svg viewBox="0 0 20 20" fill="none" className="ml-2 h-5 w-5"><path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
                <Link to="/dashboard" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-800 shadow-sm transition hover:border-slate-300 hover:bg-slate-50">
                  View dashboard
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-indigo-100/80 to-violet-50/30 blur-sm" />
              <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-[0_24px_80px_rgba(51,65,85,0.14)] sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Application overview</p>
                    <p className="mt-1 text-2xl font-black text-slate-950">This month</p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6"><path d="M4 19V9m5 10V5m5 14v-7m5 7V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 py-6">
                  {[[applications.filter((job) => job.status === "Applied").length,"Applied","bg-indigo-50 text-indigo-700"],[applications.filter((job) => job.status === "Interview").length,"Interviews","bg-violet-50 text-violet-700"],[applications.filter((job) => job.status === "Selected").length,"Offers","bg-emerald-50 text-emerald-700"]].map(([value,label,color]) =>
                    <div key={label} className={`${color} rounded-2xl p-4 text-center`}>
                      <p className="text-2xl font-black">{value}</p>
                      <p className="mt-1 text-xs font-bold">{label}</p>
                    </div>
                  )}
                </div>
                <div className="space-y-3">
                  {applications.map((job,index) =>
                    <div key={job.job_id} className="flex items-center rounded-2xl border border-slate-100 p-3.5">
                      <div className={`flex h-20 w-30 px-5 items-center justify-center  rounded-xl font-black ${index === 0 ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700"}`}>{job.company}</div>
                      <div className="ml-3 min-w-0 flex-1">
                        <p className="truncate font-bold text-slate-900">{job.role}</p>
                        <p className="mt-0.5 text-sm text-slate-500">{job.company}</p>
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">{job.status}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
    )
}

export default Home;