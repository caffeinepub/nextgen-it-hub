import {
  Camera,
  Download,
  Globe,
  HardDrive,
  MessageSquare,
  Shield,
  Wifi,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";

const SERVICES = [
  {
    icon: Wrench,
    title: "Computer Repair",
    desc: "Laptop, desktop, and peripheral repairs by certified technicians. Quick turnaround guaranteed.",
  },
  {
    icon: Wifi,
    title: "Networking Solutions",
    desc: "LAN, WAN, Wi-Fi setup, cable management, and network troubleshooting for homes and offices.",
  },
  {
    icon: Download,
    title: "Software Installation",
    desc: "OS installation, licensed software setup, driver updates, and system optimization services.",
  },
  {
    icon: MessageSquare,
    title: "IT Consulting",
    desc: "Strategic IT advice for businesses. Technology roadmaps, cost optimization, and digital transformation.",
  },
  {
    icon: HardDrive,
    title: "Data Recovery",
    desc: "Professional recovery of lost data from hard drives, SSDs, pen drives, and corrupted storage media.",
  },
  {
    icon: Camera,
    title: "CCTV Installation",
    desc: "IP camera and CCTV setup for homes, shops, and offices with remote monitoring capabilities.",
  },
  {
    icon: Globe,
    title: "Web Design",
    desc: "Modern, mobile-responsive websites for businesses. E-commerce, landing pages, and portfolios.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    desc: "Protect your business from cyber threats. Firewalls, antivirus deployment, and security audits.",
  },
];

export default function ITServices() {
  return (
    <section id="services" className="py-20" style={{ background: "#F7F9FC" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
            style={{ color: "#1FB6B2", background: "rgba(31,182,178,0.1)" }}
          >
            What We Do
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold"
            style={{ color: "#0B1F2E" }}
          >
            IT Services & Solutions
          </h2>
          <p
            className="mt-3 max-w-xl mx-auto text-base"
            style={{ color: "#5B6776" }}
          >
            Professional IT services for homes, small businesses, and
            enterprises across Assam and Arunachal Pradesh.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              data-ocid={`services.item.${i + 1}`}
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-200 cursor-default"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ background: "rgba(31,182,178,0.12)" }}
              >
                <service.icon size={22} style={{ color: "#1FB6B2" }} />
              </div>
              <h3
                className="font-semibold text-base mb-2"
                style={{ color: "#0B1F2E" }}
              >
                {service.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#5B6776" }}
              >
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
