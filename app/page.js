import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Phone, Mail, MapPin, Youtube, Instagram, ArrowRight, Award, GraduationCap, MessageCircle, FileText, Sparkles, Globe, School, UserPlus, Zap, ShieldCheck, Clock, Headphones, Video, Users, Building, Star, Target } from 'lucide-react';
import CollegePredictor from "./college-predictor"

export default function Home() {
  // WhatsApp link with phone number
  const whatsappLink =
    "https://wa.me/+919691942247?text=Hi%20Yogesh%20Bhaiya,%20I'm%20interested%20in%20NEET%20counselling."

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white ">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-primary w-fit mb-2">
                <Sparkles className="mr-1 h-3 w-3" /> Helped 3,000+ NEET Students
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                  NEET Counselling by <span className="text-primary">Yogesh Bhaiya</span>
                </h1>
                <p className="max-w-[600px] text-slate-700 text-base md:text-xl">
                  Expert guidance for NEET aspirants to secure admissions in the best medical colleges in Madhya
                  Pradesh.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button size="lg" className="w-full sm:w-auto" asChild>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Chat on WhatsApp
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                  <Link href="#college-predictor">
                    Try College Predictor
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>3,000+ Students Helped</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Scholarship Assistance</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-[280px] h-[320px] sm:w-[350px] sm:h-[400px] overflow-hidden rounded-lg shadow-md border border-slate-200">
                <Image
                  src="/images/yogesh-bhaiya.png"
                  alt="Yogesh Bhaiya"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm p-3">
                  <p className="font-medium text-slate-900">Yogesh Kushwah</p>
                  <p className="text-sm text-slate-700">3rd Year MBBS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-8 bg-slate-50 border-y border-slate-100">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-8">
            <div className="flex flex-col items-center justify-center text-center p-3 md:p-4">
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">3,000+</div>
              <p className="text-xs md:text-sm text-slate-600">Students Helped</p>
            </div>
            <div className="flex flex-col items-center justify-center text-center p-3 md:p-4">
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">100%</div>
              <p className="text-xs md:text-sm text-slate-600">Success Rate</p>
            </div>
            <div className="flex flex-col items-center justify-center text-center p-3 md:p-4">
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">50+</div>
              <p className="text-xs md:text-sm text-slate-600">MP Colleges</p>
            </div>
            <div className="flex flex-col items-center justify-center text-center p-3 md:p-4">
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">24/7</div>
              <p className="text-xs md:text-sm text-slate-600">WhatsApp Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* College Predictor Section - Now Functional */}
      <section id="college-predictor" className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold bg-green-100 text-green-700">
              Now Live!
            </div>
            <div className="space-y-2 max-w-[800px]">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">MP College Predictor</h2>
              <p className="text-slate-700 md:text-xl">
                Predict which medical colleges in Madhya Pradesh you can get based on your NEET rank
              </p>
            </div>
          </div>
          <CollegePredictor />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-slate-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-3 md:space-y-4 text-center mb-6 md:mb-8">
            <div className="space-y-2 max-w-[800px] px-2">
              <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl lg:text-5xl">
                About Yogesh Bhaiya
              </h2>
              <p className="text-slate-700 text-base md:text-xl">
                Dedicated MBBS student with expertise in Biology, particularly Zoology. Committed to mentoring NEET
                aspirants through clear explanations, effective guidance, and motivational support.
              </p>
            </div>
          </div>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-bold">Education & Experience</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">3rd Year MBBS Student (8/10 GPA)</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Biology Tutor (Zoology) at Local Coaching Classes</span>
                    <p className="text-slate-700">
                      Taught NEET aspirants, simplifying complex topics and mentoring students in study strategies.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">YouTube Content Creator & Mentor</span>
                    <p className="text-slate-700">
                      Created educational content on NEET preparation, MBBS life, and motivation.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">NEET Counselor</span>
                    <p className="text-slate-700">
                      Helped over 3,000 students with NEET 2024 counselling and college admissions.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-bold">Achievements & Skills</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Secured 92% in Class 12 (CBSE)</span>
                </div>
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Cleared NEET and secured MBBS admission</span>
                </div>
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Completed 1st & 2nd year MBBS With First Division</span>
                </div>
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Received Pharmacovigilance Award</span>
                </div>
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Excellent communication skills</span>
                </div>
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Strong honesty and integrity</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <div className="space-y-2 max-w-[800px]">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Scholarship Assistance</h2>
              <p className="text-slate-700 md:text-xl">
                We have direct connections with scholarship departments in Madhya Pradesh
              </p>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4 mx-auto">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-center mb-2">Medhavi Yojana</h3>
                <p className="text-slate-700 text-center mb-4">
                  Get expert guidance on applying for the Medhavi Yojana scholarship program for medical students in MP.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Application form assistance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Document verification</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Follow-up with department</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4 mx-auto">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-center mb-2">Post Metric Scholarship</h3>
                <p className="text-slate-700 text-center mb-4">
                  Complete assistance with Post Metric Scholarship application process and documentation.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Eligibility verification</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Online application support</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Status tracking</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4 mx-auto">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-center mb-2">Other Scholarship Programs</h3>
                <p className="text-slate-700 text-center mb-4">
                  Information and guidance on various other state and central government scholarship schemes.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Central sector scholarships</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>State-specific schemes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Private scholarships</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="flex justify-center mt-8">
            <Button size="lg" asChild>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                Get Scholarship Guidance
              </a>
            </Button>
          </div>
        </div>
      </section>

{/* Affordable Membership Plans Section */}
<section className="w-full py-8 sm:py-12 md:py-16 lg:py-24 bg-slate-50">
  <div className="container px-3 sm:px-4 md:px-6 max-w-7xl mx-auto">
    {/* Header Section */}
    <div className="flex flex-col items-center justify-center space-y-3 sm:space-y-4 text-center mb-8 sm:mb-10 md:mb-12">
      <div className="inline-flex items-center rounded-full px-3 py-1.5 text-xs sm:text-sm font-semibold bg-orange-100 text-orange-700 border border-orange-200">
        <CheckCircle className="mr-1.5 h-3 w-3 sm:h-3.5 sm:w-3.5" />
        <span>Affordable for Every Student</span>
      </div>
      <div className="space-y-2 sm:space-y-3 max-w-[90%] sm:max-w-[900px]">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
          Affordable Membership Program
        </h2>
        <div className="text-slate-700 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed space-y-2">
          <p>
            🎯 We know that not every student can afford full counselling — but every student deserves the right
            guidance.
          </p>
          <p className="hidden sm:block">
            That's why we've launched our Affordable Membership Program for NEET UG aspirants:
          </p>
        </div>
      </div>
    </div>

    {/* Plans Grid - Mobile First Responsive */}
    <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto mb-8 sm:mb-10 md:mb-12">
      {/* ₹299 Plan - Premium with Mobile Optimizations */}
      <div className="relative group md:col-span-2 lg:col-span-1">
        {/* Glow Effect - Reduced on mobile for performance */}
        <div className="absolute -inset-0.5 sm:-inset-1 bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-xl sm:rounded-2xl blur-sm opacity-40 sm:opacity-60 group-hover:opacity-70 sm:group-hover:opacity-80 transition-opacity duration-300 sm:duration-500"></div>

        <Card className="relative flex flex-col h-full overflow-hidden border-0 bg-white shadow-lg sm:shadow-xl group-hover:shadow-xl sm:group-hover:shadow-2xl transition-shadow duration-300">
          {/* Top Border */}
          <div className="relative h-2 sm:h-3 bg-gradient-to-r from-green-400 via-green-500 to-green-600 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
          </div>

          <CardContent className="p-4 sm:p-6 md:p-8 flex-1 flex flex-col relative">
            {/* Background Pattern - Subtle on mobile */}
            <div className="absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-gradient-to-br from-green-50 to-transparent rounded-full opacity-20 sm:opacity-30 -mr-8 sm:-mr-12 md:-mr-16 -mt-8 sm:-mt-12 md:-mt-16"></div>

            <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6 md:mb-8 relative z-10">
              {/* Mobile-First Badge Layout */}
              <div className="flex flex-col gap-2 sm:gap-3">
                <div className="inline-flex px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold bg-gradient-to-r from-green-100 to-green-50 text-green-700 rounded-full border border-green-200 shadow-sm w-fit">
                  Perfect for Guidance
                </div>

                {/* Popular Badge - Touch Friendly */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-lg shadow-md w-fit">
                  <span className="text-xs sm:text-sm">🔥</span>
                  <span>MOST POPULAR</span>
                </div>
              </div>

              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                Basic Guidance Plan
              </h3>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
                  ₹299
                </span>
                <span className="text-slate-600 font-medium text-sm sm:text-base md:text-lg">only</span>
              </div>

              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Perfect for students who only need expert guidance on college selection
              </p>
            </div>

            {/* Features List - Mobile Optimized */}
            <ul className="space-y-2.5 sm:space-y-3 md:space-y-4 mb-4 sm:mb-6 md:mb-8 flex-1">
              <li className="flex items-start gap-2.5 sm:gap-3 md:gap-4">
                <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mt-0.5 shadow-sm">
                  <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 text-white" />
                </div>
                <span className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  A complete 30-minute video explaining step-by-step choice filling
                </span>
              </li>
              <li className="flex items-start gap-2.5 sm:gap-3 md:gap-4">
                <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mt-0.5 shadow-sm">
                  <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 text-white" />
                </div>
                <span className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  Your personalized final choice list, based on your NEET rank
                </span>
              </li>
              <li className="flex items-start gap-2.5 sm:gap-3 md:gap-4">
                <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mt-0.5 shadow-sm">
                  <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 text-white" />
                </div>
                <span className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  Includes best priority list for both Government and Private colleges
                </span>
              </li>
              <li className="flex items-start gap-2.5 sm:gap-3 md:gap-4">
                <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mt-0.5 shadow-sm">
                  <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 text-white" />
                </div>
                <span className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  Designed to ensure you get the best possible college as per your marks and budget
                </span>
              </li>
            </ul>

            {/* CTA Button - Touch Optimized */}
            <Button
              size="lg"
              className="w-full mt-auto bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 active:from-green-700 active:to-green-800 shadow-lg hover:shadow-xl transition-all duration-300 text-white font-semibold py-3 sm:py-4 text-sm sm:text-base min-h-[48px] touch-manipulation"
              asChild
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                <span>Get Started - ₹299</span>
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* ₹599 Plan - Mobile Optimized */}
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl border border-slate-200 bg-white">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2"></div>
        <CardContent className="p-4 sm:p-6 md:p-8 flex-1 flex flex-col">
          <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6 md:mb-8">
            <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold bg-blue-100 text-blue-700 rounded-full w-fit border border-blue-200">
              <Star className="mr-1.5 h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>Great Value</span>
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-tight">
              Personal Mentorship Plan
            </h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600">₹599</span>
              <span className="text-slate-600 font-medium text-sm sm:text-base">only</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Ideal for students who want personal mentorship
            </p>
          </div>

          <ul className="space-y-2.5 sm:space-y-3 md:space-y-4 mb-4 sm:mb-6 md:mb-8 flex-1">
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-blue-600" />
              </div>
              <span className="font-medium text-gray-700 text-sm sm:text-base">Everything from the ₹299 plan</span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-blue-600" />
              </div>
              <span className="text-gray-700 text-sm sm:text-base">
                1-to-1 personal interaction with Yogesh Bhaiya
              </span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-blue-600" />
              </div>
              <span className="text-gray-700 text-sm sm:text-base">
                Access to personal contact number (for urgent guidance only)
              </span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-blue-600" />
              </div>
              <span className="text-gray-700 text-sm sm:text-base">
                Join our Zoom meetings to ask your doubts live
              </span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-blue-600" />
              </div>
              <span className="text-gray-700 text-sm sm:text-base">
                Priority WhatsApp support during counselling
              </span>
            </li>
          </ul>

          <Button
            size="lg"
            className="w-full mt-auto bg-blue-600 hover:bg-blue-700 transition-all duration-300 hover:shadow-lg py-3 sm:py-4 text-sm sm:text-base min-h-[48px] touch-manipulation"
            asChild
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
              <span>Get Started - ₹599</span>
            </a>
          </Button>
        </CardContent>
      </Card>

      {/* ₹999 Plan - Mobile Optimized */}
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl border border-slate-200 bg-white md:col-span-2 lg:col-span-1">
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-2"></div>
        <CardContent className="p-4 sm:p-6 md:p-8 flex-1 flex flex-col">
          <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6 md:mb-8">
            <div className="inline-flex px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold bg-purple-100 text-purple-700 rounded-full w-fit border border-purple-200">
              Complete Package
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-tight">
              Everything Included Plan
            </h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-600">₹999</span>
              <span className="text-slate-600 font-medium text-sm sm:text-base">only</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Complete counselling package with all premium features
            </p>
          </div>

          <ul className="space-y-2.5 sm:space-y-3 md:space-y-4 mb-4 sm:mb-6 md:mb-8 flex-1">
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-purple-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-purple-600" />
              </div>
              <span className="font-medium text-gray-700 text-sm sm:text-base">
                Everything from ₹299 and ₹599 plans
              </span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-purple-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-purple-600" />
              </div>
              <span className="text-gray-700 text-sm sm:text-base">
                Dedicated counselor assigned throughout the process
              </span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-purple-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-purple-600" />
              </div>
              <span className="text-gray-700 text-sm sm:text-base">
                College visit coordination and campus insights
              </span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-purple-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-purple-600" />
              </div>
              <span className="text-gray-700 text-sm sm:text-base">
                Document verification and submission assistance
              </span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-purple-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-purple-600" />
              </div>
              <span className="text-gray-700 text-sm sm:text-base">Scholarship application complete guidance</span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-purple-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-purple-600" />
              </div>
              <span className="text-gray-700 text-sm sm:text-base">
                24/7 WhatsApp support until admission confirmation
              </span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-purple-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
                <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-purple-600" />
              </div>
              <span className="text-gray-700 text-sm sm:text-base">
                Access to exclusive college network and senior mentorship
              </span>
            </li>
          </ul>

          <Button
            size="lg"
            className="w-full mt-auto bg-purple-600 hover:bg-purple-700 transition-all duration-300 hover:shadow-lg py-3 sm:py-4 text-sm sm:text-base min-h-[48px] touch-manipulation"
            asChild
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
              <span>Get Started - ₹999</span>
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>

    {/* Bottom Section - Mobile Optimized */}
    <div className="text-center">
      <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-md sm:shadow-lg max-w-4xl mx-auto">
        <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Why Choose Our Affordable Plans?</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="flex flex-col items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg hover:bg-slate-50 transition-colors">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            </div>
            <span className="font-medium text-sm sm:text-base text-center">No hidden charges</span>
          </div>
          <div className="flex flex-col items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg hover:bg-slate-50 transition-colors">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            </div>
            <span className="font-medium text-sm sm:text-base text-center">Expert guidance guaranteed</span>
          </div>
          <div className="flex flex-col items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg hover:bg-slate-50 transition-colors">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            </div>
            <span className="font-medium text-sm sm:text-base text-center">Proven success record</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Plans Section */}
      <section id="plans" className="w-full py-12 md:py-24 lg:py-32 bg-slate-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <div className="space-y-2 max-w-[800px]">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Counselling Plans</h2>
              <p className="text-slate-700 md:text-xl">Choose the right plan for your NEET counselling needs</p>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:gap-12 max-w-4xl mx-auto">
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <div className="bg-primary h-1"></div>
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="space-y-2 mb-4">
                  <div className="inline-flex px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-primary rounded-full">
                    Limited Offer
                  </div>
                  <h3 className="text-2xl font-bold">Early Bird Plan</h3>
                  <p className="text-4xl font-bold text-primary">₹2,499</p>
                  <p className="text-slate-600">Limited to first 100 students</p>
                </div>
                <ul className="space-y-2 mb-6 flex-1">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Personalized college selection guidance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>WhatsApp support throughout the counselling process</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Assistance from students in MP medical colleges</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Document verification guidance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Scholarship application assistance (Medhavi Yojana, Post Metric, etc.)</span>
                  </li>
                </ul>
                <Button size="lg" className="w-full mt-auto" asChild>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Get Started on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <div className="bg-primary h-1"></div>
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="space-y-2 mb-4">
                  <div className="inline-flex px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-primary rounded-full">
                    Popular
                  </div>
                  <h3 className="text-2xl font-bold">Standard Plan</h3>
                  <p className="text-4xl font-bold text-primary">₹2,899</p>
                  <p className="text-slate-600">After first 100 students</p>
                </div>
                <ul className="space-y-2 mb-6 flex-1">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>All features of Early Bird Plan</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Priority WhatsApp support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Extended support during admission process</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>College-specific insights and tips</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Scholarship application assistance (Medhavi Yojana, Post Metric, etc.)</span>
                  </li>
                </ul>
                <Button size="lg" className="w-full mt-auto" asChild>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Get Started on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Career counselling Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <div className="space-y-2 max-w-[800px]">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Career Counselling</h2>
              <p className="text-slate-700 md:text-xl">
                Professional guidance to help you make informed decisions about your medical career
              </p>
            </div>
          </div>
          <div className="grid gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Why Career Counselling Matters</h3>
              <p className="text-slate-700">
                Medical education is a significant investment of time and resources. Our career counselling service helps
                you navigate the complex landscape of medical specializations, career paths, and opportunities.
              </p>
              <ul className="space-y-3 mt-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Personalized Guidance</span>
                    <p className="text-sm text-slate-700">
                      One-on-one sessions tailored to your specific interests, strengths, and goals
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Specialization Insights</span>
                    <p className="text-sm text-slate-700">
                      Detailed information about various medical specializations and their future prospects
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Career Roadmap</span>
                    <p className="text-sm text-slate-700">
                      Step-by-step plan for achieving your career goals in the medical field
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Skill Assessment</span>
                    <p className="text-sm text-slate-700">
                      Identify your strengths and areas for improvement to excel in your chosen path
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <Card className="overflow-hidden border-slate-200">
              <CardContent className="p-0">
                <div className="bg-primary p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Career Counselling Package</h3>
                  <p className="text-lg font-medium">₹999 Only</p>
                  <p className="text-sm opacity-90 mt-1">Limited time offer</p>
                </div>
                <div className="p-6 space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>60-minute personalized counselling session</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Detailed career roadmap document</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Specialization recommendation report</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>2 weeks of follow-up support via WhatsApp</span>
                    </li>
                  </ul>
                  <Button size="lg" className="w-full mt-4" asChild>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Book Your Session Now
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-3 md:space-y-4 text-center mb-6 md:mb-8">
            <div className="space-y-2 max-w-[800px] px-2">
              <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl lg:text-5xl">
                Our Specialized Services
              </h2>
              <p className="text-slate-700 text-base md:text-xl">
                Comprehensive support for all types of NEET admissions
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3 lg:gap-8 max-w-5xl mx-auto">
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4 mx-auto">
                  <UserPlus className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-center mb-2">One-to-One Interaction</h3>
                <p className="text-slate-700 text-center mb-4">
                  Personalized counselling sessions with College Students to address your specific needs and concerns.
                </p>
                <ul className="space-y-2 text-sm mt-auto">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Direct WhatsApp access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Personalized strategy</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Individual doubt clearing</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4 mx-auto">
                  <Building className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-center mb-2">Campus Insights</h3>
                <p className="text-slate-700 text-center mb-4">
                  Exclusive access to real campus information not available on any other platform.
                </p>
                <ul className="space-y-2 text-sm mt-auto">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>College tour videos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Unfiltered campus reality</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Student network in all MP colleges</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Zoom meetings with current students</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Senior-junior mentorship program</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4 mx-auto">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-center mb-2">NRI Quota Assistance</h3>
                <p className="text-slate-700 text-center mb-4">
                  Specialized guidance for NRI students seeking admission through the NRI quota in medical colleges.
                </p>
                <ul className="space-y-2 text-sm mt-auto">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>NRI documentation help</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>College-specific NRI requirements</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Fee structure guidance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Network in all MP colleges</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4 mx-auto">
                  <School className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-center mb-2">Management Quota Team</h3>
                <p className="text-slate-700 text-center mb-4">
                  Dedicated team to help you secure admission through management quota in private medical colleges.
                </p>
                <ul className="space-y-2 text-sm mt-auto">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>College management contacts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Seat availability updates</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Admission process assistance</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Virtual Campus Tours */}
          <div className="mt-12 bg-white p-6 rounded-lg max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-4">College Network & Virtual Tours</h3>
                <p className="text-slate-700 mb-4">
                  We have students in all medical colleges across MP who provide real insights and exclusive information
                  not available elsewhere.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Video className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">College Tour Videos</span>
                      <p className="text-sm text-slate-700">
                        Exclusive footage showing the real campus environment, facilities, and infrastructure.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">Zoom Meetings with Students</span>
                      <p className="text-sm text-slate-700">
                        Direct interaction with current students to get honest answers about college life.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Building className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">Unfiltered Campus Reality</span>
                      <p className="text-sm text-slate-700">
                        Learn about the dark reality and challenges of each campus that other platforms won't show you.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">Lifelong Mentorship Network</span>
                      <p className="text-sm text-slate-700">
                        We connect newly admitted students with seniors who provide guidance throughout their entire
                        MBBS journey.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="w-full md:w-auto md:flex-shrink-0">
                <div className="bg-slate-50 p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-center mb-3">Our College Network</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-primary" />
                      <span>GMC Bhopal</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-primary" />
                      <span>MGM Indore</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-primary" />
                      <span>AIIMS Bhopal</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-primary" />
                      <span>SSMC Rewa</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-primary" />
                      <span>GMC Jabalpur</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-primary" />
                      <span>And 45+ more</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 text-center">
              <Button size="lg" asChild>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Get Exclusive College Insights
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How We Help Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-3 md:space-y-4 text-center mb-6 md:mb-8">
            <div className="space-y-2 max-w-[800px] px-2">
              <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl lg:text-5xl">
                How We Transform Your NEET Journey
              </h2>
              <p className="text-slate-700 text-base md:text-xl">
                We don't just guide you, we empower you to secure your dream medical college
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-4 max-w-5xl mx-auto">
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-6 flex-1 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Stress-Free Process</h3>
                <p className="text-sm text-slate-700">
                  We handle the complex paperwork, deadlines, and verification processes so you can focus on preparing
                  for your medical journey.
                </p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-6 flex-1 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Strategic College Selection</h3>
                <p className="text-sm text-slate-700">
                  We analyze your score, rank, and preferences to create a strategic college selection list that
                  maximizes your chances of admission.
                </p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-6 flex-1 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Real-Time Updates</h3>
                <p className="text-sm text-slate-700">
                  Get instant updates on seat availability, cutoffs, and important deadlines directly on WhatsApp to
                  make timely decisions.
                </p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-6 flex-1 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                  <Headphones className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">24/7 Support</h3>
                <p className="text-sm text-slate-700">
                  Our team of counselors from all MP medical colleges is available round the clock to address your
                  queries and concerns.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-12 bg-slate-50 p-6 rounded-lg max-w-3xl mx-auto shadow-sm">
            <h3 className="text-xl font-bold mb-4 text-center">Our Counselling Success Formula</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <span className="font-bold text-primary">1</span>
                </div>
                <span className="font-medium">Personalized Strategy</span>
              </div>
              <div className="hidden md:block text-slate-300">→</div>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <span className="font-bold text-primary">2</span>
                </div>
                <span className="font-medium">Expert Guidance</span>
              </div>
              <div className="hidden md:block text-slate-300">→</div>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <span className="font-bold text-primary">3</span>
                </div>
                <span className="font-medium">Secured Admission</span>
              </div>
            </div>
            <div className="mt-6 px-4 text-center">
              <Button size="lg" asChild className="w-full max-w-md mx-auto text-sm sm:text-base px-4 sm:px-6">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                  <span className="whitespace-normal sm:whitespace-nowrap">Get Expert Counselling Today</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-3 md:space-y-4 text-center mb-6 md:mb-8">
            <div className="space-y-2 max-w-[800px] px-2">
              <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl lg:text-5xl">How It Works</h2>
              <p className="text-slate-700 text-base md:text-xl">
                Simple process to get the best guidance for your NEET counselling
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            <div className="flex flex-col items-center text-center space-y-3 relative">
              <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-primary/10 relative">
                <span className="text-lg md:text-xl font-bold text-primary">1</span>
                <div className="absolute -right-8 top-1/2 h-0.5 w-8 bg-slate-200 hidden lg:block"></div>
              </div>
              <h3 className="text-base md:text-lg font-bold">Contact on WhatsApp</h3>
              <p className="text-slate-700 text-xs md:text-sm">
                Reach out to Yogesh Bhaiya on WhatsApp to discuss your NEET score and goals.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 relative">
              <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-primary/10 relative">
                <span className="text-lg md:text-xl font-bold text-primary">2</span>
                <div className="absolute -right-8 top-1/2 h-0.5 w-8 bg-slate-200 hidden lg:block"></div>
              </div>
              <h3 className="text-base md:text-lg font-bold">Choose Your Plan</h3>
              <p className="text-slate-700 text-xs md:text-sm">
                Select the counselling plan that best suits your needs and requirements.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 relative">
              <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-primary/10 relative">
                <span className="text-lg md:text-xl font-bold text-primary">3</span>
                <div className="absolute -right-8 top-1/2 h-0.5 w-8 bg-slate-200 hidden lg:block"></div>
              </div>
              <h3 className="text-base md:text-lg font-bold">Get Expert Guidance</h3>
              <p className="text-slate-700 text-xs md:text-sm">
                Receive personalized counselling and support from our network of students from all MP colleges, both
                private and government.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-primary/10">
                <span className="text-lg md:text-xl font-bold text-primary">4</span>
              </div>
              <h3 className="text-base md:text-lg font-bold">Secure Admission</h3>
              <p className="text-slate-700 text-xs md:text-sm">
                Successfully get admitted to the best medical college based on your score and preferences.
              </p>
            </div>
          </div>
          <div className="flex justify-center mt-12">
            <Button size="lg" asChild>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                Start Your Journey Today
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Counselor Verification Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-3 md:space-y-4 text-center mb-6 md:mb-8">
            <div className="space-y-2 max-w-[800px] px-2">
              <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl lg:text-5xl">
                Our 10-Point Counselor Verification
              </h2>
              <p className="text-slate-700 text-base md:text-xl">
                We ensure all our counselors meet strict quality standards to provide you with the best guidance
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 max-w-5xl mx-auto">
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-4 flex-1 flex flex-col items-center text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 mb-3">
                  <span className="font-bold text-primary">1</span>
                </div>
                <p className="text-sm font-medium">NEET Qualification</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-4 flex-1 flex flex-col items-center text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 mb-3">
                  <span className="font-bold text-primary">2</span>
                </div>
                <p className="text-sm font-medium">Medical College Enrollment</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-4 flex-1 flex flex-col items-center text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 mb-3">
                  <span className="font-bold text-primary">3</span>
                </div>
                <p className="text-sm font-medium">Counselling Experience</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-4 flex-1 flex flex-col items-center text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 mb-3">
                  <span className="font-bold text-primary">4</span>
                </div>
                <p className="text-sm font-medium">Communication Skills</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-4 flex-1 flex flex-col items-center text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 mb-3">
                  <span className="font-bold text-primary">5</span>
                </div>
                <p className="text-sm font-medium">Knowledge Assessment</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-4 flex-1 flex flex-col items-center text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 mb-3">
                  <span className="font-bold text-primary">6</span>
                </div>
                <p className="text-sm font-medium">Background Verification</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-4 flex-1 flex flex-col items-center text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 mb-3">
                  <span className="font-bold text-primary">7</span>
                </div>
                <p className="text-sm font-medium">College Network</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-4 flex-1 flex flex-col items-center text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 mb-3">
                  <span className="font-bold text-primary">8</span>
                </div>
                <p className="text-sm font-medium">Scholarship Knowledge</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-4 flex-1 flex flex-col items-center text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 mb-3">
                  <span className="font-bold text-primary">9</span>
                </div>
                <p className="text-sm font-medium">Ethics & Integrity</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-md border-slate-200">
              <CardContent className="p-4 flex-1 flex flex-col items-center text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 mb-3">
                  <span className="font-bold text-primary">10</span>
                </div>
                <p className="text-sm font-medium">Student Feedback</p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 text-center">
            <p className="text-sm text-slate-600 max-w-2xl mx-auto">
              Our rigorous verification process ensures that you receive guidance only from qualified and experienced
              counselors who understand the NEET admission process thoroughly.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <div className="space-y-2 max-w-[800px]">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-700 md:text-xl">
                Find answers to common questions about our NEET counselling service
              </p>
            </div>
          </div>
          <div className="mx-auto max-w-3xl space-y-3 md:space-y-4 px-2">
            <Card className="border-slate-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold mb-2">How does the WhatsApp counselling work?</h3>
                <p className="text-slate-700 text-sm md:text-base">
                  After you choose a plan, you'll be added to a WhatsApp group where Yogesh Bhaiya and his team will
                  provide personalized guidance based on your NEET score and preferences.
                </p>
              </CardContent>
            </Card>
            <Card className="border-slate-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold mb-2">Who will assist me during the counselling process?</h3>
                <p className="text-slate-700 text-sm md:text-base">
                  Yogesh Bhaiya himself along with a network of current medical students from various colleges across
                  Madhya Pradesh will guide you through the entire process.
                </p>
              </CardContent>
            </Card>
            <Card className="border-slate-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold mb-2">What information do I need to provide?</h3>
                <p className="text-slate-700 text-sm md:text-base">
                  You'll need to share your NEET score, rank, category, and preferences for colleges and locations to
                  receive the most accurate guidance.
                </p>
              </CardContent>
            </Card>
            <Card className="border-slate-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold mb-2">How long will I receive support?</h3>
                <p className="text-slate-700 text-sm md:text-base">
                  Support is provided throughout the entire counselling and admission process until you secure your seat
                  in a medical college.
                </p>
              </CardContent>
            </Card>
            <Card className="border-slate-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold mb-2">Can you help with scholarship applications?</h3>
                <p className="text-slate-700 text-sm md:text-base">
                  Yes, we have direct connections with scholarship departments in MP and can provide complete guidance
                  for Medhavi Yojana, Post Metric Scholarship, and other government scholarship programs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <div className="space-y-2 max-w-[800px]">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Contact Yogesh Bhaiya</h2>
              <p className="text-slate-700 md:text-xl">
                Reach out for any questions or to start your NEET counselling journey
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
            <Card className="border-slate-200 overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-primary p-4 md:p-6 text-white">
                  <h3 className="text-xl md:text-2xl font-bold mb-2">Get in Touch</h3>
                  <p className="text-sm md:text-base">We're here to help you with your NEET counselling needs</p>
                </div>
                <div className="p-4 md:p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-slate-700">9691942247</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-slate-700">kushwahyogesh937@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-slate-700">Bhopal, Madhya Pradesh</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Youtube className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">YouTube</p>
                      <a href="https://www.youtube.com/@Mbbslif.." className="text-primary hover:underline">
                        Yogesh Bhaiya MBBS Wale
                      </a>
                    </div>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-200">
                    <Button size="lg" className="w-full" asChild>
                      <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 h-5 w-5" />
                        Chat on WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Why Choose Yogesh Bhaiya?</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Current MBBS student</span>
                    <p className="text-sm text-slate-700">First-hand knowledge of the admission process</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Extensive college network</span>
                    <p className="text-sm text-slate-700">
                      Students from all MP state colleges, both private and government institutions
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Proven track record</span>
                    <p className="text-sm text-slate-700">Helped over 3,000 students with NEET 2024 counselling</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Scholarship connections</span>
                    <p className="text-sm text-slate-700">Direct connections with MP scholarship departments</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-6 bg-slate-900 text-white">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Yogesh Bhaiya NEET counselling</h3>
              <p className="text-slate-400 text-sm">
                Expert guidance for NEET aspirants to secure admissions in the best medical colleges in Madhya Pradesh.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-slate-400 hover:text-white text-sm">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="#about" className="text-slate-400 hover:text-white text-sm">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#college-predictor" className="text-slate-400 hover:text-white text-sm">
                    College Predictor
                  </Link>
                </li>
                <li>
                  <Link href="#plans" className="text-slate-400 hover:text-white text-sm">
                    Plans
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="text-slate-400 hover:text-white text-sm">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-slate-400">
                  <Phone className="h-4 w-4" />
                  <span>9691942247</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-400">
                  <Mail className="h-4 w-4" />
                  <span>kushwahyogesh937@gmail.com</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-400">
                  <MapPin className="h-4 w-4" />
                  <span>Bhopal, Madhya Pradesh</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left mt-6 md:mt-8 pt-6 md:pt-8 border-t border-slate-800">
            <div>
              <p className="text-xs md:text-sm text-slate-400">
                © 2025 Yogesh Bhaiya NEET counselling. All rights reserved.
              </p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end items-center gap-3 md:gap-4">
              <a href="#" className="text-xs md:text-sm text-slate-400 hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="text-xs md:text-sm text-slate-400 hover:text-white">
                Terms of Service
              </a>
              <div className="flex items-center gap-1 text-xs md:text-sm text-slate-400">
                <span>Coded by</span>
                <a href="https://instagram.com/rachit_o2" className="flex items-center gap-1 hover:text-white">
                  <Instagram className="h-3 w-3 md:h-3.5 md:w-3.5" />
                  <span>@rachit_o2</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
