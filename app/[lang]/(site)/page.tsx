import { About } from "@/components/About";
import { AdmissionSteps } from "@/components/AdmissionSteps";
import { Hero } from "@/components/Hero";
import { Impact } from "@/components/Impact";
import { Initiatives } from "@/components/Initiatives";
import { Programmes } from "@/components/Programmes";
import { Updates } from "@/components/Updates";
import { WhyChoose } from "@/components/WhyChoose";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Programmes />
      <WhyChoose />
      <AdmissionSteps />
      <Updates />
      <Initiatives />
      <Impact />
    </>
  );
}
