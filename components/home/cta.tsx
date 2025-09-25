import { Button } from "@/components/ui/button";
import { Activity, Heart } from "lucide-react";
import Link from "next/link";

export default function Cta() {
  return (
   <section className="py-20 px-4 bg-gradient-to-r from-primary to-accent text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20">
            <Heart className="h-20 w-20" />
          </div>
          <div className="absolute bottom-10 left-20">
            <Activity className="h-16 w-16" />
          </div>
        </div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
            Ready to Transform Your Healthcare Experience?
          </h2>
          <p className="text-xl text-primary-foreground/90 text-balance mb-8 max-w-2xl mx-auto">
            Join thousands of patients and healthcare providers who have already reduced wait times and improved care
            quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild className="shadow-lg">
              <Link href="/patient">Start as Patient</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent shadow-lg"
              asChild
            >
              <Link href="/provider">Join as Provider</Link>
            </Button>
          </div>
        </div>
      </section>
  );
}
