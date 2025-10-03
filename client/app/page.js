"use client";

import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  Leaf, 
  CheckCircle, 
  TrendingUp, 
  Camera, 
  BarChart, 
  Award, 
  Users 
} from "lucide-react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import heroImage from "../public/assets/hero-plants.jpg";

const Home = () => {
  const features = [
    { icon: Camera, title: "AI-Powered Analysis", description: "Upload plant photos and get instant health diagnostics using advanced AI technology" },
    { icon: CheckCircle, title: "Weekly Monitoring", description: "Track your plant's progress with weekly check-ins and detailed health reports" },
    { icon: BarChart, title: "Growth Analytics", description: "Visualize your plant care journey with comprehensive analytics and insights" },
    { icon: Award, title: "Reward System", description: "Earn seeds for consistent plant care and unlock achievements" },
    { icon: Leaf, title: "Organic Remedies", description: "Get personalized organic treatment recommendations for plant issues" },
    { icon: TrendingUp, title: "Progress Tracking", description: "Compare weekly images and see your plants thrive over time" },
  ];

  const teamMembers = [
    { name: "Navinisha M", avatar: "https://img.freepik.com/premium-vector/stylish-avatar-beautiful-woman-carrying-school-bag-ideal-elearning-websites-education_1322553-72655.jpg" },
    { name: "Mahalakshmi S", avatar: "https://img.freepik.com/premium-vector/young-teenage-school-girl-holding-textbooks-casual-outfit_1275766-3543.jpg?semt=ais_hybrid&w=740&q=80" },
    { name: "Malini M", avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqoYPCuIez4TGb6pXuQk7uGjpWY6ngWrwQreI1_347VoltsaB3NKJWbzlD_0h3Wr4UoHA&usqp=CAU" },
    { name: "Dharani A", avatar: "https://img.freepik.com/free-vector/young-woman-long-hair-character_24877-82846.jpg?semt=ais_hybrid&w=740&q=80" },
  ];

  const mentors = [
    { name: "Mr. Anbarasan R", role: "Assistant Professor", avatar: "https://img.favpng.com/2/18/5/avatar-education-professor-user-profile-faculty-png-favpng-cnFGrmqjpj6Sb1D54WuaR2Ssa.jpg" },
    { name: "Mr. Narasimha Guptha K", role: "Assistant Professor", avatar: "https://img.favpng.com/2/18/5/avatar-education-professor-user-profile-faculty-png-favpng-cnFGrmqjpj6Sb1D54WuaR2Ssa.jpg" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                Care for Your Plants, Earn Rewards
              </h1>
              <p className="text-xl text-gray-600">
                Track your plant&apos;s health, get expert advice, and earn seeds for being a great plant parent
              </p>
              <div className="flex gap-4">
                <Link
                  href="/signup"
                  className="flex items-center px-6 py-3 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
                >
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="/dashboard"
                  className="px-6 py-3 rounded-lg border border-emerald-600 text-emerald-600 hover:bg-emerald-50 transition"
                >
                  View Demo
                </Link>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={heroImage}
                alt="Beautiful healthy plants"
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-7xl text-center space-y-6">
          <h2 className="text-4xl font-bold text-gray-900">About PlantCare</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            PlantCare is an innovative plant health monitoring system that combines artificial intelligence 
            with organic farming practices. Our platform helps plant enthusiasts track their plants&apos; health 
            through weekly photo uploads, providing detailed analysis and personalized care recommendations. 
            We believe in sustainable plant care and reward users with &quot;seeds&quot; for their dedication, creating 
            a gamified experience that encourages consistent plant maintenance.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            By leveraging advanced image recognition technology, PlantCare can detect diseases, damage, and 
            overall plant health, suggesting organic remedies to keep your plants thriving naturally.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            Key Features
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Everything you need to become a better plant parent
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-lg hover:shadow-lg transition-all hover:-translate-y-1 bg-white border border-gray-200"
              >
                <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the talented individuals who brought PlantCare to life
            </p>
          </div>

          {/* Team Members */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-center mb-8 text-gray-900">Project Team</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="p-6 text-center rounded-lg hover:shadow-lg transition-shadow bg-white border border-gray-200">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="h-24 w-24 rounded-full mx-auto mb-4"
                  />
                  <h4 className="font-semibold text-lg text-gray-900">{member.name}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Mentors */}
          <div>
            <h3 className="text-2xl font-semibold text-center mb-8 text-gray-900">Project Mentors</h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {mentors.map((mentor, index) => (
                <div key={index} className="p-8 rounded-lg hover:shadow-lg transition-shadow bg-white border border-gray-200">
                  <div className="flex items-center gap-4">
                    <img
                      src={mentor.avatar}
                      alt={mentor.name}
                      className="h-20 w-20 rounded-full"
                    />
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900">{mentor.name}</h4>
                      <p className="text-sm text-emerald-600 font-medium">{mentor.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-emerald-600 text-white">
        <div className="container mx-auto max-w-7xl text-center space-y-6">
          <Users className="h-16 w-16 mx-auto mb-4 opacity-90" />
          <h2 className="text-4xl font-bold">Ready to Start Your Plant Care Journey?</h2>
          <p className="text-lg opacity-90">
            Join thousands of plant lovers who are already using PlantCare to maintain healthy, 
            thriving plants. Start earning seeds today!
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link
              href="/signup"
              className="px-6 py-3 rounded-lg bg-white text-emerald-600 hover:bg-gray-100 transition"
            >
              Create Free Account <ArrowRight className="ml-2 h-4 w-4 inline-block" />
            </Link>
            <Link
              href="/login"
              className="px-6 py-3 rounded-lg border-2 border-white text-white hover:bg-white hover:text-emerald-600 transition"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
