import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Shield, AlertTriangle, CheckCircle, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const Awareness = () => {
  return (
    <div className="min-h-screen bg-muted/30 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="mb-4">Awareness & Education Center</h1>
          <p className="text-lg text-muted-foreground">
            Learn how to protect yourself from cyber threats and identify misinformation
          </p>
        </div>

        <Tabs defaultValue="cybersafety" className="space-y-6">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3">
            <TabsTrigger value="cybersafety">Cyber Safety</TabsTrigger>
            <TabsTrigger value="misinformation">Spotting Misinformation</TabsTrigger>
            <TabsTrigger value="legal">Legal Information</TabsTrigger>
          </TabsList>

          {/* Cyber Safety Tab */}
          <TabsContent value="cybersafety" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-6 w-6 text-primary" />
                  Essential Cyber Safety Practices
                </CardTitle>
                <CardDescription>
                  Protect yourself and your data from common cyber threats
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3 p-4 bg-muted rounded-lg">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Strong Passwords</h4>
                        <p className="text-sm text-muted-foreground">
                          Use unique passwords for each account. Include uppercase, lowercase, numbers, and special characters.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 p-4 bg-muted rounded-lg">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Two-Factor Authentication</h4>
                        <p className="text-sm text-muted-foreground">
                          Enable 2FA on all important accounts. Use authenticator apps instead of SMS when possible.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 p-4 bg-muted rounded-lg">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Verify Before Clicking</h4>
                        <p className="text-sm text-muted-foreground">
                          Don't click on suspicious links. Hover to check URLs before clicking.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 p-4 bg-muted rounded-lg">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Regular Updates</h4>
                        <p className="text-sm text-muted-foreground">
                          Keep your software, OS, and antivirus updated to patch security vulnerabilities.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Common Scams */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-6 w-6 text-warning" />
                  Common Cyber Scams to Watch Out For
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Phishing Emails:</strong> Fraudulent emails pretending to be from legitimate organizations. 
                    Look for poor grammar, urgent requests, and suspicious sender addresses.
                  </AlertDescription>
                </Alert>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>UPI/Payment Frauds:</strong> Scammers requesting money transfers or OTPs. 
                    Never share OTPs or click on payment links from unknown sources.
                  </AlertDescription>
                </Alert>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Job Scams:</strong> Fake job offers requesting upfront fees or personal information. 
                    Legitimate employers never ask for payment during hiring.
                  </AlertDescription>
                </Alert>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Social Media Impersonation:</strong> Fake profiles pretending to be friends or officials. 
                    Verify through alternate channels before responding to requests.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Misinformation Tab */}
          <TabsContent value="misinformation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-secondary" />
                  How to Identify Misinformation
                </CardTitle>
                <CardDescription>
                  Key indicators of fake news and misleading content
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold mb-2">Check the Source</h4>
                    <p className="text-sm text-muted-foreground">
                      Is the website known and credible? Look for "About Us" sections. 
                      Be wary of sites with unusual domain names or poor design.
                    </p>
                  </div>

                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold mb-2">Verify with Multiple Sources</h4>
                    <p className="text-sm text-muted-foreground">
                      Cross-check the information with reputable news outlets. 
                      If only one source reports it, be skeptical.
                    </p>
                  </div>

                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold mb-2">Check the Date</h4>
                    <p className="text-sm text-muted-foreground">
                      Old news stories are often recirculated as current events. 
                      Always check publication dates.
                    </p>
                  </div>

                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold mb-2">Look for Evidence</h4>
                    <p className="text-sm text-muted-foreground">
                      Credible stories cite sources, include quotes from experts, 
                      and provide verifiable facts.
                    </p>
                  </div>

                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold mb-2">Check Your Biases</h4>
                    <p className="text-sm text-muted-foreground">
                      We're more likely to believe information that confirms our existing beliefs. 
                      Question stories that seem too good (or bad) to be true.
                    </p>
                  </div>

                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold mb-2">Reverse Image Search</h4>
                    <p className="text-sm text-muted-foreground">
                      Use Google Images or TinEye to check if photos have been used in different contexts 
                      or are from older events.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Trusted Fact-Checking Resources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <Badge className="mb-2 bg-success">Government</Badge>
                    <h4 className="font-semibold mb-1">PIB Fact Check</h4>
                    <p className="text-sm text-muted-foreground">Official government fact-checking unit</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <Badge className="mb-2 bg-success">Independent</Badge>
                    <h4 className="font-semibold mb-1">Alt News</h4>
                    <p className="text-sm text-muted-foreground">Independent fact-checking platform</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <Badge className="mb-2 bg-success">Independent</Badge>
                    <h4 className="font-semibold mb-1">Boom Live</h4>
                    <p className="text-sm text-muted-foreground">Multimedia fact-checking service</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <Badge className="mb-2 bg-success">News</Badge>
                    <h4 className="font-semibold mb-1">India Today Fact Check</h4>
                    <p className="text-sm text-muted-foreground">News organization's verification unit</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Legal Information Tab */}
          <TabsContent value="legal" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Indian IT Act & Cyber Laws</CardTitle>
                <CardDescription>
                  Key legal provisions related to cyber crimes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold">Section 66D - Cheating by Personation</h4>
                      <Badge>IT Act 2000</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Punishment for cheating by personation using computer resources. 
                      Imprisonment up to 3 years and fine up to ₹1 lakh.
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold">Section 67 - Publishing Obscene Information</h4>
                      <Badge>IT Act 2000</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Publishing or transmitting obscene material in electronic form. 
                      Imprisonment up to 5 years and fine up to ₹10 lakh.
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold">Section 66C - Identity Theft</h4>
                      <Badge>IT Act 2000</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Fraudulently using another person's electronic signature or password. 
                      Imprisonment up to 3 years and fine up to ₹1 lakh.
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold">Section 66E - Privacy Violation</h4>
                      <Badge>IT Act 2000</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Capturing, publishing or transmitting images of a person's private areas without consent. 
                      Imprisonment up to 3 years or fine up to ₹2 lakh.
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <Button variant="outline" className="w-full md:w-auto">
                    <Download className="mr-2 h-4 w-4" />
                    Download Complete IT Act Guide (PDF)
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your Rights as a Victim</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Right to File a Complaint</h4>
                    <p className="text-sm text-muted-foreground">
                      You can file a complaint at your nearest cyber crime police station or online through this portal.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Right to Privacy</h4>
                    <p className="text-sm text-muted-foreground">
                      Your complaint can be filed anonymously to protect your identity.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Right to Information</h4>
                    <p className="text-sm text-muted-foreground">
                      You have the right to track your complaint status and receive updates on the investigation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Right to Legal Assistance</h4>
                    <p className="text-sm text-muted-foreground">
                      Free legal aid is available for victims who cannot afford a lawyer.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Awareness;
