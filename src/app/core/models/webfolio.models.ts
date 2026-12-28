export type SectionId = 'home' | 'about' | 'works' | 'process' | 'contact';

export type GoogleTone = 'tone-blue' | 'tone-red' | 'tone-yellow' | 'tone-green';

export type GoogleAccent = 'blue' | 'red' | 'yellow' | 'teal' | 'green';

export type FolderId = 'software' | 'embedded' | 'ai' | 'design';

export type FolderGlyph = 'code' | 'chip' | 'spark' | 'cube';

export type MediaFit = 'contain' | 'framed' | 'cover';

export type MediaKind = 'image' | 'video';

export type InquiryTopic =
  | 'Web App'
  | 'Embedded / IoT'
  | '3D / UI Design'
  | 'Part-Time / Collab'
  | 'Something else';

export interface NavItem {
  readonly id: SectionId;
  readonly label: string;
}

export interface CvConfig {
  readonly available: boolean;
  readonly filePath: string;
  readonly downloadFileName: string;
  readonly buttonLabel: string;
  readonly updatedLabel?: string;
  readonly pendingNotice: string;
}

export interface ProfileInfo {
  readonly fullName: string;
  readonly shortName: string;
  readonly email: string;
  readonly degree: string;
  readonly universityShort: string;
  readonly universityFull: string;
  readonly statusPill: string;
  readonly heroLead: string;
  readonly aboutSummary: string;
  readonly location: string;
  readonly locationShort: string;
  readonly responseNote: string;
  readonly availabilityNote: string;
  readonly copyrightYear: number;
}

export interface ProfileStat {
  readonly label: string;
  readonly value: string;
  readonly logoSrc: string;
  readonly logoAlt: string;
  readonly logoTone?: 'default' | 'map';
}

export interface SkillShowcaseItem {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly tone: GoogleTone;
  readonly logoSrc: string;
  readonly summary: string;
  readonly projects: readonly string[];
}

export interface HighlightSnapshot {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly badge: string;
  readonly year: string;
  readonly tone: GoogleTone;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly mediaFit?: MediaFit;
  readonly mediaType?: MediaKind;
  readonly posterSrc?: string;
}

export interface ProjectMediaItem {
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
  readonly mediaFit?: MediaFit;
  readonly mediaType?: MediaKind;
  readonly posterSrc?: string;
}

export interface ProjectLinks {
  readonly liveUrl?: string;
  readonly repoUrl?: string;
  readonly docsUrl?: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly filterGroup: string;
  readonly year: string;
  readonly role: string;
  readonly status: string;
  readonly tone: GoogleTone;
  readonly summary: string;
  readonly overview: string;
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
  readonly artworkSrc: string;
  readonly artworkAlt: string;
  readonly mediaFit?: MediaFit;
  readonly gallery?: readonly ProjectMediaItem[];
  readonly links?: ProjectLinks;
}

export interface FolderCategory {
  readonly id: FolderId;
  readonly title: string;
  readonly shortLabel: string;
  readonly dotColor: string;
  readonly note: string;
  readonly tags: readonly string[];
  readonly glyph: FolderGlyph;
  readonly defaultTopic: InquiryTopic;
  readonly projects: readonly ProjectItem[];
}

export interface ProcessStep {
  readonly number: string;
  readonly label: string;
  readonly color: GoogleAccent;
  readonly title: string;
  readonly desc: string;
  readonly tags: readonly string[];
}

export interface ProcessPhoto {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly tiltDeg: number;
}

export type SocialIcon = 'github' | 'linkedin' | 'facebook';

export interface SocialLink {
  readonly icon: SocialIcon;
  readonly label: string;
  readonly href?: string;
  readonly toastMessage: string;
}

export interface InquiryPrefill {
  readonly topic: InquiryTopic;
  readonly projectTitle?: string;
}
