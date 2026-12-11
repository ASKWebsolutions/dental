import { Doctor } from '@/types';
import prisma from '@/lib/prisma';

export const doctors: Doctor[] = [
  {
    id: 'doctor-ahsan-ali-chaudhary',
    name: 'Dr Ahsan Ali Chaudhary',
    title: 'Director',
    bio: 'Director with 20 years of experience.',
    experience: '20 years of experience',
    imagePath: '/images/team/dr-ahsan-chaudhary.jpeg',
    specialties: [],
    education: [],
    displayOrder: 1,
  },
  {
    id: 'doctor-zahra-ahsan',
    name: 'Dr Zahra Ahsan',
    title: 'Certified Implantologist',
    bio: 'Certified Implantologist with 13 years of experience.',
    experience: '13 years of experience',
    imagePath: '',
    specialties: [],
    education: [],
    displayOrder: 2,
  },
  {
    id: 'doctor-ayesha-aziz',
    name: 'Dr Ayesha Aziz',
    title: 'Certified General Dentist',
    bio: 'Certified General Dentist with 8 years of experience.',
    experience: '8 years of experience',
    imagePath: '',
    specialties: [],
    education: [],
    displayOrder: 3,
  },
  {
    id: 'doctor-novaira-waseem',
    name: 'Dr Novaira Waseem (Visiting)',
    title: 'Certified Orthodontist',
    bio: 'Certified Orthodontist.',
    imagePath: '',
    specialties: [],
    education: [],
    displayOrder: 4,
  },
  {
    id: 'doctor-younis-baloch',
    name: 'Dr Younis Baloch (Visiting)',
    title: 'Implantologist',
    bio: 'Implantologist with over 20 years of experience.',
    experience: 'Over 20 years of experience',
    imagePath: '',
    specialties: [],
    education: [],
    displayOrder: 5,
  },
];

export async function getDoctors(): Promise<Doctor[]> {
  try {
    const dbDoctors = await prisma.doctor.findMany({
      where: { isAvailable: true },
      orderBy: { displayOrder: 'asc' },
    });

    return dbDoctors.map((doc) => ({
      id: doc.id,
      name: doc.name,
      title: doc.title,
      bio: doc.bio,
      quote: doc.quote ?? undefined,
      experience: doc.experience ?? undefined,
      imagePath: doc.imagePath,
      specialties: Array.isArray(doc.specialties) ? doc.specialties : [],
      education: Array.isArray(doc.education) ? doc.education : [],
      displayOrder: doc.displayOrder,
      featured: doc.featured ?? false,
      isFounder: doc.isFounder ?? false,
      isAvailable: doc.isAvailable ?? true,
    }));
  } catch (error) {
    console.warn('Database fetch failed in getDoctors, falling back to static data:', error);
  }

  return doctors;
}

export const getAllDoctors = getDoctors;
