export interface ServiceImage {
  url: string;
  alt: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
  icon: string;
}

export interface ServiceBenefit {
  title: string;
  description: string;
  icon: string;
}

export interface ServiceProcess {
  number: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  _id: string;
  slug: string;
  title: string;
  category: string;
  icon: string;
  shortDescription: string;
  description: string;

  image: ServiceImage;

  technologies: string[];

  features: ServiceFeature[];

  benefits: ServiceBenefit[];

  process: ServiceProcess[];

  useCases: string[];

  faqs: ServiceFaq[];

  isPublished: boolean;
  sortOrder: number;

  createdAt: string;
  updatedAt: string;
}

export interface CreateServiceInput {
  slug: string;
  title: string;
  category: string;
  icon: string;
  shortDescription: string;
  description: string;

  image: ServiceImage;

  technologies: string[];

  features: ServiceFeature[];

  benefits: ServiceBenefit[];

  process: ServiceProcess[];

  useCases: string[];

  faqs: ServiceFaq[];

  isPublished?: boolean;
  sortOrder?: number;
}

export type UpdateServiceInput = Partial<CreateServiceInput>;

export interface ServicesPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ServicesResponse {
  success: boolean;
  message: string;
  data: {
    services: Service[];
    pagination: ServicesPagination;
  };
}

export interface ServiceResponse {
  success: boolean;
  message: string;
  data: {
    service: Service;
  };
}

export interface DeleteServiceResponse {
  success: boolean;
  message: string;
}