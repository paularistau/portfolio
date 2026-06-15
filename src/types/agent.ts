export type AgentName = "intake" | "curator" | "critic" | "personalizer" | "presenter";

export interface AgentMessage {
  agent: AgentName;
  content: string;
}

export interface MoviePreferences {
  genres: string[];
  mood: string;
  era: string;
  languages: string[];
  avoid: string[];
  count: number;
}

export interface MovieRecommendation {
  title: string;
  year: number;
  director: string;
  genre_tags: string[];
  why_it_matches: string;
  streaming_note: string;
}

export interface MovieResult {
  request_id: string;
  preferences: MoviePreferences;
  recommendations: MovieRecommendation[];
  agents_involved: AgentName[];
  messages: AgentMessage[];
  closing: string;
}
