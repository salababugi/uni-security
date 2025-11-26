import { Link } from 'react-router-dom';
import { Shield, Laptop, Lock, Bell, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import logo from '@/assets/unisecure-logo.png';

export default function Landing() {
  const features = [
    {
      icon: Laptop,
      title: 'Device Registration',
      description: 'Students register their laptops with photos and serial numbers for easy identification.',
    },
    {
      icon: Lock,
      title: 'Gate Verification',
      description: 'Guards scan QR codes at entry/exit points to verify device ownership instantly.',
    },
    {
      icon: Bell,
      title: 'Real-time Alerts',
      description: 'Automatic alerts when device mismatches are detected, preventing theft.',
    },
    {
      icon: CheckCircle,
      title: 'Complete Audit Trail',
      description: 'Track all entry and exit logs with timestamps and verification status.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Navbar />
      </motion.div>
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <motion.div
          className="max-w-3xl mx-auto space-y-6"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div
            className="inline-flex items-center justify-center p-6 bg-accent/10 rounded-[2rem] mb-4 shadow-lg border-2 border-accent/20"
            variants={itemVariants}
          >
            <img
              src={logo}
              alt="UniSecure Shield"
              className="h-20 w-20 object-contain"
              style={{ animation: 'none' }}
            />
          </motion.div>
          <motion.h1
            className="text-5xl md:text-6xl font-bold tracking-tight"
            variants={itemVariants}
          >
            Smart Student Entry &<br />
            <span className="text-accent">Laptop Security System</span>
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Secure your campus with automated device verification. Prevent laptop theft with QR-based entry tracking and instant mismatch detection.
          </motion.p>
          <motion.div
            className="flex gap-4 justify-center pt-4"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" asChild className="gap-2 shadow-lg hover:shadow-xl transition-shadow">
                <Link to="/login">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" variant="outline" asChild>
                <Link to="#features">Learn More</Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to secure your campus and protect student devices
          </p>
        </motion.div>
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="transition-all duration-300 hover:shadow-xl h-full">
                <CardHeader>
                  <motion.div
                    className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <feature.icon className="h-6 w-6 text-accent" />
                  </motion.div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Simple three-step process for maximum security
            </p>
          </motion.div>
          <motion.div
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                number: 1,
                title: 'Register Device',
                description: 'Students register their laptops with admin, uploading photos and device details.'
              },
              {
                number: 2,
                title: 'Scan at Gate',
                description: 'Guards scan the QR code on student\'s device at entry and exit points.'
              },
              {
                number: 3,
                title: 'Instant Verification',
                description: 'System verifies ownership instantly and creates alerts if mismatches detected.'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="text-center space-y-4"
                variants={itemVariants}
              >
                <motion.div
                  className="h-16 w-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-2xl font-bold mx-auto"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {step.number}
                </motion.div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="max-w-3xl mx-auto p-8 bg-primary text-primary-foreground shadow-2xl hover:shadow-3xl transition-shadow">
            <CardContent className="space-y-4 pt-6">
              <h2 className="text-3xl font-bold">Ready to Secure Your Campus?</h2>
              <p className="text-lg opacity-90">
                Join universities already protecting their students with UniSecure
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="secondary" asChild className="mt-4">
                  <Link to="/login">Sign In Now</Link>
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 UniSecure | Smart Student Entry & Laptop Security System</p>
          <p className="mt-2">Frontend-only demo with mock data. Backend implementation pending.</p>
        </div>
      </footer>
    </div>
  );
}
