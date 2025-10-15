import { useState } from "react";
import { Shield, FileText, TrendingUp, Filter, Download, Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Case {
  id: string;
  caseId: string;
  userEmail: string;
  status: string;
  severity: string;
  description: string;
  createdAt: string;
}

const AdminDashboard = () => {
  const [cases, setCases] = useState<Case[]>([
    {
      id: "1",
      caseId: "CASE-001",
      userEmail: "user@example.com",
      status: "pending",
      severity: "high",
      description: "Phishing attempt reported",
      createdAt: "2024-10-10",
    },
  ]);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCase, setEditingCase] = useState<Case | null>(null);
  const [selectedCase, setSelectedCase] = useState<string>("");
  const [reportFilters, setReportFilters] = useState({
    startDate: "",
    endDate: "",
    platform: "",
    category: "",
    keywords: "",
  });

  const handleCreateCase = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const newCase: Case = {
      id: Date.now().toString(),
      caseId: formData.get("caseId") as string,
      userEmail: formData.get("userEmail") as string,
      status: formData.get("status") as string,
      severity: formData.get("severity") as string,
      description: formData.get("description") as string,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setCases([...cases, newCase]);
    setIsCreateOpen(false);
  };

  const handleUpdateCase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCase) return;

    const formData = new FormData(e.target as HTMLFormElement);
    const updatedCase: Case = {
      ...editingCase,
      status: formData.get("status") as string,
      severity: formData.get("severity") as string,
      description: formData.get("description") as string,
    };
    setCases(cases.map((c) => (c.id === editingCase.id ? updatedCase : c)));
    setEditingCase(null);
  };

  const handleDeleteCase = (caseId: string) => {
    setCases(cases.filter((c) => c.id !== caseId));
  };

  const handleGenerateReport = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Generating Report with filters:", reportFilters);
  };

  const iconComponents = [TrendingUp, Filter, FileText, Search];
  const vizDescriptions = [
    "Line chart visualization",
    "Heatmap visualization",
    "Bar chart visualization",
    "Word cloud visualization",
  ];
  const vizDetails = [
    "Monthly case distribution",
    "Case severity distribution",
    "Content distribution by platform",
    "Trending misinformation keywords",
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background p-8">
      <h1 className="text-3xl font-bold text-foreground mb-4">Admin Dashboard</h1>
      <p className="text-muted-foreground mb-8">
        Manage cases, users, and generate comprehensive reports
      </p>

      <Tabs defaultValue="case-management" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="case-management">Case Management</TabsTrigger>
          <TabsTrigger value="reports">Analytics & Reports</TabsTrigger>
        </TabsList>

        {/* Case Management */}
        <TabsContent value="case-management" className="space-y-6">
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Case Management</CardTitle>
                  <CardDescription>
                    Create, view, update, and delete flagged content and user reports
                  </CardDescription>
                </div>
                <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Create Case
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Create New Case</DialogTitle>
                      <CardDescription>Fill in the details to create a new case</CardDescription>
                    </DialogHeader>
                    <form onSubmit={handleCreateCase} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="caseId">Case ID *</Label>
                        <Input
                          id="caseId"
                          name="caseId"
                          placeholder="CASE-XXX"
                          pattern="CASE-\d{3,}"
                          title="Format: CASE-XXX"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="userEmail">User Email / User ID *</Label>
                        <Input
                          id="userEmail"
                          name="userEmail"
                          type="email"
                          placeholder="user@example.com"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="status">Status *</Label>
                          <Select name="status" required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="in-review">In Review</SelectItem>
                              <SelectItem value="resolved">Resolved</SelectItem>
                              <SelectItem value="closed">Closed</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="severity">Severity *</Label>
                          <Select name="severity" required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select severity" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Low</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="critical">Critical</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Description *</Label>
                        <Textarea
                          id="description"
                          name="description"
                          placeholder="Detailed case description..."
                          className="min-h-24"
                          required
                        />
                      </div>
                      <div className="flex gap-2 justify-end">
                        <Button type="button" variant="outline" onClick={() => setIsCreateOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit">Create Case</Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by Case ID, Email..."
                    className="pl-10"
                    value={selectedCase}
                    onChange={(e) => setSelectedCase(e.target.value)}
                  />
                </div>
                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in-review">In Review</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Case ID</TableHead>
                      <TableHead>User Email</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cases.map((caseItem) => (
                      <TableRow key={caseItem.id}>
                        <TableCell className="font-medium">{caseItem.caseId}</TableCell>
                        <TableCell>{caseItem.userEmail}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              caseItem.status === "resolved"
                                ? "bg-trust/10 text-trust"
                                : caseItem.status === "pending"
                                ? "bg-warning/10 text-warning"
                                : "bg-primary/10 text-primary"
                            }`}
                          >
                            {caseItem.status}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              caseItem.severity === "critical"
                                ? "bg-danger/10 text-danger"
                                : caseItem.severity === "high"
                                ? "bg-warning/10 text-warning"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {caseItem.severity}
                          </span>
                        </TableCell>
                        <TableCell>{caseItem.createdAt}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button size="sm" variant="outline" onClick={() => setEditingCase(caseItem)}>
                                  Edit
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>Edit Case: {caseItem.caseId}</DialogTitle>
                                </DialogHeader>
                                <form onSubmit={handleUpdateCase} className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                      <Label>Status *</Label>
                                      <Select name="status" defaultValue={caseItem.status} required>
                                        <SelectTrigger>
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="pending">Pending</SelectItem>
                                          <SelectItem value="in-review">In Review</SelectItem>
                                          <SelectItem value="resolved">Resolved</SelectItem>
                                          <SelectItem value="closed">Closed</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <div className="space-y-2">
                                      <Label>Severity *</Label>
                                      <Select name="severity" defaultValue={caseItem.severity} required>
                                        <SelectTrigger>
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="low">Low</SelectItem>
                                          <SelectItem value="medium">Medium</SelectItem>
                                          <SelectItem value="high">High</SelectItem>
                                          <SelectItem value="critical">Critical</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Description *</Label>
                                    <Textarea name="description" defaultValue={caseItem.description} className="min-h-24" required />
                                  </div>
                                  <div className="flex gap-2 justify-end">
                                    <Button type="button" variant="outline" onClick={() => setEditingCase(null)}>
                                      Cancel
                                    </Button>
                                    <Button type="submit">Update Case</Button>
                                  </div>
                                </form>
                              </DialogContent>
                            </Dialog>
                            <Button size="sm" variant="outline" onClick={() => handleDeleteCase(caseItem.id)}>
                              Delete
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Report Generation</CardTitle>
              <CardDescription>Generate analytics reports with filters</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleGenerateReport} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date *</Label>
                    <Input
                      type="date"
                      value={reportFilters.startDate}
                      onChange={(e) =>
                        setReportFilters({ ...reportFilters, startDate: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date *</Label>
                    <Input
                      type="date"
                      value={reportFilters.endDate}
                      onChange={(e) =>
                        setReportFilters({ ...reportFilters, endDate: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Platform *</Label>
                  <Select
                    value={reportFilters.platform}
                    onValueChange={(value) =>
                      setReportFilters({ ...reportFilters, platform: value })
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select platform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="twitter">Twitter/X</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="all">All Platforms</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Category *</Label>
                  <Select
                    value={reportFilters.category}
                    onValueChange={(value) =>
                      setReportFilters({ ...reportFilters, category: value })
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="misinformation">Misinformation Trends</SelectItem>
                      <SelectItem value="cybercrime">Cybercrime Activity</SelectItem>
                      <SelectItem value="user-violations">User Violations</SelectItem>
                      <SelectItem value="flagged-content">Flagged Content</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Keywords (min 3 chars)</Label>
                  <Input
                    placeholder="Enter keywords"
                    value={reportFilters.keywords}
                    onChange={(e) =>
                      setReportFilters({ ...reportFilters, keywords: e.target.value })
                    }
                    minLength={3}
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Generate Report
                  </Button>
                  <Button type="button" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Visualizations */}
          <div className="grid gap-6 md:grid-cols-2">
            {["Case Trends", "Severity Heatmap", "Platform Analytics", "Keyword Cloud"].map(
              (title, idx) => {
                const Icon = iconComponents[idx];
                return (
                  <Card key={idx} className="border-border">
                    <CardHeader>
                      <CardTitle className="text-lg">{title}</CardTitle>
                      <CardDescription>{vizDetails[idx]}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                        <div className="text-center text-muted-foreground">
                          <Icon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                          <p className="text-sm">{vizDescriptions[idx]}</p>
                          <p className="text-xs">Will display with real data</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              }
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;
