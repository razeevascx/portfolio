import Contact from "@/components/sections/Contact";
import BookingCards from "@/components/sections/contact/BookingCards";
import Container from "@/components/Container";
import { Metadata } from "next";
import TimeZone from "@/components/sections/contact/TimeZone";

export const metadata: Metadata = {
  title: "Contact | Rajeev Puri",
  description: "Get in touch with Rajeev Puri for collaboration, project inquiries, or professional networking.",
  alternates: {
    canonical: "https://razeev.com/contact",
  },
  openGraph: {
    title: "Contact | Rajeev Puri",
    description: "Get in touch with Rajeev Puri for collaboration, project inquiries, or professional networking.",
    url: "https://razeev.com/contact",
    type: "website",
  },
};

export default function page() {
  return (
    <main className="pb-20">
      {/* Original Contact Info Section */}
      <Contact isPage={true} />

      {/* Booking Cards Section */}
      <Container className="p-5 ">
        <TimeZone/>
        <BookingCards />
      </Container>

    </main>
  );
}
