import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Search, Link as LinkIcon, Image as ImageIcon, AlertTriangle, CheckCircle, XCircle } from "lucide-react";

const CheckMisinformation = () => {
  const [textInput, setTextInput] = useState("");
  const [urlInput, setUrlInput] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);

  const handleTextCheck = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate fact-checking
    setResult({
      status: "verified",
      credibility: 85,
      message: "This claim has been verified by multiple trusted sources.",
      sources: [
        "Press Information Bureau (PIB)",
        "Alt News Fact Check",
        "Verified News Portal"
      ]
    });
  };

  const handleUrlCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setResult({
      status: "false",
      credibility: 15,
      message: "This article contains misleading information. Multiple fact-checkers have debunked similar claims.",
      sources: [
        "PIB Fact Check",
        "Boom Live"
      ]
    });
  };

  const handleImageCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (imageFile) {
      setResult({
        status: "unverified",
        credibility: 50,
        message: "This image could not be verified. Context is needed for accurate fact-checking.",
        sources: []
      });
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-6 w-6 text-success" />;
      case "false":
        return <XCircle className="h-6 w-6 text-destructive" />;
      default:
        return <AlertTriangle className="h-6 w-6 text-warning" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-success text-success-foreground">Verified</Badge>;
      case "false":
        return <Badge className="bg-destructive text-destructive-foreground">False Information</Badge>;
      default:
        return <Badge className="bg-warning text-warning-foreground">Unverified</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="mb-4">Misinformation Detection</h1>
          <p className="text-lg text-muted-foreground">
            Verify news, links, and images against fact-checking databases and AI analysis
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-6 w-6 text-secondary" />
                Submit for Verification
              </CardTitle>
              <CardDescription>
                Choose a method to verify information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="text" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="text">Text</TabsTrigger>
                  <TabsTrigger value="url">URL</TabsTrigger>
                  <TabsTrigger value="image">Image</TabsTrigger>
                </TabsList>

                {/* Text Input */}
                <TabsContent value="text" className="space-y-4">
                  <form onSubmit={handleTextCheck} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="text">Enter Text or Claim</Label>
                      <Textarea
                        id="text"
                        placeholder="Paste the text, claim, or news headline you want to verify..."
                        value={textInput}
                        onChange={(e) => setTextInput(e.target.value)}
                        className="min-h-[150px]"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                      <Search className="mr-2 h-4 w-4" />
                      Verify Text
                    </Button>
                  </form>
                </TabsContent>

                {/* URL Input */}
                <TabsContent value="url" className="space-y-4">
                  <form onSubmit={handleUrlCheck} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="url">Enter Article URL</Label>
                      <Input
                        id="url"
                        type="url"
                        placeholder="https://example.com/article"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        required
                      />
                      <p className="text-xs text-muted-foreground">
                        We'll analyze the content and check it against fact-checking databases
                      </p>
                    </div>
                    <Button type="submit" className="w-full" size="lg" variant="secondary">
                      <LinkIcon className="mr-2 h-4 w-4" />
                      Verify URL
                    </Button>
                  </form>
                </TabsContent>

                {/* Image Upload */}
                <TabsContent value="image" className="space-y-4">
                  <form onSubmit={handleImageCheck} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="imageUpload">Upload Image</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-secondary transition-colors">
                        <ImageIcon className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                        <Label htmlFor="imageUpload" className="cursor-pointer">
                          <span className="text-sm text-muted-foreground">
                            Click to upload image
                          </span>
                          <br />
                          <span className="text-xs text-muted-foreground">
                            Screenshots, memes, or photos
                          </span>
                        </Label>
                        <Input
                          id="imageUpload"
                          type="file"
                          onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                          className="hidden"
                          accept="image/*"
                        />
                      </div>
                      {imageFile && (
                        <p className="text-sm text-muted-foreground">
                          ✓ {imageFile.name}
                        </p>
                      )}
                    </div>
                    <Button type="submit" className="w-full" size="lg" variant="secondary">
                      <ImageIcon className="mr-2 h-4 w-4" />
                      Verify Image
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card>
            <CardHeader>
              <CardTitle>Verification Result</CardTitle>
              <CardDescription>
                AI-powered analysis and fact-checking
              </CardDescription>
            </CardHeader>
            <CardContent>
              {result ? (
                <div className="space-y-6">
                  {/* Status */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(result.status)}
                      <div>
                        <div className="font-semibold">Status</div>
                        {getStatusBadge(result.status)}
                      </div>
                    </div>
                  </div>

                  {/* Credibility Score */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">Credibility Score</span>
                      <span className="font-bold">{result.credibility}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all ${
                          result.credibility >= 70
                            ? "bg-success"
                            : result.credibility >= 40
                            ? "bg-warning"
                            : "bg-destructive"
                        }`}
                        style={{ width: `${result.credibility}%` }}
                      />
                    </div>
                  </div>

                  {/* Analysis */}
                  <div className="space-y-2">
                    <h4 className="font-semibold">Analysis</h4>
                    <p className="text-sm text-muted-foreground">{result.message}</p>
                  </div>

                  {/* Sources */}
                  {result.sources.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-semibold">Verified Sources</h4>
                      <ul className="space-y-1">
                        {result.sources.map((source: string, index: number) => (
                          <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-success" />
                            {source}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Button variant="outline" className="w-full" onClick={() => setResult(null)}>
                    Check Another
                  </Button>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">
                    Submit content for verification to see results here
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* How It Works */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>How Our Verification Works</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="space-y-2">
                <div className="font-semibold text-foreground">1. Multi-Source Analysis</div>
                <p className="text-muted-foreground">
                  We check against PIB, AltNews, Boom Live, and other verified fact-checking databases
                </p>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-foreground">2. AI Pattern Detection</div>
                <p className="text-muted-foreground">
                  Advanced algorithms analyze language patterns commonly found in misinformation
                </p>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-foreground">3. Human Review</div>
                <p className="text-muted-foreground">
                  Complex cases are flagged for review by our team of fact-checkers
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CheckMisinformation;
