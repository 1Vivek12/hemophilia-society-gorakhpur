export interface ImpactMetric {
  id: string;
  label: string;
  value: string;
  unit: string;
  description: string;
  icon: string;
}

export interface KeyAssociation {
  leaderName: string;
  leaderRole: string;
  leaderBio: string;
  hospitalPartner: string;
  hospitalDescription: string;
  collegePartner: string;
  collegeDescription: string;
}

export interface HomePageContent {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  emergencyNumber: string;
  problemHeadline: string;
  problemDescription: string;
  impactMetrics: ImpactMetric[];
  keyAssociation: KeyAssociation;
}

export interface ActivityPost {
  id: string;
  title: string;
  category: 'Factor Distribution' | 'Emergency Bleed Support' | 'Awareness Camp' | 'Physiotherapy Workshop' | 'World Hemophilia Day' | 'General Update';
  date: string;
  summary: string;
  content: string;
  imageUrl: string;
  location: string;
  author: string;
  featured?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  designation: string;
  hospital: string;
  specialization: string;
  experience: string;
  priority: number; // 1 = highest priority
  photoUrl: string;
  contactInfo: string;
  availability: string;
  bio: string;
  badges: string[];
}

export interface GalleryItem {
  id: string;
  type: 'photo' | 'video';
  title: string;
  category: 'Factor Distribution' | 'Camps & Workshops' | 'Celebrations' | 'Patient Smiles' | 'Clinical Sessions';
  url: string;
  thumbnailUrl?: string;
  date: string;
  description: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface AboutContent {
  story: string;
  history7Years: string;
  mission: string;
  vision: string;
  coreValues: string[];
  milestones: Milestone[];
  registrationNumber: string;
  panNumber: string;
  taxExemption80G: string;
  registeredAddress: string;
  presidentName: string;
  generalSecretary: string;
}

export interface ContactInfo {
  phones: string[];
  emergencyHelpline: string;
  whatsappNumber: string;
  email: string;
  officeAddress: string;
  landmark: string;
  cityStateZip: string;
  googleMapEmbedUrl: string;
  workingHours: string;
}

export interface FactorCostTier {
  id: string;
  title: string;
  cost: number;
  factorUnits: string;
  impact: string;
  recommended?: boolean;
}

export interface DonationDetails {
  accountName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  branchName: string;
  upiId: string;
  taxBenefitNotice: string;
  costTiers: FactorCostTier[];
}

export interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  type: 'Emergency Factor Request' | 'Donation Query' | 'Volunteer' | 'Patient Registration' | 'General';
  message: string;
  patientAge?: string;
  factorType?: string;
  createdAt: string;
  status: 'new' | 'reviewed' | 'resolved';
}

export interface DonationPledge {
  id: string;
  donorName: string;
  phone: string;
  email: string;
  amount: number;
  paymentMode: 'UPI' | 'Bank Transfer' | 'Other';
  transactionRef: string;
  panNumber?: string;
  wants80GReceipt: boolean;
  address?: string;
  date: string;
  status: 'pending_verification' | 'verified';
}

export interface NGOData {
  home: HomePageContent;
  activities: ActivityPost[];
  doctors: Doctor[];
  gallery: GalleryItem[];
  about: AboutContent;
  contact: ContactInfo;
  donation: DonationDetails;
  inquiries: ContactInquiry[];
  pledges: DonationPledge[];
}
