import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Search, FileText, Users, AlertTriangle, CheckCircle, Phone } from "lucide-react";
import heroImage from "@/assets/hero-cyberpulse.jpg";
import reportCrimeIcon from "@/assets/report-crime-icon.jpg";
import misinformationIcon from "@/assets/misinformation-icon.jpg";

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-primary text-primary-foreground py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={heroImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-white">CyberPulse</h1>
            <p className="text-xl lg:text-2xl text-primary-foreground/90">
              Secure Platform for Cyber Crime Reporting and Misinformation Detection
            </p>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Bridging the gap between victims, law enforcement, and NGOs with structured reporting, 
              automated fact-checking, and data-driven insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/report-crime">
                <Button size="xl" variant="cta" className="w-full sm:w-auto bg-white text-primary hover:bg-white/90">
                  <FileText className="mr-2 h-5 w-5" />
                  Report Cyber Crime
                </Button>
              </Link>
              <Link to="/check-misinformation">
                <Button size="xl" className="w-full sm:w-auto bg-secondary hover:bg-secondary/90">
                  <Search className="mr-2 h-5 w-5" />
                  Check Misinformation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-foreground mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools to combat cyber threats and misinformation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Report Crime Card */}
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                  <img 
                    src={reportCrimeIcon} 
                    alt="Report Cyber Crime" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-6 w-6 text-primary" />
                  Cyber Crime Reporting
                </CardTitle>
                <CardDescription>
                  File structured complaints with evidence upload and real-time tracking
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Anonymous reporting option for victim protection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Upload screenshots, documents, and evidence files</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Track case status from submission to resolution</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Direct assignment to law enforcement and NGOs</span>
                  </li>
                </ul>
                <Link to="/report-crime" className="block pt-4">
                  <Button className="w-full" size="lg">File a Report</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Misinformation Detection Card */}
            <Card className="border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                  <img 
                    src={misinformationIcon} 
                    alt="Check Misinformation" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-6 w-6 text-secondary" />
                  Misinformation Detection
                </CardTitle>
                <CardDescription>
                  Verify news, links, and content against fact-checking databases
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Submit text, URLs, and images for verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>AI-powered analysis and fact-checking APIs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Cross-reference with verified news sources</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Detailed credibility scores and source links</span>
                  </li>
                </ul>
                <Link to="/check-misinformation" className="block pt-4">
                  <Button variant="secondary" className="w-full" size="lg">Verify Now</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-sm text-muted-foreground">Cases Reported</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">Resolution Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-sm text-muted-foreground">Fact Checks</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-foreground mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple, secure, and efficient process for reporting and verification
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-xl">1. Submit Report</h3>
              <p className="text-muted-foreground">
                Fill out the form with incident details and upload supporting evidence
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-semibold text-xl">2. Review & Assignment</h3>
              <p className="text-muted-foreground">
                Our team verifies and assigns cases to appropriate authorities
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
              <h3 className="font-semibold text-xl">3. Track & Resolve</h3>
              <p className="text-muted-foreground">
                Monitor progress and receive updates until case resolution
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <AlertTriangle className="h-16 w-16 mx-auto mb-6 text-white" />
          <h2 className="text-white mb-4">Need Immediate Assistance?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            If you're facing an active cyber threat or emergency, please contact our 24/7 helpline
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="xl" className="bg-white text-primary hover:bg-white/90">
              <Phone className="mr-2 h-5 w-5" />
              Call Helpline: 1800-XXX-XXXX
            </Button>
            <Link to="/report-crime">
              <Button size="xl" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10">
                File Emergency Report
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
