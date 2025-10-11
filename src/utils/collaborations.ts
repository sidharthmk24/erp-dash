export type CollaborationLog = { note: string; date: string };
export type Collaboration = {
  name: string;
  startDate: string; // e.g. "07 Nov 2022"
  endDate: string;   // e.g. "07 Nov 2026"
  applications: number;
  shortlisted: number;
  hired: number;
  summary: string;
  logs: CollaborationLog[];
};

// Seed data; extend freely
export const collaborations: Collaboration[] = [
  {
    name: "St. Aloysius College",
    startDate: "07 Nov 2022",
    endDate: "07 Nov 2026",
    applications: 90,
    shortlisted: 20,
    hired: 10,
    summary:
      "Since Nov 2022, partnership active with recurring campus drives, internship conversions and annual renewals. Multiple successful placements achieved.",
    logs: [
      { note: "Annual review of collaboration held, agreement renewed.", date: "11 Mar 2025" },
      { note: "Two hires made from the August applicant pool.", date: "17 Sep 2024" },
      { note: "Joint workshop on Design Thinking conducted.", date: "18 Feb 2023" },
    ],
  },
  {
    name: "Indian Institute of Technology (IIT)",
    startDate: "20 Dec 2023",
    endDate: "20 Dec 2026",
    applications: 120,
    shortlisted: 36,
    hired: 12,
    summary:
      "Premium technical hiring partnership with multiple internship pipelines and lab collaboration initiatives.",
    logs: [
      { note: "Summer internship program kickoff.",   date: "01 Apr 2025" },
      { note: "Campus talk on GenAI hiring trends.", date: "12 Jan 2025" },
    ],
  },
  {
    name: "Christ University",
    startDate: "22 Sep 2023",
    endDate: "20 Jun 2026",
    applications: 31,
    shortlisted: 4,
    hired: 4,
    summary:
      "Steady inflow of design and product candidates; recurring sessions with student clubs.",
    logs: [
      { note: "Portfolio review session conducted.", date: "05 Aug 2024" },
    ],
  },
  {
    name: "DesignX Community",
    startDate: "16 Oct 2024",
    endDate: "16 Oct 2026",
    applications: 11,
    shortlisted: 2,
    hired: 0,
    summary:
      "Community partnership focused on workshops and mentor connects leading to applicant referrals. Community partnership focused on workshops and mentor connects leading to applicant referrals Community partnership focused on workshops and mentor connects leading to applicant referralsCommunity partnership focused on workshops and mentor connects leading to applicant referralsCommunity partnership focused on workshops and mentor connects leading to applicant referralsCommunity partnership focused on workshops and mentor connects leading to applicant referralsCommunity partnership focused on workshops and mentor connects leading to applicant referralsCommunity partnership focused on workshops and mentor connects leading to applicant referralsCommunity partnership focused on workshops and mentor connects leading to applicant referralsCommunity partnership focused on workshops and mentor connects leading to applicant referrals",
    logs: [
      { note: "Batch of 12 applicants submitted; 4 shortlisted.", date: "09 May 2023" },
      { note: "Partnership expanded to include Product Management hiring.", date: "22 Aug 2023" },
    ],
  },
  // ...other entries kept similar with minimal logs
  {
    name: "Randstad India",
    startDate: "09 Jan 2023",
    endDate: "09 Jan 2026",
    applications: 88,
    shortlisted: 31,
    hired: 8,
    summary: "RPO partner driving volume hiring across functions.",
    logs: [{ note: "Quarterly review completed.", date: "30 Jun 2024" }],
  },
  {
    name: "TeamLease Services",
    startDate: "22 Dec 2023",
    endDate: "22 Dec 2026",
    applications: 63,
    shortlisted: 12,
    hired: 6,
    summary: "Staffing partner for contract roles.",
    logs: [{ note: "Conversion of 3 contract roles to FTE.", date: "02 Jul 2024" }],
  },
  {
    name: "ABC Consultants",
    startDate: "30 Jan 2022",
    endDate: "30 Jan 2025",
    applications: 60,
    shortlisted: 14,
    hired: 5,
    summary: "Executive search support across cities.",
    logs: [{ note: "One lateral hire closed.", date: "21 Feb 2024" }],
  },
  {
    name: "Google Developers Group (GDG)",
    startDate: "10 Oct 2023",
    endDate: "10 Oct 2025",
    applications: 40,
    shortlisted: 12,
    hired: 3,
    summary: "Meetups and co-hosted events feeding the candidate funnel.",
    logs: [{ note: "Hackathon co-hosted.", date: "14 Apr 2024" }],
  },
  {
    name: "PES University",
    startDate: "11 Jan 2022",
    endDate: "11 Jan 2025",
    applications: 53,
    shortlisted: 9,
    hired: 3,
    summary: "Long-running campus connect for tech and design roles.",
    logs: [{ note: "MoU renewed for 2025 batch.", date: "11 Jan 2024" }],
  },
];
