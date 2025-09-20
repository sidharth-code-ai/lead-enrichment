"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  CheckCircle, 
  Mail, 
  Phone, 
  MessageSquare, 
  Star,
  Zap,
  Shield,
  Clock,
  Users
} from "lucide-react";
import { motion } from "framer-motion";

export function CTA() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const features = [
    { icon: Zap, text: "94% data accuracy guaranteed" },
    { icon: Shield, text: "GDPR compliant and secure" },
    { icon: Clock, text: "Setup in under 5 minutes" },
    { icon: Users, text: "24/7 premium support" }
  ];

  const testimonials = [
    {
      text: "Increased our lead generation by 400% in the first month!",
      author: "Sarah Johnson",
      role: "Marketing Director",
      rating: 5
    },
    {
      text: "The ROI is incredible. Best investment we've made this year.",
      author: "Mike Chen",
      role: "Sales Manager", 
      rating: 5
    },
    {
      text: "Saves us 20+ hours per week on prospecting activities.",
      author: "Jennifer Davis",
      role: "Agency Owner",
      rating: 5
    }
  ];

  return (
    <section id="contact" className="py-24 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Main CTA */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="max-w-4xl mx-auto">
            <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-6">
              <CheckCircle className="h-4 w-4 mr-2" />
              Limited Time Offer
            </Badge>
            
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Ready to <span className="text-gradient">10x Your Leads?</span>
            </h2>
            
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              Join 50,000+ professionals who've already transformed their lead generation. 
              Start your free trial today and see results within 24 hours.
            </p>

            {/* Key Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center space-x-2 justify-center"
                >
                  <feature.icon className="h-5 w-5 text-blue-400" />
                  <span className="text-white/80 text-sm">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Contact Form */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="glass-effect border-white/10 overflow-hidden">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Start Your Free Trial
                  </h3>
                  <p className="text-white/70">
                    No credit card required • 14-day free trial • Cancel anytime
                  </p>
                </div>

                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input
                        placeholder="First Name"
                        className="bg-black/20 border-white/20 text-white placeholder:text-white/50"
                        required
                      />
                      <Input
                        placeholder="Last Name"
                        className="bg-black/20 border-white/20 text-white placeholder:text-white/50"
                        required
                      />
                    </div>
                    
                    <Input
                      type="email"
                      placeholder="Work Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-black/20 border-white/20 text-white placeholder:text-white/50"
                      required
                    />
                    
                    <Input
                      placeholder="Company"
                      className="bg-black/20 border-white/20 text-white placeholder:text-white/50"
                      required
                    />
                    
                    <Input
                      type="tel"
                      placeholder="Phone Number (Optional)"
                      className="bg-black/20 border-white/20 text-white placeholder:text-white/50"
                    />
                    
                    <Textarea
                      placeholder="Tell us about your lead generation goals..."
                      className="bg-black/20 border-white/20 text-white placeholder:text-white/50 min-h-[100px]"
                    />
                    
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold text-lg py-6 group"
                      >
                        Start Free Trial Now
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </motion.div>
                    
                    <p className="text-center text-xs text-white/50">
                      By clicking "Start Free Trial" you agree to our Terms of Service and Privacy Policy
                    </p>
                  </form>
                ) : (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-8"
                  >
                    <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Welcome to LeadScraper Pro!
                    </h3>
                    <p className="text-white/70 mb-4">
                      Check your email for setup instructions and login credentials.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                      className="border-white/30 text-white hover:bg-white/10"
                    >
                      Submit Another Request
                    </Button>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Column - Social Proof & Benefits */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Testimonials */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white mb-4">
                What Our Customers Say
              </h3>
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="glass-effect border-white/10">
                  <CardContent className="p-6">
                    <div className="flex text-yellow-400 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-white/90 italic mb-3">
                      "{testimonial.text}"
                    </blockquote>
                    <div className="text-sm">
                      <div className="font-semibold text-white">{testimonial.author}</div>
                      <div className="text-white/60">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Stats */}
            <Card className="glass-effect border-green-500/20 bg-gradient-to-br from-green-500/5 to-blue-600/5">
              <CardContent className="p-6">
                <h4 className="text-lg font-bold text-white mb-4">
                  Join the Success Stories
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gradient">50K+</div>
                    <div className="text-sm text-white/70">Active Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gradient">10M+</div>
                    <div className="text-sm text-white/70">Leads Generated</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gradient">94%</div>
                    <div className="text-sm text-white/70">Accuracy Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gradient">24/7</div>
                    <div className="text-sm text-white/70">Support</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Options */}
            <Card className="glass-effect border-blue-500/20">
              <CardContent className="p-6">
                <h4 className="text-lg font-bold text-white mb-4">
                  Need Help? We're Here
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-blue-400" />
                    <div>
                      <div className="text-white font-medium">Email Support</div>
                      <div className="text-sm text-white/70">support@leadscraper.pro</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-blue-400" />
                    <div>
                      <div className="text-white font-medium">Phone Support</div>
                      <div className="text-sm text-white/70">1-800-LEADS-PRO</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MessageSquare className="h-5 w-5 text-blue-400" />
                    <div>
                      <div className="text-white font-medium">Live Chat</div>
                      <div className="text-sm text-white/70">Available 24/7</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}