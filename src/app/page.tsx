import data from "../data.json";
import Clients from "../components/Clients";
import Gallery from "../components/Gallery";
import Hero from "../components/Hero";
import Process from "../components/Process";
import Services from "../components/Services";
import Studio from "../components/Studio";
import Work from "../components/Work";
import ContactForm from "../components/ContactForm";
import type { AgencyData } from "../types/content";

const agencyData = data as AgencyData;

export default function Page() {
  return (
    <>
      <Hero data={agencyData.hero} />
      <Services items={agencyData.services} />
      <Process items={agencyData.process} />
      <Work items={agencyData.work} />
      <Gallery items={agencyData.gallery} />
      <Studio data={agencyData.studio} />
      <Clients items={agencyData.clients} />
      <ContactForm />
    </>
  );
}
