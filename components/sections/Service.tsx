import ServiceCard from "@/components/cards/ServiceCard";
import { services } from "@/lib/constants";

export default function Service() {
  return (
    <div id="services" className="grid scroll-mt-24 grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
}
