
export interface Notice {
  id: string;
  title: string;
  date: string;
  category: 'Academic' | 'Exam' | 'Event' | 'Holiday';
  content?: string;
}

export interface Teacher {
  id: string;
  name: string;
  designation: string;
  department: string;
  imageUrl: string;
  bio: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
  type: 'Holiday' | 'Activity' | 'Meeting';
}

export interface StudentSuccess {
  name: string;
  class: string;
  achievement: string;
  imageUrl: string;
  position: string;
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  title: string;
  thumbnail?: string;
}
