import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Briefcase,
  Calendar,
  Clock,
  ExternalLink,
  IndianRupee,
  MapPin,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { JobSector } from "../backend";
import type { Job } from "../backend";
import { useGetAllJobs } from "../hooks/useQueries";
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

interface JobsSectionProps {
  initialSector?: string;
}

export default function JobsSection({ initialSector }: JobsSectionProps) {
  const [activeSector, setActiveSector] = useState<string>(
    initialSector ?? "all",
  );
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const { data: jobs, isLoading } = useGetAllJobs();

  // Sync when parent changes the sector (via sub-nav)
  useEffect(() => {
    if (initialSector !== undefined) {
      setActiveSector(initialSector);
    }
  }, [initialSector]);

  const filtered =
    jobs?.filter((j) => {
      if (activeSector === "all") return true;
      // Handle custom tabs that don't map to sector: featured, urgent
      if (activeSector === "featured" || activeSector === "urgent") return true; // show all for now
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
            Jobs Portal
          </h2>
          <p
            className="mt-3 max-w-xl mx-auto text-base"
            style={{ color: "#5B6776" }}
          >
            Latest government and private sector job notifications from across
            India.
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

      {/* Job Detail Modal */}
      <Dialog open={!!selectedJob} onOpenChange={() => setSelectedJob(null)}>
        <DialogContent
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-ocid="jobs.dialog"
        >
          {selectedJob && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Badge
                    className="text-xs"
                    style={{
                      background:
                        selectedJob.sector === JobSector.government
                          ? "rgba(31,182,178,0.12)"
                          : "rgba(99,102,241,0.12)",
                      color:
                        selectedJob.sector === JobSector.government
                          ? "#0D9488"
                          : "#4F46E5",
                      border: "none",
                    }}
                  >
                    {selectedJob.sector === JobSector.government
                      ? "Government Job"
                      : "Private Sector"}
                  </Badge>
                </div>
                <DialogTitle
                  className="text-xl font-bold leading-snug"
                  style={{ color: "#0B1F2E" }}
                >
                  {selectedJob.title}
                </DialogTitle>
                <p
                  className="text-base font-semibold"
                  style={{ color: "#1FB6B2" }}
                >
                  {selectedJob.organization}
                </p>
              </DialogHeader>

              <div className="grid grid-cols-2 gap-3 mt-4">
                {[
                  {
                    icon: MapPin,
                    label: "Location",
                    val: selectedJob.location,
                  },
                  {
                    icon: IndianRupee,
                    label: "Salary",
                    val: formatSalary(selectedJob.salary),
                  },
                  {
                    icon: Calendar,
                    label: "Deadline",
                    val: formatDeadlineRelative(
                      selectedJob.applicationDeadline,
                    ),
                  },
                  {
                    icon: Clock,
                    label: "Posted",
                    val: formatDateIndia(nsToDate(selectedJob.postedDate)),
                  },
                ].map(({ icon: Icon, label, val }) => (
                  <div
                    key={label}
                    className="rounded-xl p-3"
                    style={{ background: "#F7F9FC" }}
                  >
                    <div
                      className="flex items-center gap-1.5 text-xs mb-0.5"
                      style={{ color: "#8BA5BB" }}
                    >
                      <Icon size={11} /> {label}
                    </div>
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "#0B1F2E" }}
                    >
                      {val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <h4
                  className="font-semibold text-sm mb-2"
                  style={{ color: "#0B1F2E" }}
                >
                  Job Description
                </h4>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#5B6776" }}
                >
                  {selectedJob.description}
                </p>
              </div>

              <div className="mt-4">
                <h4
                  className="font-semibold text-sm mb-2"
                  style={{ color: "#0B1F2E" }}
                >
                  Eligibility
                </h4>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#5B6776" }}
                >
                  {selectedJob.eligibility}
                </p>
              </div>

              <div className="mt-5 flex gap-3">
                <Button
                  data-ocid="jobs.apply.button"
                  className="flex-1 gap-2 rounded-full"
                  style={{ background: "#1FB6B2", color: "#fff" }}
                  onClick={() => window.open(selectedJob.applyLink, "_blank")}
                >
                  <ExternalLink size={15} />
                  Apply Now
                </Button>
                <Button
                  data-ocid="jobs.close.button"
                  variant="outline"
                  className="rounded-full"
                  onClick={() => setSelectedJob(null)}
                >
                  Close
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
