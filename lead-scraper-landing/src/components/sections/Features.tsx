"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Target, 
  Zap, 
  Shield, 
  Globe, 
  BarChart3, 
  Filter, 
  Download, 
  RefreshCw,
  Mail,
  Phone,
  Building
} from "lucide-react";
import { motion } from "framer-motion";

export function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Lead Discovery",
      description: "Advanced machine learning algorithms identify high-quality prospects with 94% accuracy, automatically filtering out irrelevant contacts.",
      benefits: ["Save 15+ hours per week", "94% accuracy rate", "Smart pattern recognition"],
      badge: "AI Powered"
    },
    {
      icon: Target,
      title: "Precision Targeting",
      description: "Target leads by industry, company size, location, job title, and 50+ other criteria. Find exactly who you're looking for.",
      benefits: ["50+ targeting filters", "Real-time data", "Custom search criteria"],
      badge: "Advanced"
    },
    {
      icon: Globe,
      title: "Multi-Platform Scraping",
      description: "Extract leads from LinkedIn, Google Maps, industry directories, and 100+ other sources in one unified platform.",
      benefits: ["100+ data sources", "Unified dashboard", "Cross-platform sync"],
      badge: "Popular"
    },
    {
      icon: Shield,
      title: "GDPR Compliant & Secure",
      description: "Full compliance with data protection regulations. Enterprise-grade security ensures your data is always protected.",
      benefits: ["GDPR compliant", "Enterprise security", "Data encryption"],
      badge: "Secure"
    },
    {
      icon: Zap,
      title: "Real-Time Data Verification",
      description: "Instantly verify email addresses, phone numbers, and social profiles. Get clean, accurate data every time.",
      benefits: ["99% email accuracy", "Phone verification", "Social validation"],
      badge: "Verified"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Track campaign performance with detailed analytics. Optimize your outreach strategy with data-driven insights.",
      benefits: ["ROI tracking", "Performance metrics", "A/B testing"],
      badge: "Analytics"
    },
    {
      icon: Filter,
      title: "Smart Duplicate Removal",
      description: "Automatically detect and remove duplicates across all your campaigns and databases. Keep your data clean.",
      benefits: ["Auto deduplication", "Cross-campaign cleanup", "Data integrity"],
      badge: "Smart"
    },
    {
      icon: Download,
      title: "Multiple Export Formats",
      description: "Export leads in CSV, Excel, JSON, or integrate directly with your CRM. Flexible data delivery options.",
      benefits: ["5+ export formats", "CRM integrations", "API access"],
      badge: "Flexible"
    },
    {
      icon: RefreshCw,
      title: "Auto-Update & Enrichment",
      description: "Keep your lead database fresh with automatic updates and data enrichment. Never miss a contact change.",
      benefits: ["Auto data refresh", "Profile enrichment", "Change notifications"],
      badge: "Dynamic"
    }
  ];

  const contactTypes = [
    { icon: Mail, label: "Email Addresses", accuracy: "99%" },
    { icon: Phone, label: "Phone Numbers", accuracy: "95%" },
    { icon: Building, label: "Company Data", accuracy: "97%" },
  ];

  return (
    <section id="features" className="py-24 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 mb-6">
            Powerful Features
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Everything You Need to
            <span className="text-gradient block">Dominate Lead Generation</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Our comprehensive suite of tools transforms how you find, verify, and manage leads. 
            Built for agencies, marketers, and sales professionals who demand results.
          </p>
        </motion.div>

        {/* Contact Types Overview */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {contactTypes.map((type, index) => (
            <div key={index} className="glass-effect rounded-xl p-6 text-center">
              <type.icon className="h-8 w-8 text-blue-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">{type.label}</h3>
              <div className="text-2xl font-bold text-green-400">{type.accuracy}</div>
              <div className="text-sm text-white/60">Accuracy Rate</div>
            </div>
          ))}
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="glass-effect border-white/10 hover:border-blue-500/30 transition-all duration-300 card-hover h-full">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-lg bg-blue-500/20">
                      <feature.icon className="h-6 w-6 text-blue-400" />
                    </div>
                    <Badge 
                      variant="outline" 
                      className="border-blue-500/30 text-blue-300 text-xs"
                    >
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-white text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/70 mb-4 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="space-y-2">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-blue-400 mr-3"></div>
                        <span className="text-white/80">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to 10x Your Lead Generation?
            </h3>
            <p className="text-white/70 mb-6">
              Join 50,000+ professionals who trust LeadScraper Pro for their lead generation needs.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
            >
              Start Your Free Trial
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}