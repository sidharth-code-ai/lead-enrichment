"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  TrendingUp, 
  Building2, 
  Megaphone, 
  Target, 
  DollarSign,
  Clock,
  BarChart3,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import { motion } from "framer-motion";

export function TargetAudience() {
  const audiences = [
    {
      id: "agencies",
      title: "Digital Agencies",
      icon: Building2,
      subtitle: "Scale client acquisition effortlessly",
      description: "Perfect for agencies managing multiple client campaigns and needing consistent lead flow.",
      challenges: [
        "Managing leads for multiple clients",
        "Scaling operations efficiently",
        "Proving ROI to clients",
        "Maintaining data quality"
      ],
      solutions: [
        "Multi-client dashboard management",
        "White-label reporting features",
        "Bulk lead processing capabilities",
        "Advanced analytics and ROI tracking"
      ],
      benefits: [
        { metric: "300%", label: "Faster lead delivery" },
        { metric: "85%", label: "Cost reduction" },
        { metric: "50+", label: "Clients served" }
      ],
      testimonial: {
        text: "LeadScraper Pro helped us scale from 5 to 50 clients in just 6 months. The quality and speed are unmatched.",
        author: "Sarah Chen",
        role: "Agency Director"
      }
    },
    {
      id: "marketers",
      title: "Growth Marketers",
      icon: TrendingUp,
      subtitle: "Accelerate your growth campaigns",
      description: "Ideal for marketers focused on rapid growth and need high-quality leads for their campaigns.",
      challenges: [
        "Finding qualified leads quickly",
        "Maintaining conversion rates",
        "Limited marketing budgets",
        "Proving campaign effectiveness"
      ],
      solutions: [
        "AI-powered lead scoring",
        "Real-time data verification",
        "Advanced targeting filters",
        "Performance tracking tools"
      ],
      benefits: [
        { metric: "240%", label: "Conversion improvement" },
        { metric: "70%", label: "Time saved" },
        { metric: "450%", label: "ROI increase" }
      ],
      testimonial: {
        text: "Our conversion rates increased by 240% after switching to LeadScraper Pro. The lead quality is incredible.",
        author: "Mike Rodriguez",
        role: "Growth Marketing Manager"
      }
    },
    {
      id: "sales",
      title: "Sales Professionals",
      icon: Target,
      subtitle: "Close more deals with better prospects",
      description: "Built for sales teams and individual professionals who need consistent, qualified leads.",
      challenges: [
        "Cold outreach with low response rates",
        "Spending too much time prospecting",
        "Poor lead data quality",
        "Missed opportunities due to timing"
      ],
      solutions: [
        "Verified contact information",
        "Intent data and timing signals",
        "CRM integration and automation",
        "Personalization data points"
      ],
      benefits: [
        { metric: "180%", label: "Response rate boost" },
        { metric: "60%", label: "More qualified meetings" },
        { metric: "90%", label: "Prospecting time saved" }
      ],
      testimonial: {
        text: "I've tripled my pipeline since using LeadScraper Pro. The verified contact data saves hours of research.",
        author: "Jennifer Smith",
        role: "Enterprise Sales Rep"
      }
    }
  ];

  const useCases = [
    {
      icon: Megaphone,
      title: "Outbound Campaigns",
      description: "Power your email and LinkedIn outreach with verified, high-quality leads."
    },
    {
      icon: Users,
      title: "Account-Based Marketing",
      description: "Target specific companies and decision-makers with precision accuracy."
    },
    {
      icon: BarChart3,
      title: "Market Research",
      description: "Analyze markets, competitors, and identify new opportunities quickly."
    },
    {
      icon: Building2,
      title: "Partnership Development",
      description: "Find potential partners, vendors, and collaboration opportunities."
    }
  ];

  return (
    <section id="benefits" className="py-24 px-4">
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
            Built For Professionals
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Designed for
            <span className="text-gradient block">Your Success</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Whether you're scaling an agency, driving growth, or closing deals, 
            LeadScraper Pro adapts to your specific needs and workflow.
          </p>
        </motion.div>

        {/* Audience Tabs */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <Tabs defaultValue="agencies" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-black/20 border border-white/10">
              {audiences.map((audience) => (
                <TabsTrigger
                  key={audience.id}
                  value={audience.id}
                  className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-white/70"
                >
                  <audience.icon className="h-4 w-4 mr-2" />
                  {audience.title}
                </TabsTrigger>
              ))}
            </TabsList>

            {audiences.map((audience) => (
              <TabsContent key={audience.id} value={audience.id} className="mt-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Left Column - Details */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-3xl font-bold text-white mb-2">
                        {audience.title}
                      </h3>
                      <p className="text-xl text-blue-400 mb-4">{audience.subtitle}</p>
                      <p className="text-white/70 text-lg">{audience.description}</p>
                    </div>

                    {/* Challenges & Solutions */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <Card className="glass-effect border-red-500/20">
                        <CardHeader>
                          <CardTitle className="text-red-400 text-lg">Common Challenges</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {audience.challenges.map((challenge, index) => (
                              <li key={index} className="flex items-start text-sm text-white/70">
                                <span className="text-red-400 mr-2">×</span>
                                {challenge}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>

                      <Card className="glass-effect border-green-500/20">
                        <CardHeader>
                          <CardTitle className="text-green-400 text-lg">Our Solutions</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {audience.solutions.map((solution, index) => (
                              <li key={index} className="flex items-start text-sm text-white/70">
                                <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                                {solution}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Benefits */}
                    <div className="grid grid-cols-3 gap-4">
                      {audience.benefits.map((benefit, index) => (
                        <div key={index} className="text-center">
                          <div className="text-3xl font-bold text-gradient mb-1">
                            {benefit.metric}
                          </div>
                          <div className="text-sm text-white/60">{benefit.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column - Testimonial & CTA */}
                  <div className="space-y-6">
                    <Card className="glass-effect border-blue-500/20">
                      <CardContent className="p-6">
                        <div className="mb-4">
                          <div className="flex text-yellow-400 mb-3">
                            {[...Array(5)].map((_, i) => (
                              <span key={i}>★</span>
                            ))}
                          </div>
                          <blockquote className="text-white italic text-lg leading-relaxed">
                            "{audience.testimonial.text}"
                          </blockquote>
                        </div>
                        <div className="border-t border-white/10 pt-4">
                          <div className="font-semibold text-white">
                            {audience.testimonial.author}
                          </div>
                          <div className="text-sm text-white/60">
                            {audience.testimonial.role}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="glass-effect border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-blue-600/5">
                      <CardContent className="p-6 text-center">
                        <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-4" />
                        <h4 className="text-xl font-bold text-white mb-2">
                          Start Free Trial
                        </h4>
                        <p className="text-white/70 mb-4">
                          Join thousands of {audience.title.toLowerCase()} already using LeadScraper Pro
                        </p>
                        <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold group">
                          Get Started Free
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                        <p className="text-xs text-white/50 mt-2">
                          No credit card required • 14-day free trial
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>

        {/* Use Cases */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Popular Use Cases
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => (
              <Card key={index} className="glass-effect border-white/10 hover:border-blue-500/30 transition-all duration-300 card-hover">
                <CardContent className="p-6 text-center">
                  <useCase.icon className="h-8 w-8 text-blue-400 mx-auto mb-4" />
                  <h4 className="font-semibold text-white mb-2">{useCase.title}</h4>
                  <p className="text-sm text-white/70">{useCase.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}