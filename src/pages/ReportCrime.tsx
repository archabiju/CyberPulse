import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertCircle, Upload, FileText } from "lucide-react";

const ReportCrime = () => {
  const [formData, setFormData] = useState({
    incidentType: "",
    description: "",
    dateTime: "",
    location: "",
    anonymous: false,
  });

  const [files, setFiles] = useState<File[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Crime Report:", formData, files);
    // Handle form submission
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="mb-4">Report Cyber Crime</h1>
          <p className="text-lg text-muted-foreground">
            File a detailed complaint with supporting evidence. All reports are handled confidentially.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              Incident Report Form
            </CardTitle>
            <CardDescription>
              Please provide as much detail as possible to help us investigate your case
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Incident Type */}
              <div className="space-y-2">
                <Label htmlFor="incidentType">Incident Type *</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, incidentType: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select incident type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="phishing">Phishing / Email Fraud</SelectItem>
                    <SelectItem value="identity-theft">Identity Theft</SelectItem>
                    <SelectItem value="cyberbullying">Cyberbullying / Harassment</SelectItem>
                    <SelectItem value="financial-fraud">Financial Fraud</SelectItem>
                    <SelectItem value="data-breach">Data Breach</SelectItem>
                    <SelectItem value="ransomware">Ransomware Attack</SelectItem>
                    <SelectItem value="social-media">Social Media Crime</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Incident Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what happened in detail. Include dates, times, usernames, URLs, or any other relevant information..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="min-h-[150px]"
                  required
                />
              </div>

              {/* Date & Time */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dateTime">Date & Time of Incident *</Label>
                  <Input
                    id="dateTime"
                    type="datetime-local"
                    value={formData.dateTime}
                    onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location (if applicable)</Label>
                  <Input
                    id="location"
                    type="text"
                    placeholder="City, State"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <Label htmlFor="evidence">Upload Evidence</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors">
                  <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <Label htmlFor="evidence" className="cursor-pointer">
                    <span className="text-sm text-muted-foreground">
                      Click to upload or drag and drop
                    </span>
                    <br />
                    <span className="text-xs text-muted-foreground">
                      Screenshots, PDFs, images, videos (Max 20MB each)
                    </span>
                  </Label>
                  <Input
                    id="evidence"
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*,application/pdf,video/*"
                  />
                </div>
                {files.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {files.map((file, index) => (
                      <p key={index} className="text-sm text-muted-foreground">
                        ✓ {file.name}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Anonymous Reporting */}
              <div className="flex items-start space-x-3 bg-muted p-4 rounded-lg">
                <Checkbox
                  id="anonymous"
                  checked={formData.anonymous}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, anonymous: checked as boolean })
                  }
                />
                <div className="space-y-1">
                  <Label htmlFor="anonymous" className="cursor-pointer font-medium">
                    Report Anonymously
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Your identity will be protected. You'll receive a tracking ID to monitor your case.
                  </p>
                </div>
              </div>

              {/* Important Notice */}
              <div className="bg-warning/10 border border-warning/30 rounded-lg p-4 flex gap-3">
                <AlertCircle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                <div className="text-sm space-y-1">
                  <p className="font-medium text-foreground">Important Information</p>
                  <p className="text-muted-foreground">
                    Filing a false report is a punishable offense. All information will be verified 
                    and shared with law enforcement agencies as necessary.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Button type="submit" size="lg" className="flex-1">
                  Submit Report
                </Button>
                <Button type="button" variant="outline" size="lg">
                  Save Draft
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ReportCrime;
