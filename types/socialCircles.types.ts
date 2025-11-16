// Types for SocialCirclesService

export interface Circle {
  id: string;
  name: string;
  description: string;
  created_at: string;
  created_by: string;
}

export interface CircleMember {
  id: string;
  circle_id: string;
  user_id: string;
  joined_at: string;
  role: string;
}

export interface SharedChallenge {
  id: string;
  circle_id: string;
  name: string;
  description: string;
  start_date: string;
  end_date: string;
}

export interface GroupSession {
  id: string;
  circle_id: string;
  name: string;
  start_time: string;
  end_time: string;
}

export interface CircleAchievement {
  id: string;
  circle_id: string;
  achievement_name: string;
  description: string;
  awarded_at: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}