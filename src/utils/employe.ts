export interface Person {
  name: string;
  badges: string[]; // paths to images in /public
  type: string;
  joining: string;
  tempPassword?: string;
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
    tempPassword: "szgl9q5g454654",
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
    tempPassword: "cg56mtn6btt7",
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
    tempPassword: "4af95g4a64h",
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
    name: "Shreelakshmi",
    badges: ["/svgs/ui.svg"],
    type: "Full Time Employee",
    joining: "05 Mar 2023",
    tempPassword: "8df7hf94j",
    role: "UI Designer",
    birthday: "12 Jun 1999",
    phone: "+91 98222 11223",
    email: "shreelakshmi@megamind.studio",
    blood: "O+ve",
    tenure: "1 Y 07M",
    gender: "Female",
    address: "HSR Layout Sector 5",
    city: "Bengaluru",
    country: "India",
    altPhone: "+91 99444 55666",
    postal: "HSR Layout",
    state: "Karnataka",
    pincode: "560102",
    personalDetails: {
      maritalStatus: "Single",
      nationality: "Indian",
      aadhaar: "XXXX-XXXX-3456",
      pan: "QRSTU7890A",
      emergencyContactName: "Lakshmi N",
      emergencyContactPhone: "+91 98765 43210",
    },
    familyDetails: {
      fatherName: "Narayan K",
      motherName: "Meera N",
      spouseName: "",
      dependents: 2,
      address: "HSR Layout, Bengaluru",
    },
    education: {
      highestQualification: "B.Des UI/UX Design",
      institution: "MIT Institute of Design",
      yearOfPassing: "2021",
      grade: "8.7 CGPA",
      certifications: ["Figma Expert Certificate"],
    },
    moreDetails: {
      employeeId: "MM-0062",
      department: "Design",
      team: "UI/UX",
      manager: "Shreya S",
      location: "Bengaluru",
      workMode: "Hybrid",
    },
    documents: [
      { title: "Offer Letter", url: "/docs/shreelakshmi/offer-letter.pdf" },
      { title: "ID Proof", url: "/docs/shreelakshmi/id-proof.pdf" },
    ],
    leaveStats: {
      leaveBalance: "6/15",
      compOffBalance: "00",
      casualTaken: "02",
      sickTaken: "01",
      emergencyTaken: "00",
    },
  },
  {
    name: "Ashroy D Souza",
    badges: ["/svgs/dev.svg"],
    type: "Full Time Employee",
    joining: "21 Nov 2021",
    tempPassword: "4aa6dsw90z",
    role: "Backend Developer",
    birthday: "18 May 1997",
    phone: "+91 99000 11221",
    email: "ashroy.dsouza@megamind.studio",
    blood: "A+ve",
    tenure: "3 Y 10M",
    gender: "Male",
    address: "Panampilly Nagar",
    city: "Kochi",
    country: "India",
    altPhone: "+91 97898 76543",
    postal: "Kochi, Ernakulam",
    state: "Kerala",
    pincode: "682036",
    personalDetails: {
      maritalStatus: "Married",
      nationality: "Indian",
      aadhaar: "XXXX-XXXX-8888",
      pan: "ZXCVB4321T",
      emergencyContactName: "Maria D Souza",
      emergencyContactPhone: "+91 98765 11122",
    },
    familyDetails: {
      fatherName: "John D Souza",
      motherName: "Anita D Souza",
      spouseName: "Maria D Souza",
      dependents: 2,
      address: "Panampilly Nagar, Kochi",
    },
    education: {
      highestQualification: "B.Tech Information Technology",
      institution: "CUSAT",
      yearOfPassing: "2019",
      grade: "8.4 CGPA",
      certifications: ["AWS Certified Developer"],
    },
    moreDetails: {
      employeeId: "MM-0032",
      department: "Engineering",
      team: "Backend",
      manager: "Prithvi W Raj",
      location: "Kochi",
      workMode: "Remote",
    },
    documents: [
      { title: "Offer Letter", url: "/docs/ashroy/offer-letter.pdf" },
      { title: "ID Proof", url: "/docs/ashroy/id-proof.pdf" },
    ],
    leaveStats: {
      leaveBalance: "10/15",
      compOffBalance: "02",
      casualTaken: "01",
      sickTaken: "01",
      emergencyTaken: "00",
    },
  },
  {
    name: "Vaishvi",
    badges: ["/svgs/hr.svg"],
    type: "Full Time Employee",
    joining: "07 Jul 2022",
    tempPassword: "hr09vff8g5",
    role: "HR Executive",
    birthday: "23 Feb 1998",
    phone: "+91 88888 77777",
    email: "vaishvi@megamind.studio",
    blood: "B+ve",
    tenure: "2 Y 03M",
    gender: "Female",
    address: "Thane West",
    city: "Mumbai",
    country: "India",
    altPhone: "+91 99999 88888",
    postal: "Thane",
    state: "Maharashtra",
    pincode: "400601",
    personalDetails: {
      maritalStatus: "Single",
      nationality: "Indian",
      aadhaar: "XXXX-XXXX-7777",
      pan: "PLMNO2345T",
      emergencyContactName: "Rohit S",
      emergencyContactPhone: "+91 98765 32100",
    },
    familyDetails: {
      fatherName: "Vikas N",
      motherName: "Nita V",
      spouseName: "",
      dependents: 2,
      address: "Thane West, Mumbai",
    },
    education: {
      highestQualification: "MBA HR",
      institution: "NMIMS University",
      yearOfPassing: "2020",
      grade: "8.9 CGPA",
      certifications: ["HR Analytics Professional"],
    },
    moreDetails: {
      employeeId: "MM-0021",
      department: "Human Resources",
      team: "Recruitment",
      manager: "Shreya S",
      location: "Mumbai",
      workMode: "On-site",
    },
    documents: [
      { title: "Offer Letter", url: "/docs/vaishvi/offer-letter.pdf" },
      { title: "ID Proof", url: "/docs/vaishvi/id-proof.pdf" },
    ],
    leaveStats: {
      leaveBalance: "7/15",
      compOffBalance: "00",
      casualTaken: "03",
      sickTaken: "00",
      emergencyTaken: "00",
    },
  },
  {
    name: "Aftab",
    badges: ["/svgs/dev.svg"],
    type: "Full Time Employee",
    joining: "19 Dec 2020",
    tempPassword: "a7tgb65lmn",
    role: "Full Stack Developer",
    birthday: "08 Aug 1994",
    phone: "+91 88999 66777",
    email: "aftab@megamind.studio",
    blood: "O-ve",
    tenure: "4 Y 09M",
    gender: "Male",
    address: "BTM Layout",
    city: "Bengaluru",
    country: "India",
    altPhone: "+91 97979 12345",
    postal: "BTM Layout",
    state: "Karnataka",
    pincode: "560076",
    personalDetails: {
      maritalStatus: "Married",
      nationality: "Indian",
      aadhaar: "XXXX-XXXX-2222",
      pan: "GHJKL9876W",
      emergencyContactName: "Ayesha K",
      emergencyContactPhone: "+91 90909 88877",
    },
    familyDetails: {
      fatherName: "Rahim K",
      motherName: "Saira K",
      spouseName: "Ayesha K",
      dependents: 3,
      address: "BTM Layout, Bengaluru",
    },
    education: {
      highestQualification: "B.E Computer Science",
      institution: "BMS College of Engineering",
      yearOfPassing: "2016",
      grade: "8.6 CGPA",
      certifications: ["React Advanced Developer"],
    },
    moreDetails: {
      employeeId: "MM-0009",
      department: "Engineering",
      team: "Full Stack",
      manager: "Shreya S",
      location: "Bengaluru",
      workMode: "Hybrid",
    },
    documents: [
      { title: "Offer Letter", url: "/docs/aftab/offer-letter.pdf" },
      { title: "ID Proof", url: "/docs/aftab/id-proof.pdf" },
    ],
    leaveStats: {
      leaveBalance: "5/20",
      compOffBalance: "01",
      casualTaken: "02",
      sickTaken: "02",
      emergencyTaken: "00",
    },
  },
  {
    name: "Janesh",
    badges: ["/svgs/qa.svg"],
    type: "Full Time Employee",
    joining: "14 Apr 2021",
    tempPassword: "qa8k6sds2",
    role: "QA Engineer",
    birthday: "16 Oct 1996",
    phone: "+91 98456 88990",
    email: "janesh@megamind.studio",  
    blood: "AB+ve",
    tenure: "3 Y 06M",
    gender: "Male",
    address: "Baner",
    city: "Pune",
    country: "India",
    altPhone: "+91 97777 66655",
    postal: "Baner, Pune",
    state: "Maharashtra",
    pincode: "411045",
    personalDetails: {
      maritalStatus: "Single",
      nationality: "Indian",
      aadhaar: "XXXX-XXXX-3333",
      pan: "MNOPQ6543A",
      emergencyContactName: "Sneha J",
      emergencyContactPhone: "+91 91234 56789",
    },
    familyDetails: {
      fatherName: "Kumar J",
      motherName: "Anita J",
      spouseName: "",
      dependents: 2,
      address: "Baner, Pune",
    },
    education: {
      highestQualification: "B.Tech Software Engineering",
      institution: "Symbiosis Institute of Technology",
      yearOfPassing: "2018",
      grade: "8.3 CGPA",
      certifications: ["ISTQB Certified Tester"],
    },
    moreDetails: {
      employeeId: "MM-0038",
      department: "Engineering",
      team: "QA",
      manager: "Prithvi W Raj",
      location: "Pune",
      workMode: "Remote",
    },
    documents: [
      { title: "Offer Letter", url: "/docs/janesh/offer-letter.pdf" },
      { title: "ID Proof", url: "/docs/janesh/id-proof.pdf" },
    ],
    leaveStats: {
      leaveBalance: "9/15",
      compOffBalance: "00",
      casualTaken: "02",
      sickTaken: "01",
      emergencyTaken: "00",
    },
  },
  {
    name: "Jamshad",
    badges: ["/svgs/devops.svg"],
    type: "Full Time Employee",
    joining: "02 Jun 2022",
    tempPassword: "devops9x8",
    role: "DevOps Engineer",
    birthday: "27 Dec 1993",
    phone: "+91 97888 77665",
    email: "jamshad@megamind.studio",
    blood: "B+ve",
    tenure: "2 Y 04M",
    gender: "Male",
    address: "Vytilla",
    city: "Kochi",
    country: "India",
    altPhone: "+91 93333 44455",
    postal: "Vytilla, Kochi",
    state: "Kerala",
    pincode: "682019",
    personalDetails: {
      maritalStatus: "Married",
      nationality: "Indian",
      aadhaar: "XXXX-XXXX-9999",
      pan: "ZXCASD777T",
      emergencyContactName: "Suhana J",
      emergencyContactPhone: "+91 95555 22211",
    },
    familyDetails: {
      fatherName: "Abdul J",
      motherName: "Fatima J",
      spouseName: "Suhana J",
      dependents: 2,
      address: "Vytilla, Kochi",
    },
    education: {
      highestQualification: "B.Tech Information Technology",
      institution: "Amrita University",
      yearOfPassing: "2015",
      grade: "8.0 CGPA",
      certifications: ["AWS Certified SysOps Admin"],
    },
    moreDetails: {
      employeeId: "MM-0029",
      department: "Infrastructure",
      team: "DevOps",
      manager: "Aftab",
      location: "Kochi",
      workMode: "Hybrid",
    },
    documents: [
      { title: "Offer Letter", url: "/docs/jamshad/offer-letter.pdf" },
      { title: "ID Proof", url: "/docs/jamshad/id-proof.pdf" },
    ],
    leaveStats: {
      leaveBalance: "8/15",
      compOffBalance: "01",
      casualTaken: "02",
      sickTaken: "00",
      emergencyTaken: "00",
    },
  },
  {
    name: "Yatin",
    badges: ["/svgs/ba.svg"],
    type: "Full Time Employee",
    joining: "09 Feb 2023",
    tempPassword: "bax5p9k8",
    role: "Business Analyst",
    birthday: "14 May 1998",
    phone: "+91 90000 55511",
    email: "yatin@megamind.studio",
    blood: "O+ve",
    tenure: "1 Y 08M",
    gender: "Male",
    address: "Powai",
    city: "Mumbai",
    country: "India",
    altPhone: "+91 98888 12345",
    postal: "Powai",
    state: "Maharashtra",
    pincode: "400076",
    personalDetails: {
      maritalStatus: "Single",
      nationality: "Indian",
      aadhaar: "XXXX-XXXX-1111",
      pan: "ABCDE1234Y",
      emergencyContactName: "Anita Y",
      emergencyContactPhone: "+91 98765 23456",
    },
    familyDetails: {
      fatherName: "Rajesh K",
      motherName: "Rekha K",
      spouseName: "",
      dependents: 2,
      address: "Powai, Mumbai",
    },
    education: {
      highestQualification: "MBA Business Analytics",
      institution: "SP Jain",
      yearOfPassing: "2022",
      grade: "9.2 CGPA",
      certifications: ["Data Analytics Professional"],
    },
    moreDetails: {
      employeeId: "MM-0057",
      department: "Operations",
      team: "Business Analysis",
      manager: "Shreya S",
      location: "Mumbai",
      workMode: "On-site",
    },
    documents: [
      { title: "Offer Letter", url: "/docs/yatin/offer-letter.pdf" },
      { title: "ID Proof", url: "/docs/yatin/id-proof.pdf" },
    ],
    leaveStats: {
      leaveBalance: "6/15",
      compOffBalance: "00",
      casualTaken: "01",
      sickTaken: "01",
      emergencyTaken: "00",
    },
  },
  {
    name: "Libin",
    badges: ["/svgs/support.svg"],
    type: "Full Time Employee",
    joining: "30 May 2023",
    tempPassword: "sup8lib4",
    role: "Support Engineer",
    birthday: "09 Apr 1997",
    phone: "+91 91111 22233",
    email: "libin@megamind.studio",
    blood: "A-ve",
    tenure: "1 Y 05M",
    gender: "Male",
    address: "Whitefield",
    city: "Bengaluru",
    country: "India",
    altPhone: "+91 93333 22244",
    postal: "Whitefield",
    state: "Karnataka",
    pincode: "560066",
    personalDetails: {
      maritalStatus: "Single",
      nationality: "Indian",
      aadhaar: "XXXX-XXXX-5555",
      pan: "QWERT6789L",
      emergencyContactName: "Ravi L",
      emergencyContactPhone: "+91 92222 33311",
    },
    familyDetails: {
      fatherName: "Ravi L",
      motherName: "Beena L",
      spouseName: "",
      dependents: 2,
      address: "Whitefield, Bengaluru",
    },
    education: {
      highestQualification: "B.Tech Electronics",
      institution: "Christ University",
      yearOfPassing: "2019",
      grade: "8.2 CGPA",
      certifications: ["Customer Success Certificate"],
    },
    moreDetails: {
      employeeId: "MM-0065",
      department: "Support",
      team: "Technical Support",
      manager: "Aftab",
      location: "Bengaluru",
      workMode: "On-site",
    },
    documents: [
      { title: "Offer Letter", url: "/docs/libin/offer-letter.pdf" },
      { title: "ID Proof", url: "/docs/libin/id-proof.pdf" },
    ],
    leaveStats: {
      leaveBalance: "7/15",
      compOffBalance: "00",
      casualTaken: "02",
      sickTaken: "01",
      emergencyTaken: "00",
    },
  },
];

// Derived list: employees with their employeeId for easy consumption in UI
export type EmployeeIdEntry = { name: string; employeeId: string };

export const employeesById: EmployeeIdEntry[] = people
  .filter((p) => Boolean(p.moreDetails?.employeeId))
  .map((p) => ({ name: p.name, employeeId: (p.moreDetails?.employeeId || "") }));

export const getEmployeesById = (): EmployeeIdEntry[] => employeesById;
