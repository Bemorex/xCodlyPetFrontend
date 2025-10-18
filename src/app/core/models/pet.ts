export interface XPet {
  xId: string;
  xIdUser: string;
  xName: string;
  xType: number;
  xBreed: string;
  xBirthDate: Date;
  xGender: number;
  xColorPrimary: string;
  xColorSecondary?: string[];
  xDescription: string;
  xImage: string[];
  xCurrentStatus?: number;
  xCreatedAt?: Date;
  xUpdatedAt?: Date;

  xHasPedigree: boolean;
  xFurType: string;
  xIsDeceased: boolean;
  xIsNeutered: boolean;
}

export interface PetTypeOption {
  value: number;
  label: string;
  icon: string;
  image?: string;
}

export interface PetGenderOption {
  value: number;
  label: string;
  icon: string;
}

export interface PetStatusOption {
  value: number;
  label: string;
  color: string;
  icon: string;
}

export interface PetColor {
  id: string;
  name: string;
  hexCode: string;
  isCommon: boolean;
}

export interface FurTypeOption {
  value: string;
  label: string;
  description: string;
}

export interface XPetReport {
  xId: string;
  xIdPet: string;
  xIdUser: string;
  xReportType: number;
  xIncidentDate: Date;
  xIncidentTime: string;
  xLastSeenLocation: string;
  xLatitude: number;
  xLongitude: number;
  xCircumstances: string;
  xRewardAmount: number;
  xImages: string[];
  xStatus: number;
  xCreatedAt: Date;
  xResolvedAt?: Date;

  xPetInfo?: {
    xName: string;
    xType: number;
    xImage: string[];
    xColorPrimary: string;
    xBirthDate: Date;
  };

  xUserInfo?: {
    xName: string;
    xEmail: string;
    xPhone?: string;
  };
}

export interface XSighting {
  xId: string;
  xIdReport: string;
  xIdPet: string;
  xReporterName: string;
  xReporterEmail: string;
  xReporterPhone?: string;
  xSightingDate: Date;
  xSightingTime: string;
  xSightingLocation: string;
  xLatitude: number;
  xLongitude: number;
  xDescription: string;
  xPetCondition: string;
  xSightingImage?: string;
  xConfidenceLevel: number;
  xDistanceFromLastSeen: number;
  xFollowUpNeeded: boolean;
  xStatus: number;
  xCreatedAt: Date;
}

export interface ReportTypeOption {
  value: number;
  label: string;
  icon: string;
  color: string;
}

export interface ReportStatusOption {
  value: number;
  label: string;
  icon: string;
  color: string;
}

export interface SightingStatusOption {
  value: number;
  label: string;
  icon: string;
  color: string;
}

export interface ConfidenceLevelOption {
  value: number;
  label: string;
  description: string;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  address: string;
  accuracy?: number;
}
export interface PetBreed {
  id: string;
  name: string;
  nameEs: string;
  type: number;
  image: string;
  characteristics: string[];
  size?: 'small' | 'medium' | 'large' | 'extra_large';
  temperament: string[];
}

export interface FilterOption {
  value: string;
  label: string;
  statusCode?: number;
}
