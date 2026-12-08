import { Download } from "lucide-react";
import { profile } from "@/data/portfolio";

export function ResumeLink({ className = "secondary-action" }: { className?: string }) {
  return (
    <a href={profile.resumeHref} download="Assadavoot-Anukool-Resume.pdf" className={className}>
      <Download size={18} aria-hidden="true" />
      Download resume
      <span className="resume-format">PDF</span>
    </a>
  );
}
