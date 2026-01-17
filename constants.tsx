
import React from 'react';
import { 
  BookOpen, 
  Users, 
  Calendar, 
  Image, 
  Phone, 
  Award, 
  FileText, 
  Briefcase,
  GraduationCap,
  Megaphone,
  Bell,
  Clock
} from 'lucide-react';
import { Notice, Teacher, StudentSuccess, GalleryItem } from './types';

export const NAVIGATION = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about', sub: ['Message from Principal', 'History', 'Committee', 'Ex-Headmasters'] },
  { name: 'Academic', href: '#academic', sub: ['Class Routine', 'Syllabus', 'Calendar', 'Staff'] },
  { name: 'Students', href: '#students', sub: ['Top Students', 'Results', 'Uniform'] },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' }
];

export const NOTICES: Notice[] = [
  { id: '1', title: 'Half-Yearly Examination Schedule 2024 Released', date: '2024-05-15', category: 'Exam' },
  { id: '2', title: 'Summer Vacation starts from June 1st', date: '2024-05-10', category: 'Holiday' },
  { id: '3', title: 'Inter-School Football Tournament Registration', date: '2024-05-08', category: 'Event' },
  { id: '4', title: 'Parent-Teacher Meeting for Class 10 on Sunday', date: '2024-05-05', category: 'Academic' },
];

export const FACULTY: Teacher[] = [
  {
    id: 't1',
    name: 'Dr. Sarah Johnson',
    designation: 'Principal',
    department: 'Administration',
    imageUrl: 'https://picsum.photos/seed/principal/400/400',
    bio: 'Dedicated educator with 25 years of experience in shaping young minds.'
  },
  {
    id: 't2',
    name: 'Mr. Robert Smith',
    designation: 'Senior Teacher',
    department: 'Mathematics',
    imageUrl: 'https://picsum.photos/seed/teacher1/400/400',
    bio: 'Specialist in Advanced Algebra and Geometry.'
  },
  {
    id: 't3',
    name: 'Ms. Emily Chen',
    designation: 'Head of Department',
    department: 'Science',
    imageUrl: 'https://picsum.photos/seed/teacher2/400/400',
    bio: 'Passionate about Physics and practical learning.'
  }
];

export const TOP_STUDENTS: StudentSuccess[] = [
  { name: 'Alice Walker', class: 'X', achievement: 'GPA 5.00', position: '1st', imageUrl: 'https://picsum.photos/seed/s1/200/200' },
  { name: 'John Doe', class: 'XII', achievement: 'National Debate Winner', position: 'Honor', imageUrl: 'https://picsum.photos/seed/s2/200/200' },
  { name: 'Sophia Ray', class: 'IX', achievement: 'Math Olympiad Gold', position: '1st', imageUrl: 'https://picsum.photos/seed/s3/200/200' },
];

export const GALLERY: GalleryItem[] = [
  { id: 'g1', type: 'image', url: 'https://picsum.photos/seed/sch1/800/600', title: 'Annual Sports Day' },
  { id: 'g2', type: 'image', url: 'https://picsum.photos/seed/sch2/800/600', title: 'Science Fair' },
  { id: 'g3', type: 'image', url: 'https://picsum.photos/seed/sch3/800/600', title: 'Computer Lab' },
  { id: 'g4', type: 'image', url: 'https://picsum.photos/seed/sch4/800/600', title: 'Library Session' },
];
