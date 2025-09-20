"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Check, 
  X, 
  Star, 
  Zap, 
  Shield, 
  Clock, 
  DollarSign,
  Users,
  Target,
  BarChart3,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";

export function Comparison() {
  const competitors = [
    {
      name: "LeadScraper Pro",
      logo: "🚀",
      type: "our-solution",
      price: "$49/month",
      features: {
        aiPowered: true,
        dataAccuracy: "94%",
        multiPlatform: true,
        realTimeVerification: true,
        gdprCompliant: true,
        support: "24/7 Premium",
        leadCount: "Unlimited",
        exportFormats: "5+",
        crmIntegration: true,
        analytics: "Advanced",
        trial: "14-day free",
        setup: "< 5 minutes"
      }
    },
    {
      name: "Competitor A",
      logo: "🔵",
      type: "competitor",
      price: "$89/month",
      features: {
        aiPowered: false,
        dataAccuracy: "78%",
        multiPlatform: false,
        realTimeVerification: false,
        gdprCompliant: true,
        support: "Email only",
        leadCount: "10K/month",
        exportFormats: "2",
        crmIntegration: false,
        analytics: "Basic",
        trial: "7-day free",
        setup: "2-3 hours"
      }
    },
    {
      name: "Competitor B",
      logo: "🟡",
      type: "competitor",
      price: "$129/month",
      features: {
        aiPowered: true,
        dataAccuracy: "82%",
        multiPlatform: true,
        realTimeVerification: false,
        gdprCompliant: false,
        support: "Business hours",
        leadCount: "25K/month",
        exportFormats: "3",
        crmIntegration: true,
        analytics: "Standard",
        trial: "No trial",
        setup: "1-2 hours"
      }
    },
    {
      name: "Manual Process",
      logo: "📋",
      type: "manual",
      price: "$0 (time cost)",
      features: {
        aiPowered: false,
        dataAccuracy: "60%",
        multiPlatform: false,
        realTimeVerification: false,
        gdprCompliant: "Depends",
        support: "None",
        leadCount: "~50/day",
        exportFormats: "1",
        crmIntegration: false,
        analytics: "None",
        trial: "Always free",
        setup: "Immediate"
      }
    }
  ];

  const comparisonFeatures = [
    { key: "aiPowered", label: "AI-Powered Lead Discovery", type: "boolean" },
    { key: "dataAccuracy", label: "Data Accuracy Rate", type: "text" },
    { key: "multiPlatform", label: "Multi-Platform Scraping", type: "boolean" },
    { key: "realTimeVerification", label: "Real-Time Verification", type: "boolean" },
    { key: "gdprCompliant", label: "GDPR Compliant", type: "boolean" },
    { key: "support", label: "Customer Support", type: "text" },
    { key: "leadCount", label: "Monthly Lead Limit", type: "text" },
    { key: "exportFormats", label: "Export Formats", type: "text" },
    { key: "crmIntegration", label: "CRM Integration", type: "boolean" },
    { key: "analytics", label: "Analytics & Reporting", type: "text" },
    { key: "trial", label: "Free Trial", type: "text" },
    { key: "setup", label: "Setup Time", type: "text" }
  ];

  const traditionalMethods = [
    {
      method: "Manual LinkedIn Scraping",
      timeRequired: "8+ hours/day",
      accuracy: "60%",
      cost: "High (labor)",
      scalability: "Very Low",
      compliance: "Risky"
    },
    {
      method: "Cold Calling Lists",
      timeRequired: "4+ hours/day",
      accuracy: "45%",
      cost: "Medium",
      scalability: "Low",
      compliance: "Medium"
    },
    {
      method: "Email List Purchases",
      timeRequired: "2 hours/day",
      accuracy: "25%",
      cost: "High (recurring)",
      scalability: "Medium",
      compliance: "Very Risky"
    }
  ];

  const renderFeatureValue = (feature: any, type: string, isOurs: boolean) => {
    if (type === "boolean") {
      return feature ? (
        <Check className={`h-5 w-5 ${isOurs ? 'text-green-400' : 'text-green-500'}`} />
      ) : (
        <X className="h-5 w-5 text-red-500" />
      );
    }
    
    return (
      <span className={`${isOurs ? 'text-blue-400 font-semibold' : 'text-white/70'}`}>
        {feature}
      </span>
    );
  };

  return (
    <section id="pricing" className="py-24 px-4">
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
            Why Choose Us
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            See How We
            <span className="text-gradient block">Stack Up</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Don't just take our word for it. See how LeadScraper Pro compares 
            to competitors and traditional methods side by side.
          </p>
        </motion.div>

        {/* Comparison Tabs */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Tabs defaultValue="competitors" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-black/20 border border-white/10 max-w-md mx-auto">
              <TabsTrigger
                value="competitors"
                className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-white/70"
              >
                <Target className="h-4 w-4 mr-2" />
                vs Competitors
              </TabsTrigger>
              <TabsTrigger
                value="traditional"
                className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-white/70"
              >
                <Clock className="h-4 w-4 mr-2" />
                vs Manual Methods
              </TabsTrigger>
            </TabsList>

            {/* Competitors Comparison */}
            <TabsContent value="competitors" className="mt-8">
              <Card className="glass-effect border-white/10 overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-white text-center text-2xl">
                    Feature Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-white/10">
                          <TableHead className="text-white font-semibold w-64">Feature</TableHead>
                          {competitors.map((competitor) => (
                            <TableHead key={competitor.name} className="text-center min-w-48">
                              <div className="flex flex-col items-center space-y-2">
                                <div className="text-2xl">{competitor.logo}</div>
                                <div className={`font-semibold ${
                                  competitor.type === 'our-solution' 
                                    ? 'text-blue-400' 
                                    : 'text-white'
                                }`}>
                                  {competitor.name}
                                </div>
                                <div className="text-sm text-white/60">{competitor.price}</div>
                                {competitor.type === 'our-solution' && (
                                  <Badge className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-none">
                                    <Star className="h-3 w-3 mr-1" />
                                    Best Value
                                  </Badge>
                                )}
                              </div>
                            </TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {comparisonFeatures.map((feature) => (
                          <TableRow key={feature.key} className="border-white/10">
                            <TableCell className="font-medium text-white">
                              {feature.label}
                            </TableCell>
                            {competitors.map((competitor) => (
                              <TableCell key={competitor.name} className="text-center">
                                {renderFeatureValue(
                                  competitor.features[feature.key as keyof typeof competitor.features],
                                  feature.type,
                                  competitor.type === 'our-solution'
                                )}
                              </TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Traditional Methods Comparison */}
            <TabsContent value="traditional" className="mt-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Traditional Methods */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-white mb-6">Traditional Methods</h3>
                  {traditionalMethods.map((method, index) => (
                    <Card key={index} className="glass-effect border-red-500/20">
                      <CardContent className="p-6">
                        <h4 className="text-white font-semibold mb-4">{method.method}</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-white/70">Time Required:</span>
                            <span className="text-red-400">{method.timeRequired}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Accuracy:</span>
                            <span className="text-red-400">{method.accuracy}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Cost:</span>
                            <span className="text-red-400">{method.cost}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Scalability:</span>
                            <span className="text-red-400">{method.scalability}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/70">Compliance:</span>
                            <span className="text-red-400">{method.compliance}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* LeadScraper Pro Advantages */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-white mb-6">LeadScraper Pro</h3>
                  <Card className="glass-effect border-green-500/20 bg-gradient-to-br from-green-500/5 to-blue-600/5">
                    <CardContent className="p-6">
                      <div className="text-center mb-6">
                        <div className="text-4xl mb-2">🚀</div>
                        <h4 className="text-2xl font-bold text-white">AI-Powered Solution</h4>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-white/70">Time Required:</span>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 text-green-400 mr-2" />
                            <span className="text-green-400 font-semibold">< 30 minutes/day</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-white/70">Accuracy:</span>
                          <div className="flex items-center">
                            <Target className="h-4 w-4 text-green-400 mr-2" />
                            <span className="text-green-400 font-semibold">94%</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-white/70">Cost:</span>
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 text-green-400 mr-2" />
                            <span className="text-green-400 font-semibold">$49/month</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-white/70">Scalability:</span>
                          <div className="flex items-center">
                            <BarChart3 className="h-4 w-4 text-green-400 mr-2" />
                            <span className="text-green-400 font-semibold">Unlimited</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-white/70">Compliance:</span>
                          <div className="flex items-center">
                            <Shield className="h-4 w-4 text-green-400 mr-2" />
                            <span className="text-green-400 font-semibold">GDPR Compliant</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gradient mb-2">2,847%</div>
                          <div className="text-white/70">ROI Improvement vs Manual Methods</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="glass-effect border-blue-500/20">
                    <CardContent className="p-6 text-center">
                      <Users className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                      <h4 className="text-xl font-bold text-white mb-4">
                        Ready to Make the Switch?
                      </h4>
                      <p className="text-white/70 mb-6">
                        Join 50,000+ professionals who've already upgraded from manual methods
                      </p>
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold group">
                        Start Free Trial
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                      <p className="text-xs text-white/50 mt-2">
                        No credit card required • 14-day free trial • Cancel anytime
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-4 gap-6"
        >
          {[
            { icon: Zap, value: "10x", label: "Faster than manual methods" },
            { icon: Target, value: "94%", label: "Data accuracy rate" },
            { icon: DollarSign, value: "$2.8K", label: "Average monthly savings" },
            { icon: Users, value: "50K+", label: "Happy customers" }
          ].map((stat, index) => (
            <div key={index} className="glass-effect rounded-xl p-6 text-center">
              <stat.icon className="h-8 w-8 text-blue-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-sm text-white/70">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}