import { NGOData } from '../types';

export const initialNGOData: NGOData = {
  home: {
    heroBadge: "7 Years of Lifesaving Service in Purvanchal (Est. 2017)",
    heroTitle: "Every Drop Counts: Saving Lives of Hemophilia Warriors in Gorakhpur",
    heroSubtitle: "Dedicated to ensuring that no child or adult with Hemophilia suffers crippling joint deformities or life-threatening bleeds due to unaffordable clotting factors. Supported by Buddha Hospital & Gorakhpur's leading medical fraternity.",
    heroCtaText: "Donate Factor Support",
    emergencyNumber: "+91 94152 11456",
    problemHeadline: "Why Gorakhpur & Eastern UP Needs Immediate Hemophilia Action",
    problemDescription: "Hemophilia is a rare genetic bleeding disorder where the blood cannot clot properly due to deficient Factor VIII or IX. A simple fall can trigger excruciating internal joint bleeds (Hemarthrosis) or fatal brain hemorrhages. A single vial of Anti-Hemophilic Factor costs ₹4,000 to ₹12,000 — far beyond the reach of rural families in Purvanchal. For 7 years, Hemophilia Society Gorakhpur Chapter has stood as their sole lifeline.",
    impactMetrics: [
      {
        id: "m1",
        label: "Patients Registered & Supported",
        value: "350+",
        unit: "Warriors",
        description: "Across Gorakhpur, Deoria, Basti, Maharajganj & Kushinagar districts",
        icon: "Users"
      },
      {
        id: "m2",
        label: "Free Factor Doses Distributed",
        value: "14,800+",
        unit: "IU Vials",
        description: "Emergency Factor VIII & IX administered in critical bleed episodes",
        icon: "ShieldAlert"
      },
      {
        id: "m3",
        label: "Years of Active Service",
        value: "7+",
        unit: "Years",
        description: "Continuous grassroots advocacy, free clinics and emergency support",
        icon: "Award"
      },
      {
        id: "m4",
        label: "Free Physiotherapy Sessions",
        value: "2,100+",
        unit: "Sessions",
        description: "Rehabilitation preserving limb mobility and preventing lifelong disability",
        icon: "Activity"
      }
    ],
    keyAssociation: {
      leaderName: "Smt. Anju Verma",
      leaderRole: "Founder & General Secretary",
      leaderBio: "A tireless advocate and beacon of hope for hundreds of Hemophilia children across Eastern Uttar Pradesh. Smt. Anju Verma has spearheaded 7 years of relentless humanitarian work, coordinating factor donations, emergency hospital admissions, and district-level advocacy.",
      hospitalPartner: "Buddha Hospital, Gorakhpur",
      hospitalDescription: "Key clinical partner providing dedicated emergency triage, factor infusion facilities, and specialized intensive care for Hemophilia patients with critical bleeds.",
      collegePartner: "BRD Medical College, Gorakhpur",
      collegeDescription: "Academic & clinical collaboration supporting hematology diagnosis, pediatric care, and orthopedic rehabilitation."
    }
  },
  activities: [
    {
      id: "act-1",
      title: "Emergency Factor VIII Infusion for 8-Year-Old Rahul from Kushinagar",
      category: "Emergency Bleed Support",
      date: "2026-08-22",
      summary: "Society volunteers mobilized 2000 IU of Factor VIII within 45 minutes to arrest a severe iliopsoas muscle bleed.",
      content: "Young Rahul experienced an acute internal bleed causing severe abdominal pain and loss of leg movement. Thanks to donor contributions and Buddha Hospital emergency staff, high-dose factor infusion stopped the bleeding in time, preventing neuromuscular damage.",
      imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
      location: "Buddha Hospital Emergency, Gorakhpur",
      author: "Anju Verma",
      featured: true
    },
    {
      id: "act-2",
      title: "Monthly Factor Distribution & Clinical Screening Camp",
      category: "Factor Distribution",
      date: "2026-08-15",
      summary: "Distributed 85,000 IU of clotting factor concentrates to 48 registered patients from rural Purvanchal.",
      content: "The Independence Day camp brought together 48 families. Senior hematologists and pediatricians conducted joint health assessments, while our physical therapy team demonstrated safe isometric exercises for knee and ankle care.",
      imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
      location: "Society Chapter Office, Medical College Road, Gorakhpur",
      author: "Dr. Medical Board",
      featured: true
    },
    {
      id: "act-3",
      title: "Joint Rehabilitation & Hydrotherapy Workshop for Children",
      category: "Physiotherapy Workshop",
      date: "2026-07-28",
      summary: "32 young Hemophilia warriors trained in safe aquatic exercises and joint preservation techniques.",
      content: "Targeted joint bleeding often causes chronic synovitis and contractures. Expert physiotherapists guided children and parents on customized home exercise routines, splinting, and cold compress protocols.",
      imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
      location: "Rehab Center, Gorakhpur",
      author: "Physiotherapy Wing",
      featured: false
    },
    {
      id: "act-4",
      title: "World Hemophilia Day Awareness Rally & School Teacher Workshop",
      category: "World Hemophilia Day",
      date: "2026-04-17",
      summary: "Over 200 participants marched with banners across Gorakhpur to dispel stigma and educate educators.",
      content: "Teachers from 25 local schools were trained on early detection of bleeds in school children, avoiding intramuscular injections, and immediate emergency contact procedures.",
      imageUrl: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800",
      location: "Town Hall to Buddha Hospital Route, Gorakhpur",
      author: "Youth Volunteer Wing",
      featured: false
    }
  ],
  doctors: [
    {
      id: "doc-1",
      name: "Dr. S. K. Srivastava",
      designation: "Chief Medical Advisor & Senior Hematology Consultant",
      hospital: "Buddha Hospital, Gorakhpur",
      specialization: "Clinical Hematology & Hemostasis Disorders",
      experience: "24+ Years Experience",
      priority: 1,
      photoUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
      contactInfo: "+91 94152 00011",
      availability: "Mon, Wed, Fri (11:00 AM - 3:00 PM)",
      bio: "Pioneer in bleeding disorder management in Eastern UP. Guides emergency factor infusion protocols and oversees critical inpatient Hemophilia care.",
      badges: ["Chief Advisor", "Bleeding Disorder Specialist", "Buddha Hospital Lead"]
    },
    {
      id: "doc-2",
      name: "Dr. Rajesh Kumar Verma",
      designation: "Professor & Head of Pediatric Medicine",
      hospital: "BRD Medical College, Gorakhpur",
      specialization: "Pediatric Hematology & Genetic Counseling",
      experience: "19+ Years Experience",
      priority: 2,
      photoUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600",
      contactInfo: "+91 94152 00022",
      availability: "Tue & Thu (10:00 AM - 1:00 PM)",
      bio: "Dedicated pediatric specialist handling early childhood Hemophilia diagnosis, inhibitor screening, and immunization safety for young bleeders.",
      badges: ["Pediatric Lead", "BRD Medical College", "Inhibitor Care"]
    },
    {
      id: "doc-3",
      name: "Dr. Ananya Mishra",
      designation: "Senior Orthopedic Surgeon & Joint Arthropathy Specialist",
      hospital: "Buddha Hospital, Gorakhpur",
      specialization: "Hemophilic Arthropathy & Joint Preservation",
      experience: "15+ Years Experience",
      priority: 3,
      photoUrl: "https://images.unsplash.com/photo-1594824813575-5807e3bc1f7d?auto=format&fit=crop&q=80&w=600",
      contactInfo: "+91 94152 00033",
      availability: "Daily (2:00 PM - 5:00 PM)",
      bio: "Specializes in non-invasive joint aspiration under factor cover, corrective splinting, and physical rehabilitation preventing knee deformities.",
      badges: ["Orthopedic Lead", "Joint Preservation", "Corrective Splinting"]
    },
    {
      id: "doc-4",
      name: "Dr. Pradeep Tiwari",
      designation: "Consultant Pathologist & Transfusion Medicine Expert",
      hospital: "City Diagnostic & Blood Center, Gorakhpur",
      specialization: "Coagulation Profiling, Factor VIII/IX Assays",
      experience: "16+ Years Experience",
      priority: 4,
      photoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
      contactInfo: "+91 94152 00044",
      availability: "Mon - Sat (9:00 AM - 4:00 PM)",
      bio: "Assists the NGO with discounted and free coagulation assays, APTT tests, and factor inhibitor antibody titration.",
      badges: ["Diagnostics Lead", "Factor Assay Expert"]
    },
    {
      id: "doc-5",
      name: "Dr. Vandana Gupta (PT)",
      designation: "Senior Clinical Physiotherapist & Rehab In-Charge",
      hospital: "Hemophilia Society Rehab Clinic, Gorakhpur",
      specialization: "Hemophilia Physical Therapy & Muscle Strengthening",
      experience: "10+ Years Experience",
      priority: 5,
      photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
      contactInfo: "+91 94152 00055",
      availability: "Mon - Sat (9:30 AM - 2:30 PM)",
      bio: "Conducts weekly physical therapy sessions for children recovering from acute bleeds to restore muscle strength and range of motion.",
      badges: ["Physiotherapy Lead", "Mobility Rehab"]
    }
  ],
  gallery: [
    {
      id: "gal-1",
      type: "photo",
      title: "Factor VIII Distribution Camp at Gorakhpur Chapter",
      category: "Factor Distribution",
      url: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1200",
      date: "2026-08-15",
      description: "Patients receiving life-saving clotting factor concentrates under doctor supervision."
    },
    {
      id: "gal-2",
      type: "photo",
      title: "Joint Health Screening by Buddha Hospital Doctors",
      category: "Clinical Sessions",
      url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200",
      date: "2026-07-20",
      description: "Orthopedic assessment of knee and elbow joints to prevent target joint formation."
    },
    {
      id: "gal-3",
      type: "video",
      title: "Understanding Hemophilia: Symptoms & Emergency R.I.C.E. Care",
      category: "Camps & Workshops",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      thumbnailUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200",
      date: "2026-06-10",
      description: "Educational video prepared by Hemophilia Society Gorakhpur doctors explaining emergency bleed response."
    },
    {
      id: "gal-4",
      type: "photo",
      title: "World Hemophilia Day Walk for Awareness",
      category: "Celebrations",
      url: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1200",
      date: "2026-04-17",
      description: "Rally celebrating the resilience of Hemophilia warriors and their devoted families."
    },
    {
      id: "gal-5",
      type: "photo",
      title: "Kids Drawing & Resilience Camp",
      category: "Patient Smiles",
      url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200",
      date: "2026-03-05",
      description: "Smiling children expressing their dreams through art therapy sessions."
    },
    {
      id: "gal-6",
      type: "photo",
      title: "Smt. Anju Verma addressing the Annual Stakeholder Conference",
      category: "Camps & Workshops",
      url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200",
      date: "2026-02-18",
      description: "Advocating for government procurement and district hospital cold-chain factor storage."
    }
  ],
  about: {
    story: "Hemophilia Society Gorakhpur Chapter was established in 2017 in response to a painful reality: dozens of children in Eastern Uttar Pradesh were becoming permanently crippled or losing their lives simply because their families could not afford Anti-Hemophilic Factor (AHF). Led by Smt. Anju Verma along with compassionate doctors from Buddha Hospital and BRD Medical College, the society started with 12 registered patients. Today, after 7 years of relentless service, we support over 350+ patients across Purvanchal.",
    history7Years: "Over our 7-year registered journey (2017-2024+), we have evolved from emergency bedside volunteers into a full-fledged patient advocacy and clinical care ecosystem. We maintain emergency factor banks, conduct monthly distribution camps, provide free physiotherapy, and fight for policy-level factor availability in district hospitals.",
    mission: "To eliminate preventable disability and mortality caused by Hemophilia in Gorakhpur and Eastern Uttar Pradesh through prompt factor accessibility, patient education, high-quality clinical care, and emotional empowerment.",
    vision: "A future where every person born with a bleeding disorder in Purvanchal enjoys pain-free mobility, full educational opportunities, and a thriving, active life.",
    coreValues: [
      "Zero Delay in Emergency Bleed Care",
      "Absolute Financial & Operational Transparency",
      "Unconditional Compassion for Every Patient Family",
      "Scientific & Evidence-Based Medical Protocols",
      "Grassroots Advocacy for Equitable Healthcare"
    ],
    milestones: [
      { year: "2017", title: "Foundation of Gorakhpur Chapter", description: "Registered under Societies Registration Act with 12 patients under the guidance of Smt. Anju Verma." },
      { year: "2019", title: "Buddha Hospital Clinical Partnership", description: "Established dedicated 24/7 factor emergency infusion protocol at Buddha Hospital Gorakhpur." },
      { year: "2021", title: "Dedicated Physiotherapy Wing", description: "Launched free physical therapy and joint preservation program, reversing early knee contractures in 60+ kids." },
      { year: "2023", title: "Purvanchal Outreach Initiative", description: "Extended emergency factor logistics to Deoria, Kushinagar, Maharajganj, and Basti." },
      { year: "2024", title: "7 Years of Continuous Lifesaving Impact", description: "Crossed 14,800+ factor vials distributed and 350+ warriors enrolled with full digital health tracking." }
    ],
    registrationNumber: "NGO-REG-GKP/2017/04128",
    panNumber: "AAATH8921K",
    taxExemption80G: "CIT(E)/LKO/80G/2018-19/A-1102 (Tax Deductible under Sec 80G)",
    registeredAddress: "Hemophilia Society Gorakhpur Chapter, Near Buddha Hospital, Medical College Road, Asuran Chowk, Gorakhpur, UP - 273004",
    presidentName: "Dr. S. K. Srivastava",
    generalSecretary: "Smt. Anju Verma"
  },
  contact: {
    phones: ["+91 94152 11456", "+91 88401 23987"],
    emergencyHelpline: "+91 94152 11456",
    whatsappNumber: "919415211456",
    email: "hemophiliagkp@gmail.com",
    officeAddress: "Hemophilia Society Gorakhpur Chapter Office, Landmark: Opp. Buddha Hospital Gate 2, Medical College Road",
    landmark: "Opposite Buddha Hospital, Asuran Chowk Corridor",
    cityStateZip: "Gorakhpur, Uttar Pradesh - 273004",
    googleMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114000!2d83.33!3d26.76!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39914465e9036c61%3A0x7d6f51950d7a6e12!2sBuddha%20Hospital%20Gorakhpur!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
    workingHours: "Office: Mon - Sat (9:00 AM - 6:00 PM) | Emergency Factor Line: 24x7 Active"
  },
  donation: {
    accountName: "HEMOPHILIA SOCIETY GORAKHPUR CHAPTER",
    accountNumber: "38920100004921",
    ifscCode: "BARB0ASURAN",
    bankName: "Bank of Baroda",
    branchName: "Asuran Chowk Branch, Gorakhpur, UP",
    upiId: "hemophiliagkp@sbi",
    taxBenefitNotice: "All donations to Hemophilia Society Gorakhpur Chapter are 50% tax exempt under Section 80G of the Indian Income Tax Act. Official 80G receipt issued instantly with 10D tax registration certificate.",
    costTiers: [
      {
        id: "tier-1",
        title: "Emergency Bleed Stop (500 IU)",
        cost: 1500,
        factorUnits: "500 IU Factor VIII / IX",
        impact: "Saves a child from excruciating muscle or joint pain during an acute bleed episode.",
        recommended: false
      },
      {
        id: "tier-2",
        title: "Severe Joint Bleed Relief (1000 IU)",
        cost: 3000,
        factorUnits: "1000 IU Clotting Factor",
        impact: "Prevents permanent joint deformity and contracture in knee, elbow or ankle.",
        recommended: true
      },
      {
        id: "tier-3",
        title: "Major Trauma / Surgery Cover (2500 IU)",
        cost: 7500,
        factorUnits: "2500 IU High-Dose Concentrate",
        impact: "Provides critical factor coverage during emergency surgery, head injury, or dental bleed.",
        recommended: false
      },
      {
        id: "tier-4",
        title: "Monthly Prophylaxis & Physio Care",
        cost: 15000,
        factorUnits: "Multiple Doses + Physical Rehab",
        impact: "Funds an entire month of preventive factor and physiotherapy for a needy child.",
        recommended: false
      }
    ]
  },
  inquiries: [
    {
      id: "inq-1",
      name: "Virendra Pratap Singh",
      phone: "+91 98390 12345",
      email: "virendra.p@example.com",
      type: "Emergency Factor Request",
      message: "My 10-year-old son has Hemophilia A. He had a fall at school with severe right knee swelling. We are reaching Buddha Hospital now.",
      patientAge: "10 Years",
      factorType: "Factor VIII Deficiency",
      createdAt: "2026-08-25 18:30",
      status: "resolved"
    },
    {
      id: "inq-2",
      name: "Amitabh Srivastava",
      phone: "+91 97920 44556",
      email: "amitabh.sriv@example.com",
      type: "Donation Query",
      message: "We want to sponsor monthly factor requirement for 2 children on behalf of our family trust. Please share 80G tax receipt process.",
      createdAt: "2026-08-24 14:15",
      status: "reviewed"
    }
  ],
  pledges: [
    {
      id: "plg-1",
      donorName: "Sunil Kumar Agarwal",
      phone: "+91 94150 99887",
      email: "sunil.agarwal.gkp@example.com",
      amount: 15000,
      paymentMode: "UPI",
      transactionRef: "UPI/423891002931/P2A",
      panNumber: "ABCPA1234K",
      wants80GReceipt: true,
      address: "Civil Lines, Gorakhpur, UP",
      date: "2026-08-24",
      status: "verified"
    },
    {
      id: "plg-2",
      donorName: "Dr. R. C. Pandey",
      phone: "+91 98380 55667",
      email: "rcpandey.doc@example.com",
      amount: 5000,
      paymentMode: "Bank Transfer",
      transactionRef: "NEFT-BARB24890123",
      wants80GReceipt: true,
      date: "2026-08-23",
      status: "verified"
    }
  ]
};
