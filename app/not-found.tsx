import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-[#080B10] py-24 text-center">
      <Container size="narrow">
        <div className="rounded-2xl border border-white/10 bg-[#0D1118] p-12 shadow-2xl">
          <span className="font-heading text-6xl sm:text-8xl font-black text-[#F5B82E]">
            404
          </span>
          <h1 className="mt-4 text-2xl sm:text-3xl font-heading font-bold text-[#F5F5F5]">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-[#9299A5] max-w-md mx-auto">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button href="/" variant="primary" size="md">
              Return Home
            </Button>
            <Button href="/contact-us" variant="outline" size="md">
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
