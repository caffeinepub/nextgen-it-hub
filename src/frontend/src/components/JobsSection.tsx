import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Briefcase,
  Calendar,
  Clock,
  ExternalLink,
  IndianRupee,
  MapPin,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useGetAllJobs } from "../hooks/useQueries";
import { JobSector } from "../types/appTypes";
import type { Job } from "../types/appTypes";
import {
  formatDateIndia,
  formatDeadlineRelative,
  formatSalary,
  nsToDate,
} from "../utils/formatters";

const SECTOR_TABS = [
  { label: "All Jobs", value: "all" },
  { label: "Government", value: JobSector.government },
  { label: "Private Sector", value: JobSector.privateSector },
];

const JOB_TABS = [
  { id: "about", label: "About" },
  { id: "admission", label: "Admission" },
  { id: "admitCard", label: "Admit Card" },
  { id: "jobCard", label: "Job Card" },
  { id: "ebooksLink", label: "Ebooks Link" },
  { id: "workFromHome", label: "Work from Home" },
  { id: "onlineJobFinder", label: "Online Job Finder" },
  { id: "scholarship", label: "Scholarship" },
  { id: "jobUpload", label: "Job Upload" },
] as const;

type JobTabId = (typeof JOB_TABS)[number]["id"];

interface JobTabContents {
  about: string;
  admission: string;
  admitCard: string;
  jobCard: string;
  ebooksLink: string;
  workFromHome: string;
  onlineJobFinder: string;
  scholarship: string;
  jobUpload: string;
}

function getJobTabContents(jobId: string): JobTabContents {
  try {
    const saved = localStorage.getItem(`jobTabContents_${jobId}`);
    if (saved) return JSON.parse(saved) as JobTabContents;
  } catch {
    /* ignore */
  }
  return {
    about: "",
    admission: "",
    admitCard: "",
    jobCard: "",
    ebooksLink: "",
    workFromHome: "",
    onlineJobFinder: "",
    scholarship: "",
    jobUpload: "",
  };
}

interface JobsSectionProps {
  initialSector?: string;
}

interface JobPopupProps {
  job: Job;
  onClose: () => void;
}

function JobPopup({ job, onClose }: JobPopupProps) {
  const [activeTab, setActiveTab] = useState<JobTabId>("about");
  const tabContents = getJobTabContents(job.id.toString());

  const defaultAbout = [
    job.description && `📋 **Description:** ${job.description}`,
    job.eligibility && `🎓 **Eligibility:** ${job.eligibility}`,
    job.location && `📍 **Location:** ${job.location}`,
    job.applyLink && `🔗 **Apply Link:** ${job.applyLink}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  const getContent = (tabId: JobTabId): string => {
    const val = tabContents[tabId];
    if (val?.trim()) return val;
    if (tabId === "about")
      return defaultAbout || "No information available yet.";
    return "Content not yet added. Admin can update this section from the Admin Panel → Jobs tab.";
  };

  return (
    <AnimatePresence>
      <motion.div
        key="job-popup-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}
        onClick={onClose}
      >
        <motion.div
          key="job-popup-content"
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.22 }}
          data-ocid="jobs.popup"
          className="w-full max-w-[680px] rounded-2xl overflow-hidden flex flex-col"
          style={{
            background: "#fff",
            maxHeight: "90vh",
            boxShadow: "0 24px 64px rgba(0,0,0,0.25)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Hero Header */}
          <div
            className="relative px-5 pt-5 pb-4"
            style={{
              background: "linear-gradient(135deg, #0B1F2E 0%, #1a3a52 100%)",
            }}
          >
            <button
              type="button"
              data-ocid="jobs.popup.close.button"
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
              style={{ background: "rgba(255,255,255,0.1)", color: "#C7D2E0" }}
            >
              <X size={14} />
            </button>

            {/* Sector Badge */}
            <div className="mb-2">
              <span
                className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider"
                style={{
                  background:
                    job.sector === JobSector.government
                      ? "rgba(31,182,178,0.2)"
                      : "rgba(99,102,241,0.2)",
                  color:
                    job.sector === JobSector.government ? "#1FB6B2" : "#A5B4FC",
                  border:
                    job.sector === JobSector.government
                      ? "1px solid rgba(31,182,178,0.4)"
                      : "1px solid rgba(99,102,241,0.4)",
                }}
              >
                {job.sector === JobSector.government
                  ? "🏛️ Government Job"
                  : "🏢 Private Sector"}
              </span>
            </div>

            {/* Job Name Hero */}
            <h2
              className="font-bold text-xl sm:text-2xl leading-tight mb-1 pr-8"
              style={{
                color: "#D4AF37",
                textShadow: "0 0 30px rgba(212,175,55,0.25)",
              }}
            >
              {job.title}
            </h2>
            <p className="text-sm font-medium" style={{ color: "#1FB6B2" }}>
              {job.organization}
            </p>

            {/* Quick Info Pills */}
            <div className="flex flex-wrap gap-2 mt-3">
              {[
                {
                  icon: MapPin,
                  label: job.location,
                  show: !!job.location,
                },
                {
                  icon: IndianRupee,
                  label: formatSalary(job.salary),
                  show: Number(job.salary) > 0,
                },
                {
                  icon: Calendar,
                  label: `Deadline: ${formatDeadlineRelative(job.applicationDeadline)}`,
                  show: true,
                },
                {
                  icon: Clock,
                  label: `Posted: ${formatDateIndia(nsToDate(job.postedDate))}`,
                  show: true,
                },
              ]
                .filter((p) => p.show)
                .map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      color: "#C7D2E0",
                    }}
                  >
                    <Icon size={10} style={{ color: "#1FB6B2" }} />
                    {label}
                  </div>
                ))}
            </div>
          </div>

          {/* 9 Navigation Tabs */}
          <div
            className="flex overflow-x-auto border-b flex-shrink-0"
            style={{ background: "#F7F9FC", borderColor: "#E6ECF2" }}
            data-ocid="jobs.popup.tabs"
          >
            {JOB_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                data-ocid={`jobs.popup.tab.${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className="flex-shrink-0 px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-all border-b-2"
                style={{
                  color: activeTab === tab.id ? "#1FB6B2" : "#5B6776",
                  borderBottomColor:
                    activeTab === tab.id ? "#1FB6B2" : "transparent",
                  background:
                    activeTab === tab.id
                      ? "rgba(31,182,178,0.06)"
                      : "transparent",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-5" style={{ minHeight: 0 }}>
            <div
              className="text-sm leading-relaxed whitespace-pre-wrap"
              style={{ color: "#374151" }}
            >
              {getContent(activeTab)}
            </div>
          </div>

          {/* Apply Button Footer */}
          <div
            className="px-5 py-4 border-t flex items-center gap-3"
            style={{ borderColor: "#E6ECF2", background: "#FAFBFC" }}
          >
            <Button
              data-ocid="jobs.popup.apply.button"
              className="flex-1 gap-2 rounded-full font-semibold"
              style={{ background: "#1FB6B2", color: "#fff" }}
              onClick={() =>
                job.applyLink && window.open(job.applyLink, "_blank")
              }
            >
              <ExternalLink size={14} />
              Apply Now
            </Button>
            <Button
              data-ocid="jobs.popup.close_footer.button"
              variant="outline"
              className="rounded-full"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function JobsSection({ initialSector }: JobsSectionProps) {
  const [activeSector, setActiveSector] = useState<string>(
    initialSector ?? "all",
  );
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const { data: jobs, isLoading } = useGetAllJobs();

  // Read hero from localStorage
  const heroTitle =
    (typeof window !== "undefined" &&
      localStorage.getItem("siteJobsHeroTitle")) ||
    "Job Portal";
  const heroSubtitle =
    (typeof window !== "undefined" &&
      localStorage.getItem("siteJobsHeroSubtitle")) ||
    "Latest government and private sector job notifications from across India.";

  useEffect(() => {
    if (initialSector !== undefined) {
      setActiveSector(initialSector);
    }
  }, [initialSector]);

  const filtered =
    jobs?.filter((j) => {
      if (activeSector === "all") return true;
      if (activeSector === "featured" || activeSector === "urgent") return true;
      return j.sector === activeSector;
    }) ?? [];

  return (
    <section id="jobs" className="py-20" style={{ background: "#F7F9FC" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
            style={{ color: "#1FB6B2", background: "rgba(31,182,178,0.1)" }}
          >
            Career Opportunities
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold"
            style={{ color: "#0B1F2E" }}
          >
            {heroTitle}
          </h2>
          <p
            className="mt-3 max-w-xl mx-auto text-base"
            style={{ color: "#5B6776" }}
          >
            {heroSubtitle}
          </p>
        </div>

        {/* Sector Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-8 justify-center"
          data-ocid="jobs.filter.tab"
        >
          {SECTOR_TABS.map((tab) => (
            <button
              type="button"
              key={tab.value}
              data-ocid={`jobs.${tab.value}.tab`}
              onClick={() => setActiveSector(tab.value)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                background: activeSector === tab.value ? "#1FB6B2" : "#EFF4F9",
                color: activeSector === tab.value ? "#fff" : "#5B6776",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Job Cards */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton
                key={`skeleton-${String(i)}`}
                className="h-52 rounded-2xl"
                data-ocid="jobs.loading_state"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((job, i) => (
              <motion.div
                key={job.id.toString()}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                data-ocid={`jobs.item.${i + 1}`}
                className="bg-white rounded-2xl border shadow-card hover:shadow-card-hover transition-all p-5 flex flex-col gap-3"
                style={{ borderColor: "#E6ECF2" }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Badge
                      className="text-[10px] mb-2"
                      style={{
                        background:
                          job.sector === JobSector.government
                            ? "rgba(31,182,178,0.12)"
                            : "rgba(99,102,241,0.12)",
                        color:
                          job.sector === JobSector.government
                            ? "#0D9488"
                            : "#4F46E5",
                        border: "none",
                      }}
                    >
                      {job.sector === JobSector.government
                        ? "Government"
                        : "Private Sector"}
                    </Badge>
                    <h3
                      className="font-semibold text-sm leading-snug"
                      style={{ color: "#0B1F2E" }}
                    >
                      {job.title}
                    </h3>
                  </div>
                </div>

                <div
                  className="text-sm font-medium"
                  style={{ color: "#1FB6B2" }}
                >
                  {job.organization}
                </div>

                <div className="flex flex-col gap-1.5">
                  <div
                    className="flex items-center gap-1.5 text-xs"
                    style={{ color: "#5B6776" }}
                  >
                    <MapPin size={12} style={{ color: "#1FB6B2" }} />
                    {job.location}
                  </div>
                  <div
                    className="flex items-center gap-1.5 text-xs"
                    style={{ color: "#5B6776" }}
                  >
                    <IndianRupee size={12} style={{ color: "#1FB6B2" }} />
                    {formatSalary(job.salary)}
                  </div>
                  <div
                    className="flex items-center gap-1.5 text-xs"
                    style={{ color: "#5B6776" }}
                  >
                    <Calendar size={12} style={{ color: "#1FB6B2" }} />
                    Deadline: {formatDeadlineRelative(job.applicationDeadline)}
                  </div>
                </div>

                <Button
                  data-ocid={`jobs.view_details.${i + 1}.button`}
                  size="sm"
                  variant="outline"
                  className="mt-auto text-xs rounded-full gap-1.5"
                  style={{ borderColor: "#1FB6B2", color: "#1FB6B2" }}
                  onClick={() => setSelectedJob(job)}
                >
                  <Briefcase size={12} />
                  View Details
                </Button>
              </motion.div>
            ))}
          </div>
        )}

        {filtered.length === 0 && !isLoading && (
          <div
            data-ocid="jobs.empty_state"
            className="text-center py-16 rounded-2xl"
            style={{ background: "white" }}
          >
            <Briefcase
              size={40}
              className="mx-auto mb-3"
              style={{ color: "#C7D2E0" }}
            />
            <p style={{ color: "#5B6776" }}>
              No job listings in this sector yet.
            </p>
          </div>
        )}
      </div>

      {/* Job Popup */}
      {selectedJob && (
        <JobPopup job={selectedJob} onClose={() => setSelectedJob(null)} />
      )}
    </section>
  );
}
