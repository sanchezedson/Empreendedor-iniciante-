export interface CurriculumModule {
  id: number;
  title: string;
  duration: string;
  description: string;
  topics: string[];
  outcome: string;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: {
    text: string;
    score: number; // For classification: dreamer, planner, builder
    feedback: string;
  }[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
  tags: string[];
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  experience: string;
  businessIdea: string;
  registeredAt: string;
}
