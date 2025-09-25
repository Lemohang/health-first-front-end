"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { LucideSearch } from "lucide-react"; 
import { SparklesCore } from "../ui/sparkles";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 px-4 bg-gradient-to-b from-blue-50 to-teal-50">
      {/* Decorative health gradient blobs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-tr from-blue-300 to-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-teal-300 to-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>

      <div className="container mx-auto text-center max-w-4xl relative z-10">
        <Badge variant="outline" className="mb-6 bg-white/70 text-blue-600 border-blue-200">
          Reducing Hospital Queues by 70%
        </Badge>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
          Healthcare Access Made <span className="text-teal-600">Simple</span>
        </h1>
         <SparklesCore
            background="transparent"
            minSize={0.4}
            maxSize={0.8}          // slightly smaller particles
            particleDensity={300}  // fewer particles
            className="w-full h-40" // only 10rem tall
            particleColor="#0f8ee2ff"
          />


        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Book appointments online, access your digital health records, and
          connect with healthcare providers in real-time. Say goodbye to long
          hospital queues.
        </p>

        {/* Search bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 relative">
          <div className="relative w-full sm:w-96">
            <LucideSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <motion.input
              type="text"
              placeholder="Search for doctors, clinics or hospitals..."
              className="w-full pl-12 pr-6 py-4 rounded-full border-none focus:outline-none shadow-lg text-gray-800 placeholder-gray-600 font-medium transition"
              style={{ background: "linear-gradient(90deg, #BFDBFE, #CFFAFE, #BBF7D0)", backgroundSize: "200% 100%" }}
              animate={{ backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/patient">Book Appointment</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/provider">For Healthcare Providers</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
