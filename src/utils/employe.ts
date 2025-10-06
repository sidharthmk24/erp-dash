export interface Person {
  name: string;
  badges: string[]; // paths to images in /public
  type: string;
  joining: string;
  birthday?: string;
  phone?: string;
  email?: string;
  blood?: string;
  tenure?: string;
  role?: string; // short role label to show next to badges
  // Additional fields already referenced elsewhere (make optional to be safe)
  gender?: string;
  address?: string;
  city?: string;
  country?: string;
  altPhone?: string;
  postal?: string;
  state?: string;
  pincode?: string;
  avatar?: string;

  // New structured details
  personalDetails?: {
    maritalStatus?: string;
    nationality?: string;
    aadhaar?: string;
    pan?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
  };
  familyDetails?: {
    fatherName?: string;
    motherName?: string;
    spouseName?: string;
    dependents?: number;
    address?: string;
  };
  education?: {
    highestQualification?: string;
    institution?: string;
    yearOfPassing?: string;
    grade?: string;
    certifications?: string[];
  };
  moreDetails?: {
    employeeId?: string;
    department?: string;
    team?: string;
    manager?: string;
    location?: string;
    workMode?: string; // On-site / Hybrid / Remote
  };
  documents?: { title: string; url: string }[];

  // Leave statistics shown in the metrics row
  leaveStats?: {
    leaveBalance?: string; // e.g., "3.5/15"
    compOffBalance?: string; // e.g., "00"
    casualTaken?: string; // e.g., "03"
    sickTaken?: string; // e.g., "02"
    emergencyTaken?: string; // e.g., "00"
  };
}

export const people: Person[] = [
  {
    name: "Kian Alvares",
    badges: ["/svgs/gd.svg"], // example images
    type: "Full Time Employee",
    joining: "25 Aug 2022",
    role: "Senior Brand Designer",
    birthday: "22 Nov 2001",
    phone: "+91 978993 44979",
    email: "kian.alvares@megamind.studio",
    blood: "B-ve",
    tenure: "2 Y 06M",
    gender: "Male",
    address: "12, Green Street, Andheri East",
    city: "Mumbai",
    country: "India",
    altPhone: "+91 98765 43210",
    postal: "Green View Apts, 2nd Floor",
    state: "Maharashtra",
    pincode: "400093",
    personalDetails: {
      maritalStatus: "Single",
      nationality: "Indian",
      aadhaar: "XXXX-XXXX-1234",
      pan: "ABCDE1234F",
      emergencyContactName: "John Alvares",
      emergencyContactPhone: "+91 98989 98989",
    },
    familyDetails: {
      fatherName: "Marcus Alvares",
      motherName: "Elena Alvares",
      spouseName: "",
      dependents: 2,
      address: "Family Home, Andheri East, Mumbai",
    },
    education: {
      highestQualification: "B.Des Graphic Design",
      institution: "National Institute of Design",
      yearOfPassing: "2020",
      grade: "8.5 CGPA",
      certifications: ["Adobe Certified Expert"],
    },
    moreDetails: {
      employeeId: "MM-0012",
      department: "Design",
      team: "Branding",
      manager: "Shreya S",
      location: "Mumbai",
      workMode: "Hybrid",
    },
    documents: [
      { title: "Offer Letter", url: "/docs/kian/offer-letter.pdf" },
      { title: "ID Proof", url: "/docs/kian/id-proof.pdf" },
      { title: "Address Proof", url: "/docs/kian/address-proof.pdf" },
    ],
    leaveStats: {
      leaveBalance: "3.5/15",
      compOffBalance: "00",
      casualTaken: "03",
      sickTaken: "02",
      emergencyTaken: "00",
    },
  },
  {
    name: "Prithvi W Raj",
    badges: ["/svgs/ve.svg"], // example images
    type: "Probation Employee",
    joining: "11 Feb 2022",
    role: "Frontend Developer",
    birthday: "26 Sep 1995",
    phone: "+91 978993 44979",
    email: "kian.alvares@megamind.studio",
    blood: "B-ve",
    tenure: "2 Y 06M",
    gender: "Male",
    address: "No. 5, Rose Nagar",
    city: "Chennai",
    country: "India",
    altPhone: "+91 99111 22334",
    postal: "Rose Nagar, Madipakkam",
    state: "Tamil Nadu",
    pincode: "600091",
    personalDetails: {
      maritalStatus: "Married",
      nationality: "Indian",
      aadhaar: "XXXX-XXXX-5678",
      pan: "PQRSX5678Z",
      emergencyContactName: "Divya Raj",
      emergencyContactPhone: "+91 98844 77665",
    },
    familyDetails: {
      fatherName: "W Raj",
      motherName: "Meera Raj",
      spouseName: "Divya Raj",
      dependents: 3,
      address: "Madipakkam, Chennai",
    },
    education: {
      highestQualification: "B.Tech Computer Science",
      institution: "Anna University",
      yearOfPassing: "2017",
      grade: "8.1 CGPA",
      certifications: ["Scrum Master"],
    },
    moreDetails: {
      employeeId: "MM-0045",
      department: "Engineering",
      team: "Frontend",
      manager: "Shreya S",
      location: "Chennai",
      workMode: "On-site",
    },
    documents: [
      { title: "Offer Letter", url: "/docs/prithvi/offer-letter.pdf" },
      { title: "ID Proof", url: "/docs/prithvi/id-proof.pdf" },
      { title: "Educational Certificates", url: "/docs/prithvi/education.pdf" },
    ],
    leaveStats: {
      leaveBalance: "8/15",
      compOffBalance: "01",
      casualTaken: "05",
      sickTaken: "01",
      emergencyTaken: "00",
    },
  },
  {
    name: "Shreya S",
    badges: ["/svgs/pm.svg"], // example images
    type: "Full Time Employee",
    joining: "19 Jan 2021",
    role: "Project Manager",
    birthday: "03 Jan 2003",
    phone: "+91 978993 44979",
    email: "kian.alvares@megamind.studio",
    blood: "B-ve",
    tenure: "2 Y 06M",
    gender: "Female",
    address: "HSR Layout",
    city: "Bengaluru",
    country: "India",
    altPhone: "+91 90000 00000",
    postal: "HSR Layout Sector 2",
    state: "Karnataka",
    pincode: "560102",
    personalDetails: {
      maritalStatus: "Single",
      nationality: "Indian",
      aadhaar: "XXXX-XXXX-9012",
      pan: "LMNOP3456Q",
      emergencyContactName: "Siddharth S",
      emergencyContactPhone: "+91 95555 44444",
    },
    familyDetails: {
      fatherName: "Suresh S",
      motherName: "Lakshmi S",
      spouseName: "",
      dependents: 2,
      address: "HSR Layout, Bengaluru",
    },
    education: {
      highestQualification: "MBA Project Management",
      institution: "IIM Indore",
      yearOfPassing: "2020",
      grade: "9.0 CGPA",
      certifications: ["PMP", "Prince2"],
    },
    moreDetails: {
      employeeId: "MM-0001",
      department: "Operations",
      team: "Project Management",
      manager: "CEO",
      location: "Bengaluru",
      workMode: "Hybrid",
    },
    documents: [
      { title: "Offer Letter", url: "/docs/shreya/offer-letter.pdf" },
      { title: "ID Proof", url: "/docs/shreya/id-proof.pdf" },
      { title: "Address Proof", url: "/docs/shreya/address-proof.pdf" },
    ],
    leaveStats: {
      leaveBalance: "12/20",
      compOffBalance: "02",
      casualTaken: "01",
      sickTaken: "00",
      emergencyTaken: "00",
    },
  },
  {
    name: "Shreekalshmi",
    badges: ["/svgs/gd.svg"],
    type: "Intern",
    joining: "16 Oct 2021",
    role: "Design Intern",
    phone: "+91 978993 44979",
    email: "kian.alvares@megamind.studio",
    blood: "B-ve",
    birthday: "03 Jan 2003",
    tenure: "2 Y 06M",
    leaveStats: {
      leaveBalance: "11/12",
      compOffBalance: "00",
      casualTaken: "01",
      sickTaken: "00",
      emergencyTaken: "00",
    },
  },
];
