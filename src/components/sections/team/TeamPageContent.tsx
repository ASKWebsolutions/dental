import TeamHero from './TeamHero';
import DoctorsGrid from './DoctorsGrid';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getDoctors } from '@/data/doctors';

export const TeamPageContent = async () => {
  const doctors = await getDoctors();
  const featuredDoctor = doctors.find((doctor) => doctor.isFounder) ?? doctors[0];
  const otherDoctors = featuredDoctor
    ? doctors.filter((doctor) => doctor.id !== featuredDoctor.id)
    : [];

  return (
    <>
      <TeamHero />
      {featuredDoctor && (
        <ScrollReveal>
          <DoctorsGrid featuredDoctor={featuredDoctor} doctors={otherDoctors} />
        </ScrollReveal>
      )}
    </>
  );
};

export default TeamPageContent;
