import React from 'react';
import { JobApplication, Resume } from '../types';
import { 
  Briefcase, 
  Calendar, 
  TrendingUp, 
  CheckCircle, 
  XCircle, 
  FileText, 
  Plus, 
  ArrowRight, 
  Sparkles,
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { getScoreColor } from '../utils/helpers';

interface DashboardProps {
  jobs: JobApplication[];
  resumes: Resume[];
  onNavigate: (view: string) => void;
  onAddJobClick: () => void;
}

export function Dashboard({ jobs, resumes, onNavigate, onAddJobClick }: DashboardProps) {
  // Compute greeting
  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return 'Good morning';
    if (hr < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Stats computation
  const totalApps = jobs.length;
  const interviews = jobs.filter(j => j.status === 'Interview').length;
  const offers = jobs.filter(j => j.status === 'Offer').length;
  const rejections = jobs.filter(j => j.status === 'Rejected').length;

  // Best resume score
  const bestResume = resumes.length > 0 
    ? [...resumes].sort((a, b) => b.analysis.score - a.analysis.score)[0] 
    : null;
  const resumeScore = bestResume ? bestResume.analysis.score : 0;

  // Recent 3 applications
  const recentJobs = [...jobs]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  // Status colors helper
  const statusBadges: Record<string, string> = {
    Applied: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/50',
    Interview: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/50',
    Offer: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/50',
    Rejected: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/50',
  };

  // Chart data calculations
  const appliedCount = jobs.filter(j => j.status === 'Applied').length;
  const maxVal = Math.max(appliedCount, interviews, offers, rejections, 1);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Welcome Block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 p-6 md:p-8 rounded-2xl shadow-sm relative overflow-hidden">
        {/* Decorative background grid pattern */}
        <div className="absolute inset-0 opacity-10 grid-bg" />
        <div className="absolute -right-20 -top-20 w-60 h-60 rounded-full bg-indigo-500/10 dark:bg-indigo-500/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-1.5">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {getGreeting()}, Career Candidate!
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base">
            Here's an overview of your career opportunities, resumes, and interview funnel metrics.
          </p>
        </div>

        <div className="relative z-10 flex gap-3">
          <button
            onClick={onAddJobClick}
            className="flex items-center gap-2 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white rounded-xl font-medium text-sm transition shadow-sm hover:shadow cursor-pointer"
          >
            <Plus className="w-4.5 h-4.5" />
            <span>Track Application</span>
          </button>
          <button
            onClick={() => onNavigate('analyzer')}
            className="flex items-center gap-2 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-sm transition cursor-pointer"
          >
            <FileText className="w-4.5 h-4.5" />
            <span>Analyze Resume</span>
          </button>
        </div>
      </div>

      {/* Main Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Total Applications Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Tracked</span>
            <div className="p-2 bg-blue-50 dark:bg-blue-950/30 rounded-xl text-blue-600 dark:text-blue-400">
              <Briefcase className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{totalApps}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Active roles logged</p>
          </div>
        </div>

        {/* Interviews Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Interviews</span>
            <div className="p-2 bg-amber-50 dark:bg-amber-950/30 rounded-xl text-amber-600 dark:text-amber-400">
              <Calendar className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{interviews}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {totalApps > 0 ? `${Math.round((interviews/totalApps)*100)}%` : '0%'} conversation rate
            </p>
          </div>
        </div>

        {/* Offers Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Offers Recieved</span>
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl text-emerald-600 dark:text-emerald-400">
              <CheckCircle className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{offers}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Awaiting decision</p>
          </div>
        </div>

        {/* Rejections Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Rejections</span>
            <div className="p-2 bg-rose-50 dark:bg-rose-950/30 rounded-xl text-rose-600 dark:text-rose-400">
              <XCircle className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{rejections}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Keep pushing forward</p>
          </div>
        </div>

        {/* Resume Benchmark Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col justify-between col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">ATS Score</span>
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl text-indigo-600 dark:text-indigo-400">
              <TrendingUp className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="mt-4">
            {bestResume ? (
              <div className="flex items-baseline gap-2">
                <h3 className={`text-3xl font-bold tracking-tight ${getScoreColor(resumeScore).text}`}>
                  {resumeScore}%
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">High</span>
              </div>
            ) : (
              <h3 className="text-sm font-semibold text-slate-400 mt-2">No reports yet</h3>
            )}
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {bestResume ? 'Top evaluated file' : 'Upload PDF to analyze'}
            </p>
          </div>
        </div>

      </div>

      {/* Main Grid: Data visualizations, lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Recent Applications */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="space-y-0.5">
                <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">Recent Job Postings</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Most recent applications in your tracking pipeline</p>
              </div>
              <button
                onClick={() => onNavigate('tracker')}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>View all pipeline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {recentJobs.length > 0 ? (
              <div className="space-y-3">
                {recentJobs.map((job) => (
                  <div 
                    key={job.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 hover:border-slate-200 dark:hover:border-slate-700 transition"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm md:text-base">
                          {job.title}
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-500">•</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {job.company}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span>Date Applied: {job.date}</span>
                        {job.location && (
                          <>
                            <span>•</span>
                            <span>{job.location}</span>
                          </>
                        )}
                        {job.type && (
                          <>
                            <span>•</span>
                            <span className="font-medium text-slate-600 dark:text-slate-300">{job.type}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${statusBadges[job.status]}`}>
                        {job.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
                <Briefcase className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">No applications tracked yet</p>
                <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                  Add jobs you've applied to, upcoming interviews, or offers to monitor your process.
                </p>
                <button
                  onClick={onAddJobClick}
                  className="mt-4 px-3.5 py-1.5 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold rounded-lg transition shadow-sm cursor-pointer"
                >
                  Create Application entry
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Visual Funnel & Top Resume Insights */}
        <div className="space-y-6">
          
          {/* SVG Pipeline Chart */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
            <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white uppercase tracking-wider mb-6">
              Pipeline Funnel Distribution
            </h2>
            
            {totalApps > 0 ? (
              <div className="space-y-4">
                {/* Visual Horizontal Funnel Bars */}
                {[
                  { name: 'Applied', count: appliedCount, color: 'bg-blue-500' },
                  { name: 'Interviews', count: interviews, color: 'bg-amber-500' },
                  { name: 'Offers Recieved', count: offers, color: 'bg-emerald-500' },
                  { name: 'Rejections', count: rejections, color: 'bg-rose-500' },
                ].map((item, idx) => {
                  const widthPct = totalApps > 0 ? (item.count / maxVal) * 100 : 0;
                  return (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-slate-600 dark:text-slate-400">{item.name}</span>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-slate-900 dark:text-white">{item.count}</span>
                          <span className="text-slate-400">({Math.round((item.count / totalApps) * 100)}%)</span>
                        </div>
                      </div>
                      <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${widthPct}%` }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                          className={`h-full ${item.color} rounded-full`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-xs text-slate-400 dark:text-slate-500">Pipeline distribution appears after you log job positions.</p>
              </div>
            )}
          </div>

          {/* AI Advisor Block */}
          <div className="bg-gradient-to-br from-indigo-50 to-sky-50 dark:from-slate-950/40 dark:to-indigo-950/20 p-6 rounded-2xl border border-indigo-100/50 dark:border-indigo-950/50 shadow-sm relative overflow-hidden">
            <Sparkles className="absolute -right-2 -top-2 w-16 h-16 text-indigo-200/30 dark:text-indigo-800/20 rotate-12 pointer-events-none" />
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                AI Coach Next Steps
              </span>
            </div>

            {bestResume ? (
              <div className="space-y-4">
                <div className="p-3 bg-white/70 dark:bg-slate-900/60 rounded-xl border border-indigo-200/30 dark:border-indigo-900/40 text-xs text-slate-700 dark:text-slate-300">
                  <span className="font-bold">ATS Critique Highlights:</span>
                  <p className="mt-1 line-clamp-3 italic">"{bestResume.analysis.summary}"</p>
                </div>
                
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-indigo-800 dark:text-indigo-400">Top Optimization Tasks:</span>
                  <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400 list-inside list-disc">
                    {bestResume.analysis.suggestions.slice(0, 2).map((sug, idx) => (
                      <li key={idx} className="truncate">{sug}</li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onNavigate('analyzer')}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition cursor-pointer"
                >
                  View Complete Score Report
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Analyze your resume structure to receive customized job-hunting tips, resume score enhancements, and keywords list.
                </p>
                <button
                  onClick={() => onNavigate('analyzer')}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 rounded-lg text-xs font-semibold transition cursor-pointer"
                >
                  Upload Resume Document
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
