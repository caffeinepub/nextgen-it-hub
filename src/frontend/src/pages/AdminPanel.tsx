import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  Briefcase,
  CheckCircle2,
  Clapperboard,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  FileText,
  Globe,
  Key,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Music2,
  Package,
  Palette,
  Pencil,
  Phone,
  Plus,
  Printer,
  RefreshCw,
  Save,
  Settings,
  Shield,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  User,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  useAddDocument,
  useAddJob,
  useAddProduct,
  useAddSong,
  useDeleteDocument,
  useDeleteJob,
  useDeleteOrder,
  useDeleteProduct,
  useDeletePromoCode,
  useDeleteSong,
  useGetAllDocuments,
  useGetAllJobs,
  useGetAllOrders,
  useGetAllProducts,
  useGetAllPromoCodes,
  useGetAllSongs,
  useGetAppSettings,
  useGetSiteSettings,
  useSaveAppSettings,
  useSavePromoCode,
  useSaveSiteSettings,
  useUpdateDocument,
  useUpdateJob,
  useUpdateOrderStatus,
  useUpdateProduct,
  useUpdateSong,
} from "../hooks/useQueries";
import { useUserRegistrations, useVerifyUser } from "../hooks/useUserAuth";
import {
  DocumentCategory,
  JobSector,
  ProductCategory,
  SongLanguage,
  SongStyle,
} from "../types/appTypes";
import type {
  DocumentCard,
  Job,
  Product,
  SiteSettings,
  Song,
} from "../types/appTypes";
import type {
  BillPaymentPromo,
  UserRegistrationData,
} from "../types/userTypes";
import { DEFAULT_BILL_PROMOS } from "../utils/billPaymentData";
import { formatDeadlineRelative, formatRupees } from "../utils/formatters";
import type {
  AppSettings,
  ContactCertificate,
  ContactSubmission,
  Order,
  PromoCode,
  ZubeenAchievement,
  ZubeenBook,
  ZubeenPhoto,
} from "../utils/localData";
import {
  OrderStatus,
  addContactSubmission as _addContactSubmission,
  addBillHubPromo,
  deleteBillHubPromo,
  deleteContactSubmission,
  getAllUserRegistrationsLocal,
  getBillHubPromos,
  getContactAboutParagraph,
  getContactAdminPhoto,
  getContactCertificates,
  getContactHeroParagraph,
  getContactMapsEmbed,
  getContactSocialLinks,
  getContactSubmissions,
  getZubeenAchievements,
  getZubeenBiographyText,
  getZubeenBooks,
  getZubeenHeroSubtitle,
  getZubeenHeroTitle,
  getZubeenPhotos,
  markContactSubmissionRead,
  saveBillHubPromos,
  saveZubeenAchievements,
  saveZubeenBiographyText,
  saveZubeenBooks,
  saveZubeenHeroSubtitle,
  saveZubeenHeroTitle,
  saveZubeenPhotos,
  setContactAboutParagraph,
  setContactAdminPhoto,
  setContactCertificates,
  setContactHeroParagraph,
  setContactMapsEmbed,
  setContactSocialLinks,
  updateUserRegistrationLocal,
} from "../utils/localData";

const ADMIN_USER = "admin";
const ADMIN_PASS = "NextGenAdmin@2024";
const AUTH_KEY = "adminAuth";

// ---- Admin Login Gate ----
function AdminLoginGate({ onSuccess }: { onSuccess: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (username === ADMIN_USER && password === ADMIN_PASS) {
        localStorage.setItem(AUTH_KEY, "true");
        onSuccess();
      } else {
        setError("Invalid credentials. Please try again.");
      }
      setLoading(false);
    }, 600);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background:
          "linear-gradient(135deg, #061A2A 0%, #0B1F2E 50%, #0E2A40 100%)",
      }}
    >
      <div
        className="w-full max-w-md mx-4 rounded-2xl p-8 shadow-2xl"
        style={{
          background: "#0F2436",
          border: "1px solid rgba(31,182,178,0.2)",
        }}
      >
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
            style={{ background: "linear-gradient(135deg, #1FB6B2, #14B8A6)" }}
          >
            <Shield size={30} className="text-white" />
          </div>
          <h1 className="text-white font-bold text-2xl">Admin Panel</h1>
          <p className="text-sm mt-1" style={{ color: "#8BA5BB" }}>
            NextGen IT Hub — Secure Access
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <Label
              className="text-sm mb-1.5 block"
              style={{ color: "#C7D2E0" }}
            >
              Username
            </Label>
            <div className="relative">
              <User
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: "#8BA5BB" }}
              />
              <Input
                data-ocid="admin.login.input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter username"
                className="pl-9"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderColor: "rgba(31,182,178,0.3)",
                  color: "#fff",
                }}
              />
            </div>
          </div>
          <div>
            <Label
              className="text-sm mb-1.5 block"
              style={{ color: "#C7D2E0" }}
            >
              Password
            </Label>
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: "#8BA5BB" }}
              />
              <Input
                data-ocid="admin.login.password.input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter password"
                className="pl-9"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderColor: "rgba(31,182,178,0.3)",
                  color: "#fff",
                }}
              />
            </div>
          </div>

          {error && (
            <div
              data-ocid="admin.login.error_state"
              className="text-sm px-3 py-2 rounded-lg"
              style={{ background: "rgba(239,68,68,0.12)", color: "#F87171" }}
            >
              {error}
            </div>
          )}

          <Button
            data-ocid="admin.login.submit.button"
            className="w-full py-5 font-semibold text-base rounded-xl mt-2"
            disabled={loading}
            onClick={handleLogin}
            style={{
              background: "linear-gradient(135deg, #1FB6B2, #14B8A6)",
              color: "#fff",
            }}
          >
            {loading ? (
              <>
                <Loader2 size={16} className="mr-2 animate-spin" /> Signing
                In...
              </>
            ) : (
              "Sign In to Admin Panel"
            )}
          </Button>
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            className="text-xs"
            style={{ color: "#8BA5BB" }}
            onClick={() => window.location.assign("/")}
          >
            ← Back to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}

// ---- Dashboard Tab ----
function DashboardTab({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const { data: products } = useGetAllProducts();
  const { data: jobs } = useGetAllJobs();
  const { data: documents } = useGetAllDocuments();
  const { data: songs } = useGetAllSongs();

  const stats = [
    {
      label: "Total Products",
      value: products?.length ?? 0,
      color: "#1FB6B2",
      icon: Package,
      tab: "products",
    },
    {
      label: "Total Jobs",
      value: jobs?.length ?? 0,
      color: "#6366F1",
      icon: Briefcase,
      tab: "jobs",
    },
    {
      label: "Total Documents",
      value: documents?.length ?? 0,
      color: "#10B981",
      icon: FileText,
      tab: "documents",
    },
    {
      label: "Total Songs",
      value: songs?.length ?? 0,
      color: "#D4AF37",
      icon: Music2,
      tab: "songs",
    },
  ];

  return (
    <div>
      <div
        className="rounded-2xl p-6 mb-8"
        style={{
          background: "linear-gradient(135deg, #0B1F2E 0%, #0E2A40 100%)",
          border: "1px solid rgba(31,182,178,0.2)",
        }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #1FB6B2, #14B8A6)" }}
          >
            <Shield size={18} className="text-white" />
          </div>
          <div>
            <h2 className="font-bold text-xl" style={{ color: "#E2EBF5" }}>
              Welcome back, Admin
            </h2>
            <p className="text-sm" style={{ color: "#8BA5BB" }}>
              NextGen IT Hub — Full Site Control
            </p>
          </div>
        </div>
        <p className="text-sm mt-3" style={{ color: "#8BA5BB" }}>
          You have full access to manage products, jobs, documents, songs, and
          site settings from this panel. All changes are saved permanently and
          synced across all devices.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <button
            type="button"
            key={stat.tab}
            data-ocid={`admin.dashboard.${stat.tab}.card`}
            onClick={() => onNavigate(stat.tab)}
            className="rounded-xl p-4 text-left transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
              style={{ background: `${stat.color}18` }}
            >
              <stat.icon size={18} style={{ color: stat.color }} />
            </div>
            <div className="text-2xl font-bold" style={{ color: "#0B1F2E" }}>
              {stat.value}
            </div>
            <div className="text-xs mt-0.5" style={{ color: "#8BA5BB" }}>
              {stat.label}
            </div>
          </button>
        ))}
      </div>

      <div>
        <h3 className="font-semibold text-sm mb-3" style={{ color: "#5B6776" }}>
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Add Product", tab: "products", color: "#1FB6B2" },
            { label: "Add Job", tab: "jobs", color: "#6366F1" },
            { label: "Add Document", tab: "documents", color: "#10B981" },
            { label: "Add Song", tab: "songs", color: "#D4AF37" },
          ].map((action) => (
            <Button
              key={action.tab}
              data-ocid={`admin.dashboard.${action.tab}.button`}
              variant="outline"
              size="sm"
              onClick={() => onNavigate(action.tab)}
              className="gap-1.5 justify-start"
              style={{ borderColor: `${action.color}40`, color: action.color }}
            >
              <Plus size={13} /> {action.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---- Product Form ----
interface ProductFormData {
  title: string;
  description: string;
  specs: string;
  category: ProductCategory;
  price: string;
  inStock: boolean;
}

const DEFAULT_PRODUCT: ProductFormData = {
  title: "",
  description: "",
  specs: "",
  category: ProductCategory.laptops,
  price: "",
  inStock: true,
};

function ProductsTab() {
  const { data: products, isLoading } = useGetAllProducts();
  const addProduct = useAddProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductFormData>(DEFAULT_PRODUCT);
  const [deleteConfirmId, setDeleteConfirmId] = useState<bigint | null>(null);

  const openAdd = () => {
    setEditingProduct(null);
    setForm(DEFAULT_PRODUCT);
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingProduct(p);
    setForm({
      title: p.title,
      description: p.description,
      specs: p.specs.join("\n"),
      category: p.category,
      price: p.price.toString(),
      inStock: p.inStock,
    });
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.title || !form.price) {
      toast.error("Title and Price are required.");
      return;
    }
    const product: Product = {
      id: editingProduct?.id ?? 0n,
      title: form.title,
      description: form.description,
      specs: form.specs.split("\n").filter(Boolean),
      category: form.category,
      price: BigInt(form.price),
      inStock: form.inStock,
    };
    try {
      if (editingProduct) {
        await updateProduct.mutateAsync(product);
        toast.success("Product updated!");
      } else {
        await addProduct.mutateAsync(product);
        toast.success("Product added!");
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Operation failed.");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteProduct.mutateAsync(id);
      toast.success("Product deleted.");
      setDeleteConfirmId(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete product.",
      );
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
          Products
        </h3>
        <Button
          data-ocid="admin.products.add.button"
          size="sm"
          onClick={openAdd}
          className="gap-1.5 rounded-full"
          style={{ background: "#1FB6B2", color: "#fff" }}
        >
          <Plus size={14} /> Add Product
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="admin.products.loading_state">
          {Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : (
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: "#E6ECF2" }}
        >
          <Table data-ocid="admin.products.table">
            <TableHeader>
              <TableRow style={{ background: "#F7F9FC" }}>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products?.map((p, i) => (
                <TableRow
                  key={p.id.toString()}
                  data-ocid={`admin.products.row.${i + 1}`}
                >
                  <TableCell className="font-medium text-sm">
                    {p.title}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {p.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">
                    {formatRupees(p.price)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className="text-xs"
                      style={{
                        background: p.inStock
                          ? "rgba(31,182,178,0.12)"
                          : "rgba(239,68,68,0.12)",
                        color: p.inStock ? "#0D9488" : "#DC2626",
                        border: "none",
                      }}
                    >
                      {p.inStock ? "In Stock" : "Out of Stock"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        data-ocid={`admin.products.edit.button.${i + 1}`}
                        size="sm"
                        variant="outline"
                        className="h-7 px-2 text-xs"
                        onClick={() => openEdit(p)}
                      >
                        <Pencil size={11} />
                      </Button>
                      <Button
                        data-ocid={`admin.products.delete.button.${i + 1}`}
                        size="sm"
                        variant="destructive"
                        className="h-7 px-2 text-xs"
                        onClick={() => setDeleteConfirmId(p.id)}
                      >
                        <Trash2 size={11} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent data-ocid="admin.products.dialog">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "Edit Product" : "Add New Product"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div>
              <Label htmlFor="ptitle">Title *</Label>
              <Input
                data-ocid="admin.products.title.input"
                id="ptitle"
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="HP Pavilion Laptop"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="pcategory">Category *</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, category: v as ProductCategory }))
                  }
                >
                  <SelectTrigger
                    data-ocid="admin.products.category.select"
                    id="pcategory"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ProductCategory.laptops}>
                      Laptops
                    </SelectItem>
                    <SelectItem value={ProductCategory.desktops}>
                      Desktops
                    </SelectItem>
                    <SelectItem value={ProductCategory.accessories}>
                      Accessories
                    </SelectItem>
                    <SelectItem value={ProductCategory.networking}>
                      Networking
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="pprice">Price (₹) *</Label>
                <Input
                  data-ocid="admin.products.price.input"
                  id="pprice"
                  type="number"
                  value={form.price}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, price: e.target.value }))
                  }
                  placeholder="45999"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="pdesc">Description</Label>
              <Textarea
                data-ocid="admin.products.description.textarea"
                id="pdesc"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                placeholder="Product description..."
                rows={2}
              />
            </div>
            <div>
              <Label htmlFor="pspecs">Specs (one per line)</Label>
              <Textarea
                data-ocid="admin.products.specs.textarea"
                id="pspecs"
                value={form.specs}
                onChange={(e) =>
                  setForm((f) => ({ ...f, specs: e.target.value }))
                }
                placeholder={`15.6" FHD Display\nIntel Core i5\n8GB RAM`}
                rows={3}
              />
            </div>
            <div className="flex items-center gap-3">
              <Switch
                data-ocid="admin.products.instock.switch"
                checked={form.inStock}
                onCheckedChange={(v) => setForm((f) => ({ ...f, inStock: v }))}
              />
              <Label>In Stock</Label>
            </div>
          </div>
          <DialogFooter>
            <Button
              data-ocid="admin.products.cancel.button"
              variant="outline"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.products.submit.button"
              disabled={addProduct.isPending || updateProduct.isPending}
              onClick={handleSubmit}
              style={{ background: "#1FB6B2", color: "#fff" }}
            >
              {(addProduct.isPending || updateProduct.isPending) && (
                <Loader2 size={14} className="mr-2 animate-spin" />
              )}
              {editingProduct ? "Update" : "Add Product"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={deleteConfirmId !== null}
        onOpenChange={() => setDeleteConfirmId(null)}
      >
        <DialogContent data-ocid="admin.products.delete.dialog">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
          </DialogHeader>
          <p className="text-sm" style={{ color: "#5B6776" }}>
            Are you sure you want to delete this product? This cannot be undone.
          </p>
          <DialogFooter>
            <Button
              data-ocid="admin.products.delete.cancel.button"
              variant="outline"
              onClick={() => setDeleteConfirmId(null)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.products.delete.confirm.button"
              variant="destructive"
              disabled={deleteProduct.isPending}
              onClick={() =>
                deleteConfirmId !== null && handleDelete(deleteConfirmId)
              }
            >
              {deleteProduct.isPending ? (
                <Loader2 size={14} className="mr-2 animate-spin" />
              ) : null}{" "}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ---- Job Tab Contents ----
interface JobTabContentsAdmin {
  about: string;
  admission: string;
  admitCard: string;
  jobCard: string;
  ebooksLink: string;
  workFromHome: string;
  onlineJobFinder: string;
  scholarship: string;
  jobUpload: string;
}

const DEFAULT_JOB_TABS: JobTabContentsAdmin = {
  about: "",
  admission: "",
  admitCard: "",
  jobCard: "",
  ebooksLink: "",
  workFromHome: "",
  onlineJobFinder: "",
  scholarship: "",
  jobUpload: "",
};

function loadJobTabContents(jobId: string): JobTabContentsAdmin {
  try {
    const saved = localStorage.getItem(`jobTabContents_${jobId}`);
    if (saved)
      return {
        ...DEFAULT_JOB_TABS,
        ...(JSON.parse(saved) as JobTabContentsAdmin),
      };
  } catch {
    /* ignore */
  }
  return { ...DEFAULT_JOB_TABS };
}

function saveJobTabContents(jobId: string, contents: JobTabContentsAdmin) {
  localStorage.setItem(`jobTabContents_${jobId}`, JSON.stringify(contents));
}

// ---- Movies Management (localStorage) ----
interface AdminMovieItem {
  id: string;
  title: string;
  youtubeId: string;
  description: string;
  addedAt: string;
}

function loadAdminMovies(): AdminMovieItem[] {
  try {
    const saved = localStorage.getItem("siteMovies");
    if (saved) return JSON.parse(saved) as AdminMovieItem[];
  } catch {
    /* ignore */
  }
  return [];
}

function saveAdminMovies(movies: AdminMovieItem[]) {
  localStorage.setItem("siteMovies", JSON.stringify(movies));
}

function extractYTId(input: string): string {
  const match = input.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/,
  );
  if (match) return match[1];
  if (/^[a-zA-Z0-9_-]{11}$/.test(input.trim())) return input.trim();
  return input.trim();
}

// ---- Job Form ----
interface JobFormData {
  title: string;
  organization: string;
  location: string;
  sector: JobSector;
  salary: string;
  eligibility: string;
  applicationDeadline: string;
  applyLink: string;
  description: string;
}

const DEFAULT_JOB: JobFormData = {
  title: "",
  organization: "",
  location: "",
  sector: JobSector.government,
  salary: "",
  eligibility: "",
  applicationDeadline: "",
  applyLink: "",
  description: "",
};

function JobsTab() {
  const { data: jobs, isLoading } = useGetAllJobs();
  const addJob = useAddJob();
  const updateJob = useUpdateJob();
  const deleteJob = useDeleteJob();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [form, setForm] = useState<JobFormData>(DEFAULT_JOB);
  const [deleteConfirmId, setDeleteConfirmId] = useState<bigint | null>(null);
  const [jobTabContents, setJobTabContents] = useState<JobTabContentsAdmin>({
    ...DEFAULT_JOB_TABS,
  });

  const nowNs = BigInt(Date.now()) * 1_000_000n;

  const openAdd = () => {
    setEditingJob(null);
    setForm(DEFAULT_JOB);
    setJobTabContents({ ...DEFAULT_JOB_TABS });
    setModalOpen(true);
  };

  const openEdit = (j: Job) => {
    setEditingJob(j);
    const deadline = new Date(Number(j.applicationDeadline / 1_000_000n));
    setForm({
      title: j.title,
      organization: j.organization,
      location: j.location,
      sector: j.sector,
      salary: j.salary.toString(),
      eligibility: j.eligibility,
      applicationDeadline: deadline.toISOString().split("T")[0],
      applyLink: j.applyLink,
      description: j.description,
    });
    // Load saved tab contents
    setJobTabContents(loadJobTabContents(j.id.toString()));
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.title || !form.organization || !form.applicationDeadline) {
      toast.error("Title, Organization, and Deadline are required.");
      return;
    }
    const deadlineMs = new Date(form.applicationDeadline).getTime();
    const job: Job = {
      id: editingJob?.id ?? 0n,
      title: form.title,
      organization: form.organization,
      location: form.location,
      sector: form.sector,
      salary: BigInt(form.salary || "0"),
      eligibility: form.eligibility,
      applicationDeadline: BigInt(deadlineMs) * 1_000_000n,
      applyLink: form.applyLink,
      description: form.description,
      postedDate: nowNs,
    };
    try {
      let savedJob: Job;
      if (editingJob) {
        await updateJob.mutateAsync(job);
        savedJob = job;
        toast.success("Job updated!");
      } else {
        await addJob.mutateAsync(job);
        savedJob = job;
        toast.success("Job added!");
      }
      // Save tab contents to localStorage
      const jobIdStr = savedJob.id.toString();
      saveJobTabContents(jobIdStr, jobTabContents);
      setModalOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Operation failed.");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteJob.mutateAsync(id);
      toast.success("Job deleted.");
      setDeleteConfirmId(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete job.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
          Job Listings
        </h3>
        <Button
          data-ocid="admin.jobs.add.button"
          size="sm"
          onClick={openAdd}
          className="gap-1.5 rounded-full"
          style={{ background: "#1FB6B2", color: "#fff" }}
        >
          <Plus size={14} /> Add Job
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="admin.jobs.loading_state">
          {Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : (
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: "#E6ECF2" }}
        >
          <Table data-ocid="admin.jobs.table">
            <TableHeader>
              <TableRow style={{ background: "#F7F9FC" }}>
                <TableHead>Title</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Sector</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs?.map((j, i) => (
                <TableRow
                  key={j.id.toString()}
                  data-ocid={`admin.jobs.row.${i + 1}`}
                >
                  <TableCell className="font-medium text-sm">
                    {j.title}
                  </TableCell>
                  <TableCell className="text-sm">{j.organization}</TableCell>
                  <TableCell>
                    <Badge
                      className="text-xs"
                      style={{
                        background:
                          j.sector === JobSector.government
                            ? "rgba(31,182,178,0.12)"
                            : "rgba(99,102,241,0.12)",
                        color:
                          j.sector === JobSector.government
                            ? "#0D9488"
                            : "#4F46E5",
                        border: "none",
                      }}
                    >
                      {j.sector === JobSector.government
                        ? "Government"
                        : "Private"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs">
                    {formatDeadlineRelative(j.applicationDeadline)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        data-ocid={`admin.jobs.edit.button.${i + 1}`}
                        size="sm"
                        variant="outline"
                        className="h-7 px-2 text-xs"
                        onClick={() => openEdit(j)}
                      >
                        <Pencil size={11} />
                      </Button>
                      <Button
                        data-ocid={`admin.jobs.delete.button.${i + 1}`}
                        size="sm"
                        variant="destructive"
                        className="h-7 px-2 text-xs"
                        onClick={() => setDeleteConfirmId(j.id)}
                      >
                        <Trash2 size={11} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          className="max-w-lg max-h-[90vh] overflow-y-auto"
          data-ocid="admin.jobs.dialog"
        >
          <DialogHeader>
            <DialogTitle>{editingJob ? "Edit Job" : "Add New Job"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div>
              <Label htmlFor="jtitle">Job Title *</Label>
              <Input
                data-ocid="admin.jobs.title.input"
                id="jtitle"
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="SSC CGL 2024"
              />
            </div>
            <div>
              <Label htmlFor="jorg">Organization *</Label>
              <Input
                data-ocid="admin.jobs.organization.input"
                id="jorg"
                value={form.organization}
                onChange={(e) =>
                  setForm((f) => ({ ...f, organization: e.target.value }))
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="jloc">Location</Label>
                <Input
                  data-ocid="admin.jobs.location.input"
                  id="jloc"
                  value={form.location}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, location: e.target.value }))
                  }
                />
              </div>
              <div>
                <Label htmlFor="jsalary">Salary (₹)</Label>
                <Input
                  data-ocid="admin.jobs.salary.input"
                  id="jsalary"
                  type="number"
                  value={form.salary}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, salary: e.target.value }))
                  }
                  placeholder="50000"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Sector</Label>
                <Select
                  value={form.sector}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, sector: v as JobSector }))
                  }
                >
                  <SelectTrigger data-ocid="admin.jobs.sector.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={JobSector.government}>
                      Government
                    </SelectItem>
                    <SelectItem value={JobSector.privateSector}>
                      Private Sector
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="jdeadline">Application Deadline *</Label>
                <Input
                  data-ocid="admin.jobs.deadline.input"
                  id="jdeadline"
                  type="date"
                  value={form.applicationDeadline}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      applicationDeadline: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
            <div>
              <Label htmlFor="jlink">Apply Link</Label>
              <Input
                data-ocid="admin.jobs.applylink.input"
                id="jlink"
                value={form.applyLink}
                onChange={(e) =>
                  setForm((f) => ({ ...f, applyLink: e.target.value }))
                }
                placeholder="https://ssc.nic.in"
              />
            </div>
            <div>
              <Label htmlFor="jeligibility">Eligibility</Label>
              <Textarea
                data-ocid="admin.jobs.eligibility.textarea"
                id="jeligibility"
                value={form.eligibility}
                onChange={(e) =>
                  setForm((f) => ({ ...f, eligibility: e.target.value }))
                }
                rows={2}
              />
            </div>
            <div>
              <Label htmlFor="jdesc">Description</Label>
              <Textarea
                data-ocid="admin.jobs.description.textarea"
                id="jdesc"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                rows={3}
              />
            </div>

            {/* 9 Navigation Tab Contents */}
            <div
              className="rounded-xl p-4 mt-2"
              style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
            >
              <p
                className="text-xs font-bold uppercase tracking-wider mb-3"
                style={{ color: "#5B6776" }}
              >
                📋 Job Popup — 9 Tab Contents (Admin editable)
              </p>
              <div className="grid gap-3">
                {(
                  [
                    { key: "about", label: "About" },
                    { key: "admission", label: "Admission" },
                    { key: "admitCard", label: "Admit Card" },
                    { key: "jobCard", label: "Job Card" },
                    { key: "ebooksLink", label: "Ebooks Link" },
                    { key: "workFromHome", label: "Work from Home" },
                    { key: "onlineJobFinder", label: "Online Job Finder" },
                    { key: "scholarship", label: "Scholarship" },
                    { key: "jobUpload", label: "Job Upload" },
                  ] as { key: keyof JobTabContentsAdmin; label: string }[]
                ).map(({ key, label }) => (
                  <div key={key}>
                    <Label
                      htmlFor={`jtab-${key}`}
                      className="text-xs font-semibold"
                    >
                      {label}
                    </Label>
                    <Textarea
                      data-ocid={`admin.jobs.tab.${key}.textarea`}
                      id={`jtab-${key}`}
                      value={jobTabContents[key]}
                      onChange={(e) =>
                        setJobTabContents((prev) => ({
                          ...prev,
                          [key]: e.target.value,
                        }))
                      }
                      placeholder={`Content for "${label}" tab — visible in job popup`}
                      rows={2}
                      className="mt-1 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              data-ocid="admin.jobs.cancel.button"
              variant="outline"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.jobs.submit.button"
              disabled={addJob.isPending || updateJob.isPending}
              onClick={handleSubmit}
              style={{ background: "#1FB6B2", color: "#fff" }}
            >
              {(addJob.isPending || updateJob.isPending) && (
                <Loader2 size={14} className="mr-2 animate-spin" />
              )}
              {editingJob ? "Update" : "Add Job"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={deleteConfirmId !== null}
        onOpenChange={() => setDeleteConfirmId(null)}
      >
        <DialogContent data-ocid="admin.jobs.delete.dialog">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
          </DialogHeader>
          <p className="text-sm" style={{ color: "#5B6776" }}>
            Delete this job listing? This cannot be undone.
          </p>
          <DialogFooter>
            <Button
              data-ocid="admin.jobs.delete.cancel.button"
              variant="outline"
              onClick={() => setDeleteConfirmId(null)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.jobs.delete.confirm.button"
              variant="destructive"
              disabled={deleteJob.isPending}
              onClick={() =>
                deleteConfirmId !== null && handleDelete(deleteConfirmId)
              }
            >
              {deleteJob.isPending ? (
                <Loader2 size={14} className="mr-2 animate-spin" />
              ) : null}{" "}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Document Hub Admin Sections ─────────────────────────────────────────────

const ID_CARD_CATEGORIES_ADMIN = [
  "Aadhaar Card",
  "PAN Card",
  "Passport",
  "Voter ID",
  "Driving Licence",
  "Ration Card",
  "Birth Certificate",
  "Death Certificate",
  "Caste Certificate",
  "Income Certificate",
  "Domicile Certificate",
  "Marriage Certificate",
  "Property Registration",
  "Trade Licence",
  "e-Shram",
  "Other",
];

const FORM_CATEGORIES_ADMIN = [
  "PAN Card",
  "Aadhaar",
  "Assam edistrict",
  "Passport",
  "Voter ID",
  "Driving Licence",
  "Income Tax",
  "Birth Certificate",
  "Death Certificate",
  "Property",
  "Banking",
  "Education",
  "Health",
  "Ration Card",
  "Other",
];

interface AdminIDCard {
  id: number;
  title: string;
  subtitle: string;
  authority: string;
  category: string;
  icon: string;
  color: string;
  howToApply: string[];
  documentsRequired: string[];
  applicationLink: string;
}

interface AdminGovForm {
  id: number;
  name: string;
  category: string;
  description: string;
  language: string;
  fileSize: string;
  downloadLink: string;
}

interface AdminSpecialService {
  id: string;
  name: string;
  icon: string;
  description: string;
  applyLink: string;
  guidance: string;
  heroTitle: string;
  heroSubtitle: string;
}

const DEFAULT_ADMIN_SPECIAL: AdminSpecialService[] = [
  {
    id: "udyam",
    name: "Udyam Registration",
    icon: "🏭",
    description: "MSME Udyam Registration Certificate — without OTP.",
    applyLink: "/udyam-registration",
    guidance:
      "Fill details online, get certificate instantly without OTP verification.",
    heroTitle: "Manash PC World - NextGen Udyam Registration",
    heroSubtitle: "Without OTP User Collect Certificate",
  },
  {
    id: "fassai",
    name: "FASSAI Registration",
    icon: "🍽️",
    description: "FSSAI Food License Registration for your food business.",
    applyLink: "/fassai-registration",
    guidance: "Apply for your FSSAI food safety license.",
    heroTitle: "Manash PC World - NextGen FASSAI Registration",
    heroSubtitle: "Get Your Food License Fast & Easy",
  },
];

function loadAdminIDCards(): AdminIDCard[] {
  try {
    const saved = localStorage.getItem("govIdCards");
    if (saved) {
      const parsed = JSON.parse(saved) as AdminIDCard[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_e) {
    /* ignore */
  }
  // Return minimal seed from the default data shape
  return [];
}

function loadAdminGovForms(): AdminGovForm[] {
  try {
    const saved = localStorage.getItem("govForms");
    if (saved) {
      const parsed = JSON.parse(saved) as AdminGovForm[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_e) {
    /* ignore */
  }
  return [];
}

function loadAdminSpecialServices(): AdminSpecialService[] {
  try {
    const saved = localStorage.getItem("specialServicesCards");
    if (saved) {
      const parsed = JSON.parse(saved) as AdminSpecialService[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_e) {
    /* ignore */
  }
  return DEFAULT_ADMIN_SPECIAL;
}

// ── Section A: Gov ID Cards Management ────────────────────────────────────────
function GovIDCardsAdmin() {
  const [cards, setCards] = useState<AdminIDCard[]>(() => loadAdminIDCards());
  const [editOpen, setEditOpen] = useState(false);
  const [editCard, setEditCard] = useState<AdminIDCard | null>(null);
  const [form, setForm] = useState<
    Omit<AdminIDCard, "id" | "howToApply" | "documentsRequired"> & {
      stepsText: string;
      docsText: string;
      color: string;
    }
  >({
    title: "",
    subtitle: "",
    authority: "",
    category: "Aadhaar Card",
    icon: "🪪",
    applicationLink: "",
    color: "#1a5276",
    stepsText: "",
    docsText: "",
  });

  const openAdd = () => {
    setEditCard(null);
    setForm({
      title: "",
      subtitle: "",
      authority: "",
      category: "Aadhaar Card",
      icon: "🪪",
      applicationLink: "",
      color: "#1a5276",
      stepsText: "",
      docsText: "",
    });
    setEditOpen(true);
  };

  const openEdit = (c: AdminIDCard) => {
    setEditCard(c);
    setForm({
      title: c.title,
      subtitle: c.subtitle,
      authority: c.authority,
      category: c.category,
      icon: c.icon,
      applicationLink: c.applicationLink,
      color: c.color || "#1a5276",
      stepsText: c.howToApply.join("\n"),
      docsText: c.documentsRequired.join("\n"),
    });
    setEditOpen(true);
  };

  const handleSave = () => {
    if (!form.title) {
      toast.error("Title is required.");
      return;
    }
    const newCard: AdminIDCard = {
      id: editCard?.id ?? Date.now(),
      title: form.title,
      subtitle: form.subtitle,
      authority: form.authority,
      category: form.category,
      icon: form.icon || "🪪",
      color: form.color || "#1a5276",
      applicationLink: form.applicationLink,
      howToApply: form.stepsText.split("\n").filter(Boolean),
      documentsRequired: form.docsText.split("\n").filter(Boolean),
    };
    const updated = editCard
      ? cards.map((c) => (c.id === editCard.id ? newCard : c))
      : [...cards, newCard];
    setCards(updated);
    localStorage.setItem("govIdCards", JSON.stringify(updated));
    toast.success(editCard ? "ID Card updated!" : "ID Card added!");
    setEditOpen(false);
  };

  const handleDelete = (id: number) => {
    const updated = cards.filter((c) => c.id !== id);
    setCards(updated);
    localStorage.setItem("govIdCards", JSON.stringify(updated));
    toast.success("ID Card deleted.");
  };

  return (
    <div
      className="rounded-2xl p-5 mb-6"
      style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-bold text-base" style={{ color: "#0B1F2E" }}>
            🪪 Government ID Cards
          </h4>
          <p className="text-xs" style={{ color: "#8BA5BB" }}>
            Manage ID card guidance cards shown in Document Hub
          </p>
        </div>
        <Button
          data-ocid="admin.docs.idcards.add.button"
          size="sm"
          onClick={openAdd}
          className="gap-1.5"
          style={{ background: "#D4AF37", color: "#0B1F2E" }}
        >
          <Plus size={13} /> Add Card
        </Button>
      </div>

      {cards.length === 0 ? (
        <p className="text-sm text-center py-6" style={{ color: "#8BA5BB" }}>
          No custom ID cards yet. Default cards will show. Add a card to
          override.
        </p>
      ) : (
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: "#E6ECF2" }}
        >
          <Table>
            <TableHeader>
              <TableRow style={{ background: "#F7F9FC" }}>
                <TableHead className="text-xs">Icon</TableHead>
                <TableHead className="text-xs">Category</TableHead>
                <TableHead className="text-xs">Title</TableHead>
                <TableHead className="text-xs text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cards.map((c, i) => (
                <TableRow
                  key={c.id}
                  data-ocid={`admin.docs.idcards.row.${i + 1}`}
                >
                  <TableCell className="text-xl">{c.icon}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {c.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium text-sm">
                    {c.title}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        data-ocid={`admin.docs.idcards.edit.${i + 1}.button`}
                        size="sm"
                        variant="outline"
                        className="h-7 px-2"
                        onClick={() => openEdit(c)}
                      >
                        <Pencil size={11} />
                      </Button>
                      <Button
                        data-ocid={`admin.docs.idcards.delete.${i + 1}.button`}
                        size="sm"
                        variant="destructive"
                        className="h-7 px-2"
                        onClick={() => handleDelete(c.id)}
                      >
                        <Trash2 size={11} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent
          className="max-w-lg max-h-[90vh] overflow-y-auto"
          data-ocid="admin.docs.idcards.dialog"
        >
          <DialogHeader>
            <DialogTitle>
              {editCard ? "Edit ID Card" : "Add New ID Card"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="idc-icon" className="text-xs">
                  Icon (emoji)
                </Label>
                <Input
                  data-ocid="admin.docs.idcards.icon.input"
                  id="idc-icon"
                  value={form.icon}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, icon: e.target.value }))
                  }
                  placeholder="🪪"
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-xs">Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}
                >
                  <SelectTrigger
                    data-ocid="admin.docs.idcards.category.select"
                    className="mt-1"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ID_CARD_CATEGORIES_ADMIN.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="idc-title" className="text-xs">
                Title *
              </Label>
              <Input
                data-ocid="admin.docs.idcards.title.input"
                id="idc-title"
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="Aadhaar Card"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="idc-subtitle" className="text-xs">
                Subtitle
              </Label>
              <Input
                data-ocid="admin.docs.idcards.subtitle.input"
                id="idc-subtitle"
                value={form.subtitle}
                onChange={(e) =>
                  setForm((f) => ({ ...f, subtitle: e.target.value }))
                }
                placeholder="Unique Identification for all Indian residents"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="idc-auth" className="text-xs">
                Authority
              </Label>
              <Input
                data-ocid="admin.docs.idcards.authority.input"
                id="idc-auth"
                value={form.authority}
                onChange={(e) =>
                  setForm((f) => ({ ...f, authority: e.target.value }))
                }
                placeholder="UIDAI - Unique Identification Authority of India"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="idc-link" className="text-xs">
                Application Link
              </Label>
              <Input
                data-ocid="admin.docs.idcards.link.input"
                id="idc-link"
                value={form.applicationLink}
                onChange={(e) =>
                  setForm((f) => ({ ...f, applicationLink: e.target.value }))
                }
                placeholder="https://uidai.gov.in"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="idc-steps" className="text-xs">
                How To Apply Steps (one per line)
              </Label>
              <Textarea
                data-ocid="admin.docs.idcards.steps.textarea"
                id="idc-steps"
                value={form.stepsText}
                onChange={(e) =>
                  setForm((f) => ({ ...f, stepsText: e.target.value }))
                }
                rows={4}
                placeholder={
                  "Visit Aadhaar Enrollment Centre\nFill enrollment form\nProvide biometric data"
                }
                className="mt-1 text-xs"
              />
            </div>
            <div>
              <Label htmlFor="idc-docs" className="text-xs">
                Documents Required (one per line)
              </Label>
              <Textarea
                data-ocid="admin.docs.idcards.docs.textarea"
                id="idc-docs"
                value={form.docsText}
                onChange={(e) =>
                  setForm((f) => ({ ...f, docsText: e.target.value }))
                }
                rows={3}
                placeholder={
                  "Proof of Identity\nProof of Address\nPassport size photo"
                }
                className="mt-1 text-xs"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button
              data-ocid="admin.docs.idcards.submit.button"
              onClick={handleSave}
              style={{ background: "#D4AF37", color: "#0B1F2E" }}
            >
              <Save size={13} className="mr-1" />
              {editCard ? "Update" : "Add Card"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ── Section B: Gov Forms Management ───────────────────────────────────────────
function GovFormsAdmin() {
  const [forms, setForms] = useState<AdminGovForm[]>(() => loadAdminGovForms());
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState<AdminGovForm | null>(null);
  const [form, setForm] = useState<Omit<AdminGovForm, "id">>({
    name: "",
    category: "PAN Card",
    description: "",
    language: "English/Hindi",
    fileSize: "",
    downloadLink: "",
  });

  const openAdd = () => {
    setEditForm(null);
    setForm({
      name: "",
      category: "PAN Card",
      description: "",
      language: "English/Hindi",
      fileSize: "",
      downloadLink: "",
    });
    setEditOpen(true);
  };

  const openEdit = (f: AdminGovForm) => {
    setEditForm(f);
    setForm({
      name: f.name,
      category: f.category,
      description: f.description,
      language: f.language,
      fileSize: f.fileSize,
      downloadLink: f.downloadLink,
    });
    setEditOpen(true);
  };

  const handleSave = () => {
    if (!form.name) {
      toast.error("Form name is required.");
      return;
    }
    const newForm: AdminGovForm = { id: editForm?.id ?? Date.now(), ...form };
    const updated = editForm
      ? forms.map((f) => (f.id === editForm.id ? newForm : f))
      : [...forms, newForm];
    setForms(updated);
    localStorage.setItem("govForms", JSON.stringify(updated));
    toast.success(editForm ? "Form updated!" : "Form added!");
    setEditOpen(false);
  };

  const handleDelete = (id: number) => {
    const updated = forms.filter((f) => f.id !== id);
    setForms(updated);
    localStorage.setItem("govForms", JSON.stringify(updated));
    toast.success("Form deleted.");
  };

  return (
    <div
      className="rounded-2xl p-5 mb-6"
      style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-bold text-base" style={{ color: "#0B1F2E" }}>
            🗂 Government Forms Library
          </h4>
          <p className="text-xs" style={{ color: "#8BA5BB" }}>
            Manage downloadable government PDF forms
          </p>
        </div>
        <Button
          data-ocid="admin.docs.forms.add.button"
          size="sm"
          onClick={openAdd}
          className="gap-1.5"
          style={{ background: "#E67E22", color: "#fff" }}
        >
          <Plus size={13} /> Add Form
        </Button>
      </div>

      {forms.length === 0 ? (
        <p className="text-sm text-center py-6" style={{ color: "#8BA5BB" }}>
          No custom forms yet. Default forms will show. Add a form to override.
        </p>
      ) : (
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: "#E6ECF2" }}
        >
          <Table>
            <TableHeader>
              <TableRow style={{ background: "#F7F9FC" }}>
                <TableHead className="text-xs">Category</TableHead>
                <TableHead className="text-xs">Name</TableHead>
                <TableHead className="text-xs text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {forms.map((f, i) => (
                <TableRow
                  key={f.id}
                  data-ocid={`admin.docs.forms.row.${i + 1}`}
                >
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {f.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium text-sm">
                    {f.name}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        data-ocid={`admin.docs.forms.edit.${i + 1}.button`}
                        size="sm"
                        variant="outline"
                        className="h-7 px-2"
                        onClick={() => openEdit(f)}
                      >
                        <Pencil size={11} />
                      </Button>
                      <Button
                        data-ocid={`admin.docs.forms.delete.${i + 1}.button`}
                        size="sm"
                        variant="destructive"
                        className="h-7 px-2"
                        onClick={() => handleDelete(f.id)}
                      >
                        <Trash2 size={11} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent
          className="max-w-lg max-h-[90vh] overflow-y-auto"
          data-ocid="admin.docs.forms.dialog"
        >
          <DialogHeader>
            <DialogTitle>{editForm ? "Edit Form" : "Add New Form"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div>
              <Label htmlFor="gf-name" className="text-xs">
                Form Name *
              </Label>
              <Input
                data-ocid="admin.docs.forms.name.input"
                id="gf-name"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="PAN Card Application Form 49A"
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs">Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}
                >
                  <SelectTrigger
                    data-ocid="admin.docs.forms.category.select"
                    className="mt-1"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {FORM_CATEGORIES_ADMIN.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="gf-lang" className="text-xs">
                  Language
                </Label>
                <Input
                  data-ocid="admin.docs.forms.language.input"
                  id="gf-lang"
                  value={form.language}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, language: e.target.value }))
                  }
                  placeholder="English/Hindi"
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="gf-desc" className="text-xs">
                Description
              </Label>
              <Textarea
                data-ocid="admin.docs.forms.description.textarea"
                id="gf-desc"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                rows={2}
                className="mt-1 text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="gf-size" className="text-xs">
                  File Size
                </Label>
                <Input
                  data-ocid="admin.docs.forms.filesize.input"
                  id="gf-size"
                  value={form.fileSize}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, fileSize: e.target.value }))
                  }
                  placeholder="245 KB"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="gf-link" className="text-xs">
                  Download Link (URL)
                </Label>
                <Input
                  data-ocid="admin.docs.forms.link.input"
                  id="gf-link"
                  value={form.downloadLink}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, downloadLink: e.target.value }))
                  }
                  placeholder="https://..."
                  className="mt-1"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button
              data-ocid="admin.docs.forms.submit.button"
              onClick={handleSave}
              style={{ background: "#E67E22", color: "#fff" }}
            >
              <Save size={13} className="mr-1" />
              {editForm ? "Update" : "Add Form"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ── Section C: Special Services Management ────────────────────────────────────
function SpecialServicesAdmin() {
  const [services, setServices] = useState<AdminSpecialService[]>(() =>
    loadAdminSpecialServices(),
  );
  const [editOpen, setEditOpen] = useState(false);
  const [editSvc, setEditSvc] = useState<AdminSpecialService | null>(null);
  const [form, setForm] = useState<AdminSpecialService>({
    id: "",
    name: "",
    icon: "⭐",
    description: "",
    applyLink: "",
    guidance: "",
    heroTitle: "",
    heroSubtitle: "",
  });

  const openAdd = () => {
    setEditSvc(null);
    setForm({
      id: `svc_${Date.now()}`,
      name: "",
      icon: "⭐",
      description: "",
      applyLink: "",
      guidance: "",
      heroTitle: "",
      heroSubtitle: "",
    });
    setEditOpen(true);
  };

  const openEdit = (s: AdminSpecialService) => {
    setEditSvc(s);
    setForm({ ...s });
    setEditOpen(true);
  };

  const handleSave = () => {
    if (!form.name) {
      toast.error("Service name is required.");
      return;
    }
    const updated = editSvc
      ? services.map((s) => (s.id === editSvc.id ? form : s))
      : [...services, { ...form, id: form.id || `svc_${Date.now()}` }];
    setServices(updated);
    localStorage.setItem("specialServicesCards", JSON.stringify(updated));
    toast.success(editSvc ? "Service updated!" : "Service added!");
    setEditOpen(false);
  };

  const handleDelete = (id: string) => {
    const updated = services.filter((s) => s.id !== id);
    setServices(updated);
    localStorage.setItem("specialServicesCards", JSON.stringify(updated));
    toast.success("Service deleted.");
  };

  return (
    <div
      className="rounded-2xl p-5 mb-6"
      style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-bold text-base" style={{ color: "#0B1F2E" }}>
            ⭐ Special Services Cards
          </h4>
          <p className="text-xs" style={{ color: "#8BA5BB" }}>
            Manage special service registration cards (Udyam, FASSAI, etc.)
          </p>
        </div>
        <Button
          data-ocid="admin.docs.services.add.button"
          size="sm"
          onClick={openAdd}
          className="gap-1.5"
          style={{ background: "#1FB6B2", color: "#fff" }}
        >
          <Plus size={13} /> Add Service
        </Button>
      </div>

      <div
        className="rounded-xl overflow-hidden border"
        style={{ borderColor: "#E6ECF2" }}
      >
        <Table>
          <TableHeader>
            <TableRow style={{ background: "#F7F9FC" }}>
              <TableHead className="text-xs">Icon</TableHead>
              <TableHead className="text-xs">Name</TableHead>
              <TableHead className="text-xs">Apply Link</TableHead>
              <TableHead className="text-xs text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.map((s, i) => (
              <TableRow
                key={s.id}
                data-ocid={`admin.docs.services.row.${i + 1}`}
              >
                <TableCell className="text-xl">{s.icon}</TableCell>
                <TableCell className="font-medium text-sm">{s.name}</TableCell>
                <TableCell
                  className="text-xs truncate max-w-[140px]"
                  style={{ color: "#1FB6B2" }}
                >
                  {s.applyLink}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                    <Button
                      data-ocid={`admin.docs.services.edit.${i + 1}.button`}
                      size="sm"
                      variant="outline"
                      className="h-7 px-2"
                      onClick={() => openEdit(s)}
                    >
                      <Pencil size={11} />
                    </Button>
                    <Button
                      data-ocid={`admin.docs.services.delete.${i + 1}.button`}
                      size="sm"
                      variant="destructive"
                      className="h-7 px-2"
                      onClick={() => handleDelete(s.id)}
                    >
                      <Trash2 size={11} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent
          className="max-w-lg max-h-[90vh] overflow-y-auto"
          data-ocid="admin.docs.services.dialog"
        >
          <DialogHeader>
            <DialogTitle>
              {editSvc ? "Edit Service" : "Add New Service"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div className="grid grid-cols-4 gap-3">
              <div>
                <Label htmlFor="svc-icon" className="text-xs">
                  Icon
                </Label>
                <Input
                  data-ocid="admin.docs.services.icon.input"
                  id="svc-icon"
                  value={form.icon}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, icon: e.target.value }))
                  }
                  className="mt-1"
                />
              </div>
              <div className="col-span-3">
                <Label htmlFor="svc-name" className="text-xs">
                  Name *
                </Label>
                <Input
                  data-ocid="admin.docs.services.name.input"
                  id="svc-name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Udyam Registration"
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="svc-desc" className="text-xs">
                Description
              </Label>
              <Textarea
                data-ocid="admin.docs.services.desc.textarea"
                id="svc-desc"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                rows={2}
                className="mt-1 text-xs"
              />
            </div>
            <div>
              <Label htmlFor="svc-link" className="text-xs">
                Apply Link (URL — e.g. /udyam-registration)
              </Label>
              <Input
                data-ocid="admin.docs.services.link.input"
                id="svc-link"
                value={form.applyLink}
                onChange={(e) =>
                  setForm((f) => ({ ...f, applyLink: e.target.value }))
                }
                placeholder="/udyam-registration"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="svc-guidance" className="text-xs">
                Guidance Text
              </Label>
              <Textarea
                data-ocid="admin.docs.services.guidance.textarea"
                id="svc-guidance"
                value={form.guidance}
                onChange={(e) =>
                  setForm((f) => ({ ...f, guidance: e.target.value }))
                }
                rows={2}
                className="mt-1 text-xs"
              />
            </div>
            <div>
              <Label htmlFor="svc-htitle" className="text-xs">
                Hero Title
              </Label>
              <Input
                data-ocid="admin.docs.services.herotitle.input"
                id="svc-htitle"
                value={form.heroTitle}
                onChange={(e) =>
                  setForm((f) => ({ ...f, heroTitle: e.target.value }))
                }
                placeholder="Manash PC World - NextGen Udyam Registration"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="svc-hsubtitle" className="text-xs">
                Hero Subtitle
              </Label>
              <Input
                data-ocid="admin.docs.services.herosubtitle.input"
                id="svc-hsubtitle"
                value={form.heroSubtitle}
                onChange={(e) =>
                  setForm((f) => ({ ...f, heroSubtitle: e.target.value }))
                }
                placeholder="Without OTP User Collect Certificate"
                className="mt-1"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button
              data-ocid="admin.docs.services.submit.button"
              onClick={handleSave}
              style={{ background: "#1FB6B2", color: "#fff" }}
            >
              <Save size={13} className="mr-1" />
              {editSvc ? "Update" : "Add Service"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Document Form ────────────────────────────────────────────────────────────
interface DocFormData {
  title: string;
  category: DocumentCategory;
  description: string;
  requirements: string;
  steps: string;
  officialLink: string;
  processingTime: string;
}

const DEFAULT_DOC: DocFormData = {
  title: "",
  category: DocumentCategory.aadhaar,
  description: "",
  requirements: "",
  steps: "",
  officialLink: "",
  processingTime: "",
};

function DocumentsTab() {
  const { data: documents, isLoading } = useGetAllDocuments();
  const addDocument = useAddDocument();
  const updateDocument = useUpdateDocument();
  const deleteDocument = useDeleteDocument();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState<DocumentCard | null>(null);
  const [form, setForm] = useState<DocFormData>(DEFAULT_DOC);
  const [deleteConfirmId, setDeleteConfirmId] = useState<bigint | null>(null);

  const openAdd = () => {
    setEditingDoc(null);
    setForm(DEFAULT_DOC);
    setModalOpen(true);
  };

  const openEdit = (d: DocumentCard) => {
    setEditingDoc(d);
    setForm({
      title: d.title,
      category: d.category,
      description: d.description,
      requirements: d.requirements.join("\n"),
      steps: d.steps.join("\n"),
      officialLink: d.officialLink,
      processingTime: d.processingTime.toString(),
    });
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.title) {
      toast.error("Title is required.");
      return;
    }
    const doc: DocumentCard = {
      id: editingDoc?.id ?? 0n,
      title: form.title,
      category: form.category,
      description: form.description,
      requirements: form.requirements.split("\n").filter(Boolean),
      steps: form.steps.split("\n").filter(Boolean),
      officialLink: form.officialLink,
      processingTime: BigInt(form.processingTime || "7"),
    };
    try {
      if (editingDoc) {
        await updateDocument.mutateAsync(doc);
        toast.success("Document updated!");
      } else {
        await addDocument.mutateAsync(doc);
        toast.success("Document added!");
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Operation failed.");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteDocument.mutateAsync(id);
      toast.success("Document deleted.");
      setDeleteConfirmId(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
          Document Cards
        </h3>
        <Button
          data-ocid="admin.documents.add.button"
          size="sm"
          onClick={openAdd}
          className="gap-1.5 rounded-full"
          style={{ background: "#1FB6B2", color: "#fff" }}
        >
          <Plus size={14} /> Add Document
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="admin.documents.loading_state">
          {Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : (
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: "#E6ECF2" }}
        >
          <Table data-ocid="admin.documents.table">
            <TableHeader>
              <TableRow style={{ background: "#F7F9FC" }}>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Processing Time</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documents?.map((d, i) => (
                <TableRow
                  key={d.id.toString()}
                  data-ocid={`admin.documents.row.${i + 1}`}
                >
                  <TableCell className="font-medium text-sm">
                    {d.title}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {d.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">
                    {d.processingTime.toString()} days
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        data-ocid={`admin.documents.edit.button.${i + 1}`}
                        size="sm"
                        variant="outline"
                        className="h-7 px-2"
                        onClick={() => openEdit(d)}
                      >
                        <Pencil size={11} />
                      </Button>
                      <Button
                        data-ocid={`admin.documents.delete.button.${i + 1}`}
                        size="sm"
                        variant="destructive"
                        className="h-7 px-2"
                        onClick={() => setDeleteConfirmId(d.id)}
                      >
                        <Trash2 size={11} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          className="max-w-lg max-h-[90vh] overflow-y-auto"
          data-ocid="admin.documents.dialog"
        >
          <DialogHeader>
            <DialogTitle>
              {editingDoc ? "Edit Document" : "Add Document Card"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div>
              <Label htmlFor="dtitle">Title *</Label>
              <Input
                data-ocid="admin.documents.title.input"
                id="dtitle"
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="Aadhaar Card — New Enrollment"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, category: v as DocumentCategory }))
                  }
                >
                  <SelectTrigger data-ocid="admin.documents.category.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={DocumentCategory.aadhaar}>
                      Aadhaar
                    </SelectItem>
                    <SelectItem value={DocumentCategory.pan}>
                      PAN Card
                    </SelectItem>
                    <SelectItem value={DocumentCategory.passport}>
                      Passport
                    </SelectItem>
                    <SelectItem value={DocumentCategory.voter}>
                      Voter ID
                    </SelectItem>
                    <SelectItem value={DocumentCategory.driving}>
                      Driving License
                    </SelectItem>
                    <SelectItem value={DocumentCategory.other}>
                      Other
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="dtime">Processing Time (days)</Label>
                <Input
                  data-ocid="admin.documents.processing_time.input"
                  id="dtime"
                  type="number"
                  value={form.processingTime}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, processingTime: e.target.value }))
                  }
                  placeholder="7"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="ddesc">Description</Label>
              <Textarea
                data-ocid="admin.documents.description.textarea"
                id="ddesc"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                rows={2}
              />
            </div>
            <div>
              <Label htmlFor="dreqs">Requirements (one per line)</Label>
              <Textarea
                data-ocid="admin.documents.requirements.textarea"
                id="dreqs"
                value={form.requirements}
                onChange={(e) =>
                  setForm((f) => ({ ...f, requirements: e.target.value }))
                }
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="dsteps">Steps (one per line)</Label>
              <Textarea
                data-ocid="admin.documents.steps.textarea"
                id="dsteps"
                value={form.steps}
                onChange={(e) =>
                  setForm((f) => ({ ...f, steps: e.target.value }))
                }
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="dlink">Official Link</Label>
              <Input
                data-ocid="admin.documents.officiallink.input"
                id="dlink"
                value={form.officialLink}
                onChange={(e) =>
                  setForm((f) => ({ ...f, officialLink: e.target.value }))
                }
                placeholder="https://uidai.gov.in"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              data-ocid="admin.documents.cancel.button"
              variant="outline"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.documents.submit.button"
              disabled={addDocument.isPending || updateDocument.isPending}
              onClick={handleSubmit}
              style={{ background: "#1FB6B2", color: "#fff" }}
            >
              {(addDocument.isPending || updateDocument.isPending) && (
                <Loader2 size={14} className="mr-2 animate-spin" />
              )}
              {editingDoc ? "Update" : "Add Document"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={deleteConfirmId !== null}
        onOpenChange={() => setDeleteConfirmId(null)}
      >
        <DialogContent data-ocid="admin.documents.delete.dialog">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
          </DialogHeader>
          <p className="text-sm" style={{ color: "#5B6776" }}>
            Delete this document card? Cannot be undone.
          </p>
          <DialogFooter>
            <Button
              data-ocid="admin.documents.delete.cancel.button"
              variant="outline"
              onClick={() => setDeleteConfirmId(null)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.documents.delete.confirm.button"
              variant="destructive"
              disabled={deleteDocument.isPending}
              onClick={() =>
                deleteConfirmId !== null && handleDelete(deleteConfirmId)
              }
            >
              {deleteDocument.isPending ? (
                <Loader2 size={14} className="mr-2 animate-spin" />
              ) : null}{" "}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ─── Section D: Document Hub Settings (Hero + CSC URLs) ─── */}
      <div className="mt-8 mb-4">
        <div
          className="rounded-xl px-4 py-2.5 mb-5 flex items-center gap-2"
          style={{
            background:
              "linear-gradient(90deg, rgba(212,175,55,0.15), transparent)",
            borderLeft: "3px solid #D4AF37",
          }}
        >
          <FileText size={15} style={{ color: "#D4AF37" }} />
          <h4 className="font-bold text-sm" style={{ color: "#D4AF37" }}>
            📄 Document Hub Settings
          </h4>
        </div>
      </div>

      {/* Gov ID Cards Management */}
      <GovIDCardsAdmin />

      {/* Gov Forms Management */}
      <GovFormsAdmin />

      {/* Special Services Management */}
      <SpecialServicesAdmin />
    </div>
  );
}

// ---- Song Form ----
interface SongFormData {
  title: string;
  album: string;
  movie: string;
  year: string;
  style: SongStyle;
  language: SongLanguage;
  youtubeId: string;
  duration: string;
  lyrics: string;
}

const DEFAULT_SONG: SongFormData = {
  title: "",
  album: "",
  movie: "",
  year: new Date().getFullYear().toString(),
  style: SongStyle.bihu,
  language: SongLanguage.assamese,
  youtubeId: "",
  duration: "4:00",
  lyrics: "",
};

function SongsTab() {
  const { data: songs, isLoading } = useGetAllSongs();
  const addSong = useAddSong();
  const updateSong = useUpdateSong();
  const deleteSong = useDeleteSong();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingSong, setEditingSong] = useState<Song | null>(null);
  const [form, setForm] = useState<SongFormData>(DEFAULT_SONG);
  const [deleteConfirmId, setDeleteConfirmId] = useState<bigint | null>(null);

  // Featured Movie (localStorage)
  const [movieLink, setMovieLink] = useState<string>(() => {
    try {
      return localStorage.getItem("zubeenFeaturedMovie") || "";
    } catch {
      return "";
    }
  });

  const handleSaveMovie = () => {
    // Accept full YouTube URL or just the video ID
    let videoId = movieLink.trim();
    const ytMatch = videoId.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/,
    );
    if (ytMatch) videoId = ytMatch[1];
    try {
      localStorage.setItem("zubeenFeaturedMovie", videoId);
      toast.success(
        "Featured Movie saved! Reload the Zubeen Garg page to see it.",
      );
    } catch {
      toast.error("Failed to save movie link.");
    }
  };

  const openAdd = () => {
    setEditingSong(null);
    setForm(DEFAULT_SONG);
    setModalOpen(true);
  };

  const openEdit = (s: Song) => {
    setEditingSong(s);
    // Load lyrics from localStorage
    const savedLyrics = localStorage.getItem(`songLyrics_${s.id}`) ?? "";
    setForm({
      title: s.title,
      album: s.album,
      movie: s.movie,
      year: s.year.toString(),
      style: s.style,
      language: s.language,
      youtubeId: s.youtubeId,
      duration: s.duration,
      lyrics: savedLyrics,
    });
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.title || !form.album) {
      toast.error("Title and Album are required.");
      return;
    }
    const song: Song = {
      id: editingSong?.id ?? 0n,
      title: form.title,
      album: form.album,
      movie: form.movie || "",
      year: BigInt(form.year || new Date().getFullYear()),
      style: form.style,
      language: form.language,
      youtubeId: form.youtubeId,
      duration: form.duration,
    };
    try {
      if (editingSong) {
        await updateSong.mutateAsync(song);
        // Save lyrics to localStorage keyed by song ID
        if (form.lyrics.trim()) {
          localStorage.setItem(
            `songLyrics_${editingSong.id}`,
            form.lyrics.trim(),
          );
        } else {
          localStorage.removeItem(`songLyrics_${editingSong.id}`);
        }
        toast.success("Song updated!");
      } else {
        const result = await addSong.mutateAsync(song);
        void result;
        // For new songs we don't have an ID yet, store with a temp key
        // will be resolved on next page load from the list
        if (form.lyrics.trim()) {
          localStorage.setItem(
            `songLyricsTemp_${form.title.replace(/\s+/g, "_")}`,
            form.lyrics.trim(),
          );
        }
        toast.success("Song added!");
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Operation failed.");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteSong.mutateAsync(id);
      toast.success("Song deleted.");
      setDeleteConfirmId(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete song.",
      );
    }
  };

  return (
    <div>
      {/* Featured Movie Section */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{
          background: "linear-gradient(135deg, #1A0F00, #0F0900)",
          border: "1px solid rgba(212,175,55,0.3)",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: "rgba(212,175,55,0.15)",
              border: "1px solid rgba(212,175,55,0.3)",
            }}
          >
            <Clapperboard size={16} style={{ color: "#D4AF37" }} />
          </div>
          <div>
            <h4 className="font-bold text-sm" style={{ color: "#F0E0A0" }}>
              🎬 Zubeen Garg — Featured Movie
            </h4>
            <p className="text-xs" style={{ color: "#6B5B3A" }}>
              Paste a YouTube URL or Video ID. Shown on the tribute page.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Input
            data-ocid="admin.songs.movie_link.input"
            value={movieLink}
            onChange={(e) => setMovieLink(e.target.value)}
            placeholder="https://youtube.com/watch?v=... or video ID"
            className="flex-1 text-sm"
            style={{
              background: "rgba(255,255,255,0.06)",
              borderColor: "rgba(212,175,55,0.3)",
              color: "#E8D5A0",
            }}
          />
          <Button
            data-ocid="admin.songs.save_movie.button"
            onClick={handleSaveMovie}
            className="gap-1.5 flex-shrink-0 font-bold"
            style={{ background: "#D4AF37", color: "#0B0E14" }}
          >
            <Save size={14} /> Save Movie
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
          Songs
        </h3>
        <Button
          data-ocid="admin.songs.add.button"
          size="sm"
          onClick={openAdd}
          className="gap-1.5 rounded-full"
          style={{ background: "#D4AF37", color: "#0B0E14" }}
        >
          <Plus size={14} /> Add Song
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="admin.songs.loading_state">
          {Array.from({ length: 5 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : (
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: "#E6ECF2" }}
        >
          <Table data-ocid="admin.songs.table">
            <TableHeader>
              <TableRow style={{ background: "#F7F9FC" }}>
                <TableHead>Title</TableHead>
                <TableHead>Album</TableHead>
                <TableHead>Style</TableHead>
                <TableHead>Language</TableHead>
                <TableHead>Year</TableHead>
                <TableHead>YouTube ID</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {songs?.map((s, i) => (
                <TableRow
                  key={s.id.toString()}
                  data-ocid={`admin.songs.row.${i + 1}`}
                >
                  <TableCell className="font-medium text-sm max-w-[180px]">
                    <div className="truncate">{s.title}</div>
                  </TableCell>
                  <TableCell className="text-sm max-w-[140px]">
                    <div className="truncate text-xs text-gray-500">
                      {s.album}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs capitalize">
                      {s.style}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs capitalize">
                      {s.language}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs">{s.year.toString()}</TableCell>
                  <TableCell className="text-xs">
                    {s.youtubeId ? (
                      <span
                        className="px-1.5 py-0.5 rounded text-xs"
                        style={{
                          background: "rgba(255,0,0,0.1)",
                          color: "#DC2626",
                        }}
                      >
                        {s.youtubeId.substring(0, 8)}...
                      </span>
                    ) : (
                      <span className="text-gray-400 text-xs">No ID</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        data-ocid={`admin.songs.edit.button.${i + 1}`}
                        size="sm"
                        variant="outline"
                        className="h-7 px-2 text-xs"
                        onClick={() => openEdit(s)}
                      >
                        <Pencil size={11} />
                      </Button>
                      <Button
                        data-ocid={`admin.songs.delete.button.${i + 1}`}
                        size="sm"
                        variant="destructive"
                        className="h-7 px-2 text-xs"
                        onClick={() => setDeleteConfirmId(s.id)}
                      >
                        <Trash2 size={11} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          className="max-w-lg max-h-[90vh] overflow-y-auto"
          data-ocid="admin.songs.dialog"
        >
          <DialogHeader>
            <DialogTitle>
              {editingSong ? "Edit Song" : "Add New Song"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div>
              <Label htmlFor="stitle">Song Title *</Label>
              <Input
                data-ocid="admin.songs.title.input"
                id="stitle"
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="Rangoli Bihu"
              />
            </div>
            <div>
              <Label htmlFor="salbum">Album *</Label>
              <Input
                data-ocid="admin.songs.album.input"
                id="salbum"
                value={form.album}
                onChange={(e) =>
                  setForm((f) => ({ ...f, album: e.target.value }))
                }
                placeholder="Bihu Collection Vol.1"
              />
            </div>
            <div>
              <Label htmlFor="smovie">Movie (if any)</Label>
              <Input
                data-ocid="admin.songs.movie.input"
                id="smovie"
                value={form.movie}
                onChange={(e) =>
                  setForm((f) => ({ ...f, movie: e.target.value }))
                }
                placeholder="Leave blank if not a film song"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Style</Label>
                <Select
                  value={form.style}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, style: v as SongStyle }))
                  }
                >
                  <SelectTrigger data-ocid="admin.songs.style.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.values(SongStyle) as string[]).map((s) => (
                      <SelectItem key={s} value={s}>
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Language</Label>
                <Select
                  value={form.language}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, language: v as SongLanguage }))
                  }
                >
                  <SelectTrigger data-ocid="admin.songs.language.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.values(SongLanguage) as string[]).map((l) => (
                      <SelectItem key={l} value={l}>
                        {l.charAt(0).toUpperCase() + l.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="syear">Year</Label>
                <Input
                  data-ocid="admin.songs.year.input"
                  id="syear"
                  type="number"
                  value={form.year}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, year: e.target.value }))
                  }
                  placeholder="2024"
                />
              </div>
              <div>
                <Label htmlFor="sduration">Duration</Label>
                <Input
                  data-ocid="admin.songs.duration.input"
                  id="sduration"
                  value={form.duration}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, duration: e.target.value }))
                  }
                  placeholder="4:30"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="sytid">YouTube Video ID</Label>
              <Input
                data-ocid="admin.songs.youtube.input"
                id="sytid"
                value={form.youtubeId}
                onChange={(e) =>
                  setForm((f) => ({ ...f, youtubeId: e.target.value }))
                }
                placeholder="e.g. QVvqPm2BGMQ (the part after ?v= in YouTube URL)"
              />
              <p className="text-xs text-gray-400 mt-1">
                Paste the YouTube video ID (11 characters). Leave blank if no
                video.
              </p>
            </div>
            <div>
              <Label htmlFor="slyrics">Song Lyrics (Assamese/Hindi)</Label>
              <Textarea
                data-ocid="admin.songs.lyrics.textarea"
                id="slyrics"
                value={form.lyrics}
                onChange={(e) =>
                  setForm((f) => ({ ...f, lyrics: e.target.value }))
                }
                placeholder="Enter lyrics here (supports Assamese script)"
                rows={6}
                className="mt-1 text-sm"
                style={{
                  fontFamily: "'Noto Sans Bengali', 'Noto Serif', serif",
                }}
              />
              <p className="text-xs mt-1" style={{ color: "#8BA5BB" }}>
                Optional. Supports Assamese (অসমীয়া), Hindi, and other scripts.
                Shown as popup on the Zubeen page.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              data-ocid="admin.songs.cancel.button"
              variant="outline"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.songs.submit.button"
              disabled={addSong.isPending || updateSong.isPending}
              onClick={handleSubmit}
              style={{ background: "#D4AF37", color: "#0B0E14" }}
            >
              {(addSong.isPending || updateSong.isPending) && (
                <Loader2 size={14} className="mr-2 animate-spin" />
              )}
              {editingSong ? "Update Song" : "Add Song"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={deleteConfirmId !== null}
        onOpenChange={() => setDeleteConfirmId(null)}
      >
        <DialogContent data-ocid="admin.songs.delete.dialog">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
          </DialogHeader>
          <p className="text-sm" style={{ color: "#5B6776" }}>
            Delete this song? Cannot be undone.
          </p>
          <DialogFooter>
            <Button
              data-ocid="admin.songs.delete.cancel.button"
              variant="outline"
              onClick={() => setDeleteConfirmId(null)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.songs.delete.confirm.button"
              variant="destructive"
              disabled={deleteSong.isPending}
              onClick={() =>
                deleteConfirmId !== null && handleDelete(deleteConfirmId)
              }
            >
              {deleteSong.isPending ? (
                <Loader2 size={14} className="mr-2 animate-spin" />
              ) : null}{" "}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ---- Site Settings Tab ----
const DEFAULT_SETTINGS: SiteSettings = {
  siteName: "NextGen IT Hub",
  tagline: "Your Digital Partner in Assam",
  heroTitle: "Welcome to NextGen IT Hub",
  heroSubtitle:
    "Premium IT services, laptops, jobs, and government document assistance in Assam",
  announcementBanner: "",
  contactPhone: "",
  contactEmail: "",
  contactAddress: "",
};

function SiteSettingsTab() {
  const { data: savedSettings, refetch, isLoading } = useGetSiteSettings();
  const saveSettings = useSaveSiteSettings();
  const [form, setForm] = useState<SiteSettings>(DEFAULT_SETTINGS);

  // localStorage-only hero title/subtitle
  const [localHeroTitle, setLocalHeroTitle] = useState<string>(() => {
    try {
      return localStorage.getItem("siteHeroTitle") || "";
    } catch {
      return "";
    }
  });
  const [localHeroSubtitle, setLocalHeroSubtitle] = useState<string>(() => {
    try {
      return localStorage.getItem("siteHeroSubtitle") || "";
    } catch {
      return "";
    }
  });

  const handleSaveLocalHero = () => {
    try {
      localStorage.setItem("siteHeroTitle", localHeroTitle);
      localStorage.setItem("siteHeroSubtitle", localHeroSubtitle);
      toast.success("Hero text saved! Reload the homepage to see changes.");
    } catch {
      toast.error("Failed to save hero text.");
    }
  };

  // Store hero
  const [localStoreHeroTitle, setLocalStoreHeroTitle] = useState<string>(() => {
    try {
      return localStorage.getItem("siteStoreHeroTitle") || "";
    } catch {
      return "";
    }
  });
  const [localStoreHeroSubtitle, setLocalStoreHeroSubtitle] = useState<string>(
    () => {
      try {
        return localStorage.getItem("siteStoreHeroSubtitle") || "";
      } catch {
        return "";
      }
    },
  );
  const handleSaveStoreHero = () => {
    try {
      localStorage.setItem("siteStoreHeroTitle", localStoreHeroTitle);
      localStorage.setItem("siteStoreHeroSubtitle", localStoreHeroSubtitle);
      toast.success("Store hero saved! Reload the Store page to see changes.");
    } catch {
      toast.error("Failed to save.");
    }
  };

  // Jobs hero
  const [localJobsHeroTitle, setLocalJobsHeroTitle] = useState<string>(() => {
    try {
      return localStorage.getItem("siteJobsHeroTitle") || "";
    } catch {
      return "";
    }
  });
  const [localJobsHeroSubtitle, setLocalJobsHeroSubtitle] = useState<string>(
    () => {
      try {
        return localStorage.getItem("siteJobsHeroSubtitle") || "";
      } catch {
        return "";
      }
    },
  );
  const handleSaveJobsHero = () => {
    try {
      localStorage.setItem("siteJobsHeroTitle", localJobsHeroTitle);
      localStorage.setItem("siteJobsHeroSubtitle", localJobsHeroSubtitle);
      toast.success("Jobs hero saved! Reload the Jobs page to see changes.");
    } catch {
      toast.error("Failed to save.");
    }
  };

  // Docs hero
  const [localDocsHeroTitle, setLocalDocsHeroTitle] = useState<string>(() => {
    try {
      return localStorage.getItem("siteDocsHeroTitle") || "";
    } catch {
      return "";
    }
  });
  const [localDocsHeroSubtitle, setLocalDocsHeroSubtitle] = useState<string>(
    () => {
      try {
        return localStorage.getItem("siteDocsHeroSubtitle") || "";
      } catch {
        return "";
      }
    },
  );
  const handleSaveDocsHero = () => {
    try {
      localStorage.setItem("siteDocsHeroTitle", localDocsHeroTitle);
      localStorage.setItem("siteDocsHeroSubtitle", localDocsHeroSubtitle);
      toast.success(
        "Docs hero saved! Reload the Documents page to see changes.",
      );
    } catch {
      toast.error("Failed to save.");
    }
  };

  // Contact Us hero
  const [contactHeroTitle, setContactHeroTitle] = useState<string>(() => {
    try {
      return localStorage.getItem("siteContactHeroTitle") || "";
    } catch {
      return "";
    }
  });
  const [contactHeroSubtitle, setContactHeroSubtitle] = useState<string>(() => {
    try {
      return localStorage.getItem("siteContactHeroSubtitle") || "";
    } catch {
      return "";
    }
  });
  const handleSaveContactHero = () => {
    try {
      localStorage.setItem("siteContactHeroTitle", contactHeroTitle);
      localStorage.setItem("siteContactHeroSubtitle", contactHeroSubtitle);
      toast.success(
        "Contact Us hero saved! Reload the Contact page to see changes.",
      );
    } catch {
      toast.error("Failed to save.");
    }
  };

  // CSC Button URLs
  const [cscLoginUrl, setCscLoginUrl] = useState<string>(() => {
    try {
      return localStorage.getItem("cscLoginUrl") || "https://www.csc.gov.in/";
    } catch {
      return "https://www.csc.gov.in/";
    }
  });
  const [cscVleUrl, setCscVleUrl] = useState<string>(() => {
    try {
      return (
        localStorage.getItem("cscVleRegisterUrl") ||
        "https://register.csc.gov.in/"
      );
    } catch {
      return "https://register.csc.gov.in/";
    }
  });
  const handleSaveCscUrls = () => {
    try {
      localStorage.setItem(
        "cscLoginUrl",
        cscLoginUrl || "https://www.csc.gov.in/",
      );
      localStorage.setItem(
        "cscVleRegisterUrl",
        cscVleUrl || "https://register.csc.gov.in/",
      );
      toast.success(
        "CSC URLs saved! Reload the Documents page to see changes.",
      );
    } catch {
      toast.error("Failed to save.");
    }
  };

  // Admit Card settings
  const DEFAULT_ADMIT_CATS = [
    "Education",
    "Exam",
    "Other Government Exam",
    "Upcoming Admit Card",
  ];
  const [admitCardHeroTitle, setAdmitCardHeroTitle] = useState<string>(() => {
    try {
      return localStorage.getItem("admitCardHeroTitle") || "";
    } catch {
      return "";
    }
  });
  const [admitCardHeroSubtitle, setAdmitCardHeroSubtitle] = useState<string>(
    () => {
      try {
        return localStorage.getItem("admitCardHeroSubtitle") || "";
      } catch {
        return "";
      }
    },
  );
  const [admitCardCategories, setAdmitCardCategories] = useState<string[]>(
    () => {
      try {
        const saved = localStorage.getItem("admitCardNavCategories");
        if (saved) return JSON.parse(saved) as string[];
      } catch {
        /* ignore */
      }
      return [...DEFAULT_ADMIT_CATS];
    },
  );
  const handleSaveAdmitCardHero = () => {
    try {
      localStorage.setItem("admitCardHeroTitle", admitCardHeroTitle);
      localStorage.setItem("admitCardHeroSubtitle", admitCardHeroSubtitle);
      toast.success("Admit Card hero saved!");
    } catch {
      toast.error("Failed to save.");
    }
  };
  const handleSaveAdmitCategories = () => {
    try {
      localStorage.setItem(
        "admitCardNavCategories",
        JSON.stringify(admitCardCategories.filter(Boolean)),
      );
      toast.success("Admit Card categories saved!");
    } catch {
      toast.error("Failed to save.");
    }
  };

  useEffect(() => {
    if (savedSettings) {
      setForm(savedSettings);
    }
  }, [savedSettings]);

  const handleLoad = async () => {
    const result = await refetch();
    if (result.data) {
      setForm(result.data);
      toast.success("Settings loaded from backend!");
    } else {
      toast.info("No saved settings found. Using defaults.");
    }
  };

  const handleSave = async () => {
    try {
      await saveSettings.mutateAsync(form);
      toast.success("Site settings saved successfully!");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save settings.",
      );
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
            Site Settings
          </h3>
          <p className="text-sm" style={{ color: "#8BA5BB" }}>
            Edit your website name, hero text, contact info, and announcements.
          </p>
        </div>
        <Button
          data-ocid="admin.settings.load.button"
          variant="outline"
          size="sm"
          onClick={handleLoad}
          className="gap-1.5"
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <RefreshCw size={13} />
          )}
          Load Current
        </Button>
      </div>

      {/* Homepage Hero Text (localStorage only) */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{
          background: "linear-gradient(135deg, #061A2A, #0B1F2E)",
          border: "1px solid rgba(31,182,178,0.25)",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(31,182,178,0.15)" }}
          >
            <Pencil size={15} style={{ color: "#1FB6B2" }} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">
              ✏️ Homepage Hero Text (Instant Edit)
            </h4>
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              Saved locally — visible on reload. No backend needed.
            </p>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <Label
              htmlFor="ls-hero-title"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Hero Title
            </Label>
            <Input
              data-ocid="admin.settings.local_herotitle.input"
              id="ls-hero-title"
              value={localHeroTitle}
              onChange={(e) => setLocalHeroTitle(e.target.value)}
              placeholder="Your One-Stop (default)"
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(31,182,178,0.3)",
                color: "#fff",
              }}
            />
          </div>
          <div>
            <Label
              htmlFor="ls-hero-subtitle"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Hero Subtitle / Description
            </Label>
            <Textarea
              data-ocid="admin.settings.local_herosubtitle.textarea"
              id="ls-hero-subtitle"
              value={localHeroSubtitle}
              onChange={(e) => setLocalHeroSubtitle(e.target.value)}
              placeholder="Computer repairs, electronics store, government job alerts..."
              rows={2}
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(31,182,178,0.3)",
                color: "#fff",
              }}
            />
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <Button
            data-ocid="admin.settings.save_local_hero.button"
            onClick={handleSaveLocalHero}
            className="gap-2"
            style={{ background: "#1FB6B2", color: "#fff" }}
          >
            <Save size={14} />
            Save Hero Text
          </Button>
        </div>
      </div>

      {/* Store Page Hero */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{
          background: "linear-gradient(135deg, #061A2A, #0B1F2E)",
          border: "1px solid rgba(40,116,240,0.25)",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(40,116,240,0.15)" }}
          >
            <Package size={15} style={{ color: "#2874F0" }} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">
              🛒 Store Page Hero Text
            </h4>
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              Edits the Store page header title and subtitle.
            </p>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <Label
              htmlFor="ls-store-title"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Store Hero Title
            </Label>
            <Input
              data-ocid="admin.settings.store_herotitle.input"
              id="ls-store-title"
              value={localStoreHeroTitle}
              onChange={(e) => setLocalStoreHeroTitle(e.target.value)}
              placeholder="Electronics & Computer Store (default)"
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(40,116,240,0.3)",
                color: "#fff",
              }}
            />
          </div>
          <div>
            <Label
              htmlFor="ls-store-subtitle"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Store Hero Subtitle
            </Label>
            <Textarea
              data-ocid="admin.settings.store_herosubtitle.textarea"
              id="ls-store-subtitle"
              value={localStoreHeroSubtitle}
              onChange={(e) => setLocalStoreHeroSubtitle(e.target.value)}
              placeholder="50,000+ products across 20+ categories"
              rows={2}
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(40,116,240,0.3)",
                color: "#fff",
              }}
            />
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <Button
            data-ocid="admin.settings.save_store_hero.button"
            onClick={handleSaveStoreHero}
            className="gap-2"
            style={{ background: "#2874F0", color: "#fff" }}
          >
            <Save size={14} />
            Save Store Hero
          </Button>
        </div>
      </div>

      {/* Jobs Page Hero */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{
          background: "linear-gradient(135deg, #061A2A, #0B1F2E)",
          border: "1px solid rgba(99,102,241,0.25)",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(99,102,241,0.15)" }}
          >
            <Briefcase size={15} style={{ color: "#6366F1" }} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">
              💼 Jobs Page Hero Text
            </h4>
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              Edits the Jobs Portal page header title and subtitle.
            </p>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <Label
              htmlFor="ls-jobs-title"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Jobs Hero Title
            </Label>
            <Input
              data-ocid="admin.settings.jobs_herotitle.input"
              id="ls-jobs-title"
              value={localJobsHeroTitle}
              onChange={(e) => setLocalJobsHeroTitle(e.target.value)}
              placeholder="Job Portal (default)"
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(99,102,241,0.3)",
                color: "#fff",
              }}
            />
          </div>
          <div>
            <Label
              htmlFor="ls-jobs-subtitle"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Jobs Hero Subtitle
            </Label>
            <Textarea
              data-ocid="admin.settings.jobs_herosubtitle.textarea"
              id="ls-jobs-subtitle"
              value={localJobsHeroSubtitle}
              onChange={(e) => setLocalJobsHeroSubtitle(e.target.value)}
              placeholder="Latest government and private sector job notifications..."
              rows={2}
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(99,102,241,0.3)",
                color: "#fff",
              }}
            />
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <Button
            data-ocid="admin.settings.save_jobs_hero.button"
            onClick={handleSaveJobsHero}
            className="gap-2"
            style={{ background: "#6366F1", color: "#fff" }}
          >
            <Save size={14} />
            Save Jobs Hero
          </Button>
        </div>
      </div>

      {/* Documents Page Hero */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{
          background: "linear-gradient(135deg, #061A2A, #0B1F2E)",
          border: "1px solid rgba(16,185,129,0.25)",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(16,185,129,0.15)" }}
          >
            <FileText size={15} style={{ color: "#10B981" }} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">
              📄 Documents Page Hero Text
            </h4>
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              Edits the Document Hub page header title and subtitle.
            </p>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <Label
              htmlFor="ls-docs-title"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Documents Hero Title
            </Label>
            <Input
              data-ocid="admin.settings.docs_herotitle.input"
              id="ls-docs-title"
              value={localDocsHeroTitle}
              onChange={(e) => setLocalDocsHeroTitle(e.target.value)}
              placeholder="Government ID & Document Hub (default)"
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(16,185,129,0.3)",
                color: "#fff",
              }}
            />
          </div>
          <div>
            <Label
              htmlFor="ls-docs-subtitle"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Documents Hero Subtitle
            </Label>
            <Textarea
              data-ocid="admin.settings.docs_herosubtitle.textarea"
              id="ls-docs-subtitle"
              value={localDocsHeroSubtitle}
              onChange={(e) => setLocalDocsHeroSubtitle(e.target.value)}
              placeholder="Step-by-step guidance for all major government documents..."
              rows={2}
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(16,185,129,0.3)",
                color: "#fff",
              }}
            />
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <Button
            data-ocid="admin.settings.save_docs_hero.button"
            onClick={handleSaveDocsHero}
            className="gap-2"
            style={{ background: "#10B981", color: "#fff" }}
          >
            <Save size={14} />
            Save Docs Hero
          </Button>
        </div>
      </div>

      {/* SECTION A — Contact Us Page Hero */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{
          background: "linear-gradient(135deg, #061A2A, #0B1F2E)",
          border: "1px solid rgba(8,145,178,0.35)",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(8,145,178,0.18)" }}
          >
            <Globe size={15} style={{ color: "#0891B2" }} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">
              📞 Contact Us Page Hero Text
            </h4>
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              Edits the Contact Us page hero title and subtitle.
            </p>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <Label
              htmlFor="ls-contact-title"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Contact Us Hero Title
            </Label>
            <Input
              data-ocid="admin.settings.contact_herotitle.input"
              id="ls-contact-title"
              value={contactHeroTitle}
              onChange={(e) => setContactHeroTitle(e.target.value)}
              placeholder="Contact NextGen IT Hub (default)"
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(8,145,178,0.3)",
                color: "#fff",
              }}
            />
          </div>
          <div>
            <Label
              htmlFor="ls-contact-subtitle"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Contact Us Hero Subtitle
            </Label>
            <Textarea
              data-ocid="admin.settings.contact_herosubtitle.textarea"
              id="ls-contact-subtitle"
              value={contactHeroSubtitle}
              onChange={(e) => setContactHeroSubtitle(e.target.value)}
              placeholder="We are here to help you. Reach out to us anytime."
              rows={2}
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(8,145,178,0.3)",
                color: "#fff",
              }}
            />
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <Button
            data-ocid="admin.settings.save_contact_hero.button"
            onClick={handleSaveContactHero}
            className="gap-2"
            style={{ background: "#0891B2", color: "#fff" }}
          >
            <Save size={14} />
            Save Contact Hero
          </Button>
        </div>
      </div>

      {/* SECTION B — CSC Button URLs */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{
          background: "#F7F9FC",
          border: "1px solid #E6ECF2",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(40,116,240,0.12)" }}
          >
            <Key size={15} style={{ color: "#2874F0" }} />
          </div>
          <div>
            <h4 className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
              🏛️ CSC Button URLs
            </h4>
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              Customize the CSC Login and CSC VLE Register button links in
              Document Hub.
            </p>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <Label
              htmlFor="csc-login-url"
              className="text-xs font-semibold mb-1.5 block"
              style={{ color: "#5B6776" }}
            >
              CSC Login Button URL
            </Label>
            <Input
              data-ocid="admin.settings.csc_login_url.input"
              id="csc-login-url"
              type="url"
              value={cscLoginUrl}
              onChange={(e) => setCscLoginUrl(e.target.value)}
              placeholder="https://www.csc.gov.in/"
              className="text-sm"
            />
          </div>
          <div>
            <Label
              htmlFor="csc-vle-url"
              className="text-xs font-semibold mb-1.5 block"
              style={{ color: "#5B6776" }}
            >
              CSC VLE Register Button URL
            </Label>
            <Input
              data-ocid="admin.settings.csc_vle_url.input"
              id="csc-vle-url"
              type="url"
              value={cscVleUrl}
              onChange={(e) => setCscVleUrl(e.target.value)}
              placeholder="https://register.csc.gov.in/"
              className="text-sm"
            />
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <Button
            data-ocid="admin.settings.save_csc_urls.button"
            onClick={handleSaveCscUrls}
            className="gap-2"
            style={{ background: "#2874F0", color: "#fff" }}
          >
            <Save size={14} />
            Save CSC URLs
          </Button>
        </div>
      </div>

      {/* SECTION C — Admit Card Section Settings */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{
          background: "linear-gradient(135deg, #061A2A, #0B1F2E)",
          border: "1px solid rgba(212,175,55,0.35)",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(212,175,55,0.15)" }}
          >
            <FileText size={15} style={{ color: "#D4AF37" }} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">
              🎓 Admit Card Section Settings
            </h4>
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              Edit the Admit Card widget hero text and navigation categories.
            </p>
          </div>
        </div>
        <div className="space-y-3 mb-4">
          <div>
            <Label
              htmlFor="admit-hero-title"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Hero Title
            </Label>
            <Input
              data-ocid="admin.settings.admitcard_title.input"
              id="admit-hero-title"
              value={admitCardHeroTitle}
              onChange={(e) => setAdmitCardHeroTitle(e.target.value)}
              placeholder="Admit Card (default)"
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(212,175,55,0.3)",
                color: "#fff",
              }}
            />
          </div>
          <div>
            <Label
              htmlFor="admit-hero-subtitle"
              className="text-xs mb-1.5 block font-semibold"
              style={{ color: "#C7D2E0" }}
            >
              Hero Subtitle
            </Label>
            <Textarea
              data-ocid="admin.settings.admitcard_subtitle.textarea"
              id="admit-hero-subtitle"
              value={admitCardHeroSubtitle}
              onChange={(e) => setAdmitCardHeroSubtitle(e.target.value)}
              placeholder="Download your admit cards for exams and recruitments (default)"
              rows={2}
              style={{
                background: "rgba(255,255,255,0.07)",
                borderColor: "rgba(212,175,55,0.3)",
                color: "#fff",
              }}
            />
          </div>
        </div>
        <div className="flex justify-end mb-5">
          <Button
            data-ocid="admin.settings.save_admitcard_hero.button"
            onClick={handleSaveAdmitCardHero}
            className="gap-2"
            style={{ background: "#D4AF37", color: "#0B1F2E" }}
          >
            <Save size={14} />
            Save Admit Card Hero
          </Button>
        </div>

        {/* Navigation Categories */}
        <div
          className="rounded-xl p-4"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(212,175,55,0.2)",
          }}
        >
          <p
            className="text-xs font-bold uppercase tracking-wider mb-3"
            style={{ color: "#D4AF37" }}
          >
            Navigation Categories
          </p>
          <div className="space-y-2 mb-3">
            {admitCardCategories.map((cat, idx) => (
              <div
                key={`admitcat-${String(idx)}`}
                className="flex items-center gap-2"
              >
                <Input
                  data-ocid={`admin.settings.admitcard_cat.${idx + 1}.input`}
                  value={cat}
                  onChange={(e) => {
                    const updated = [...admitCardCategories];
                    updated[idx] = e.target.value;
                    setAdmitCardCategories(updated);
                  }}
                  className="flex-1 text-sm"
                  placeholder={`Category ${idx + 1}`}
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    borderColor: "rgba(212,175,55,0.25)",
                    color: "#fff",
                  }}
                />
                <Button
                  data-ocid={`admin.settings.admitcard_cat_delete.${idx + 1}.button`}
                  size="sm"
                  variant="destructive"
                  className="h-8 w-8 p-0 flex-shrink-0"
                  onClick={() =>
                    setAdmitCardCategories(
                      admitCardCategories.filter((_, i) => i !== idx),
                    )
                  }
                  aria-label={`Delete category ${idx + 1}`}
                >
                  <Trash2 size={12} />
                </Button>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button
              data-ocid="admin.settings.admitcard_cat_add.button"
              size="sm"
              variant="outline"
              className="gap-1.5"
              style={{ borderColor: "rgba(212,175,55,0.4)", color: "#D4AF37" }}
              onClick={() =>
                setAdmitCardCategories([...admitCardCategories, ""])
              }
            >
              <Plus size={13} /> Add Category
            </Button>
            <Button
              data-ocid="admin.settings.save_admitcard_cats.button"
              size="sm"
              onClick={handleSaveAdmitCategories}
              style={{ background: "#D4AF37", color: "#0B1F2E" }}
              className="gap-1.5"
            >
              <Save size={13} /> Save Categories
            </Button>
          </div>
        </div>
      </div>

      <div
        className="rounded-2xl p-6 space-y-5"
        style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <Label htmlFor="ss-name" className="font-medium">
              Site Name
            </Label>
            <Input
              data-ocid="admin.settings.sitename.input"
              id="ss-name"
              value={form.siteName}
              onChange={(e) =>
                setForm((f) => ({ ...f, siteName: e.target.value }))
              }
              placeholder="NextGen IT Hub"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="ss-tagline" className="font-medium">
              Tagline
            </Label>
            <Input
              data-ocid="admin.settings.tagline.input"
              id="ss-tagline"
              value={form.tagline}
              onChange={(e) =>
                setForm((f) => ({ ...f, tagline: e.target.value }))
              }
              placeholder="Your Digital Partner in Assam"
              className="mt-1"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="ss-hero-title" className="font-medium">
            Hero Title
          </Label>
          <Input
            data-ocid="admin.settings.herotitle.input"
            id="ss-hero-title"
            value={form.heroTitle}
            onChange={(e) =>
              setForm((f) => ({ ...f, heroTitle: e.target.value }))
            }
            placeholder="Welcome to NextGen IT Hub"
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="ss-hero-subtitle" className="font-medium">
            Hero Subtitle
          </Label>
          <Textarea
            data-ocid="admin.settings.herosubtitle.textarea"
            id="ss-hero-subtitle"
            value={form.heroSubtitle}
            onChange={(e) =>
              setForm((f) => ({ ...f, heroSubtitle: e.target.value }))
            }
            placeholder="Premium IT services, laptops, jobs, and government document assistance in Assam"
            className="mt-1"
            rows={2}
          />
        </div>

        <div>
          <Label htmlFor="ss-banner" className="font-medium">
            Announcement Banner
            <span
              className="ml-2 text-xs font-normal"
              style={{ color: "#8BA5BB" }}
            >
              (shown as top banner on homepage)
            </span>
          </Label>
          <Textarea
            data-ocid="admin.settings.banner.textarea"
            id="ss-banner"
            value={form.announcementBanner}
            onChange={(e) =>
              setForm((f) => ({ ...f, announcementBanner: e.target.value }))
            }
            placeholder="🎉 Special Offer: Get 10% off all laptops this month! | New government job listings added."
            className="mt-1"
            rows={2}
          />
        </div>

        <div className="border-t pt-5" style={{ borderColor: "#E6ECF2" }}>
          <h4
            className="font-semibold text-sm mb-4"
            style={{ color: "#0B1F2E" }}
          >
            Contact Information
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="ss-phone" className="font-medium">
                Contact Phone
              </Label>
              <Input
                data-ocid="admin.settings.phone.input"
                id="ss-phone"
                value={form.contactPhone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, contactPhone: e.target.value }))
                }
                placeholder="+91 98765 43210"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="ss-email" className="font-medium">
                Contact Email
              </Label>
              <Input
                data-ocid="admin.settings.email.input"
                id="ss-email"
                type="email"
                value={form.contactEmail}
                onChange={(e) =>
                  setForm((f) => ({ ...f, contactEmail: e.target.value }))
                }
                placeholder="info@nextgenithub.in"
                className="mt-1"
              />
            </div>
          </div>
          <div className="mt-4">
            <Label htmlFor="ss-address" className="font-medium">
              Contact Address
            </Label>
            <Textarea
              data-ocid="admin.settings.address.textarea"
              id="ss-address"
              value={form.contactAddress}
              onChange={(e) =>
                setForm((f) => ({ ...f, contactAddress: e.target.value }))
              }
              placeholder="Shop No. 5, IT Market, Guwahati, Assam 781001"
              className="mt-1"
              rows={2}
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button
            data-ocid="admin.settings.save.button"
            disabled={saveSettings.isPending}
            onClick={handleSave}
            className="gap-2 px-6"
            style={{ background: "#1FB6B2", color: "#fff" }}
          >
            {saveSettings.isPending ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Save size={15} />
            )}
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  );
}

// ---- Sidebar Nav ----

// ---- Footer Settings Tab ----
function FooterSettingsTab() {
  const [links, setLinks] = useState(() => {
    try {
      const saved = localStorage.getItem("footerSocialLinks");
      if (saved) return JSON.parse(saved) as Record<string, string>;
    } catch (_e) {
      /* ignore */
    }
    return {
      facebook: "",
      twitter: "",
      instagram: "",
      linkedin: "",
      youtube: "",
    };
  });

  const handleSave = () => {
    localStorage.setItem("footerSocialLinks", JSON.stringify(links));
    toast.success("Footer social links saved!");
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
            Footer Settings
          </h3>
          <p className="text-sm" style={{ color: "#8BA5BB" }}>
            Manage footer social media links (stored locally)
          </p>
        </div>
      </div>
      <div
        className="rounded-2xl p-6 space-y-4"
        style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
      >
        {[
          {
            key: "facebook",
            label: "Facebook URL",
            placeholder: "https://facebook.com/yourpage",
          },
          {
            key: "twitter",
            label: "Twitter / X URL",
            placeholder: "https://twitter.com/yourhandle",
          },
          {
            key: "instagram",
            label: "Instagram URL",
            placeholder: "https://instagram.com/yourpage",
          },
          {
            key: "linkedin",
            label: "LinkedIn URL",
            placeholder: "https://linkedin.com/company/yourcompany",
          },
          {
            key: "youtube",
            label: "YouTube URL",
            placeholder: "https://youtube.com/@yourchannel",
          },
        ].map(({ key, label, placeholder }) => (
          <div key={key}>
            <Label htmlFor={`footer-${key}`} className="font-medium">
              {label}
            </Label>
            <Input
              data-ocid={`admin.footer.${key}.input`}
              id={`footer-${key}`}
              type="url"
              value={links[key] ?? ""}
              onChange={(e) =>
                setLinks((prev) => ({ ...prev, [key]: e.target.value }))
              }
              placeholder={placeholder}
              className="mt-1"
            />
          </div>
        ))}
        <div className="flex justify-end pt-2">
          <Button
            data-ocid="admin.footer.save.button"
            onClick={handleSave}
            className="gap-2 px-6"
            style={{ background: "#2874F0", color: "#fff" }}
          >
            <Save size={15} />
            Save Footer Links
          </Button>
        </div>
      </div>
    </div>
  );
}

// ---- Theme Settings Tab ----
const DEFAULT_THEME = {
  primary: "#2874F0",
  accent: "#FB641B",
  headerBg: "#FFFFFF",
  footerBg: "#212121",
  bgColor: "#F5F7FA",
};

function ThemeSettingsTab() {
  const [colors, setColors] = useState<typeof DEFAULT_THEME>(() => {
    try {
      const saved = localStorage.getItem("siteThemeColors");
      if (saved) return { ...DEFAULT_THEME, ...JSON.parse(saved) };
    } catch (_e) {
      /* ignore */
    }
    return { ...DEFAULT_THEME };
  });

  const applyColors = (c: typeof DEFAULT_THEME) => {
    const root = document.documentElement;
    root.style.setProperty("--site-primary", c.primary);
    root.style.setProperty("--site-accent", c.accent);
    root.style.setProperty("--site-header-bg", c.headerBg);
    root.style.setProperty("--site-footer-bg", c.footerBg);
    root.style.setProperty("--site-bg", c.bgColor);
  };

  const handleApply = () => {
    localStorage.setItem("siteThemeColors", JSON.stringify(colors));
    applyColors(colors);
    toast.success("Theme applied! Reload the website to see all changes.");
  };

  const handleReset = () => {
    setColors({ ...DEFAULT_THEME });
    localStorage.removeItem("siteThemeColors");
    applyColors(DEFAULT_THEME);
    toast.success("Theme reset to defaults!");
  };

  const colorFields = [
    {
      key: "primary",
      label: "Primary Color (Buttons, Links)",
      default: DEFAULT_THEME.primary,
    },
    {
      key: "accent",
      label: "Accent Color (Offers, CTAs)",
      default: DEFAULT_THEME.accent,
    },
    {
      key: "headerBg",
      label: "Header Background",
      default: DEFAULT_THEME.headerBg,
    },
    {
      key: "footerBg",
      label: "Footer Background",
      default: DEFAULT_THEME.footerBg,
    },
    {
      key: "bgColor",
      label: "Page Background",
      default: DEFAULT_THEME.bgColor,
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
            Theme Settings
          </h3>
          <p className="text-sm" style={{ color: "#8BA5BB" }}>
            Customize website colors — changes apply instantly
          </p>
        </div>
      </div>
      <div
        className="rounded-2xl p-6 space-y-5"
        style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {colorFields.map(({ key, label }) => (
            <div key={key} className="flex items-center gap-4">
              <div className="flex-1">
                <Label htmlFor={`theme-${key}`} className="font-medium text-sm">
                  {label}
                </Label>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    data-ocid={`admin.theme.${key}.input`}
                    id={`theme-${key}`}
                    type="color"
                    value={colors[key as keyof typeof colors]}
                    onChange={(e) =>
                      setColors((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    className="w-10 h-10 rounded-lg cursor-pointer border"
                    style={{ borderColor: "#E6ECF2", padding: "2px" }}
                  />
                  <Input
                    type="text"
                    value={colors[key as keyof typeof colors]}
                    onChange={(e) =>
                      setColors((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    className="font-mono text-sm"
                    placeholder="#000000"
                  />
                </div>
              </div>
              <div
                className="w-10 h-10 rounded-xl flex-shrink-0 border"
                style={{
                  background: colors[key as keyof typeof colors],
                  borderColor: "#E6ECF2",
                }}
              />
            </div>
          ))}
        </div>
        <div className="flex gap-3 justify-end pt-3 flex-wrap">
          <Button
            data-ocid="admin.theme.reset.button"
            variant="outline"
            onClick={handleReset}
            className="gap-2"
          >
            <RefreshCw size={14} />
            Reset to Default
          </Button>
          <Button
            data-ocid="admin.theme.apply.button"
            onClick={handleApply}
            className="gap-2 px-6"
            style={{ background: "#2874F0", color: "#fff" }}
          >
            <Save size={15} />
            Apply Theme
          </Button>
        </div>
      </div>
    </div>
  );
}

// ---- Auth Certs Tab ----
interface AuthorisedCertAdmin {
  orgId: string;
  photos: string[];
  link: string;
}

const AUTH_ORGS = [
  { id: "sbi", name: "State Bank of India", emoji: "🏦" },
  { id: "airtel", name: "Airtel Payment Bank", emoji: "📡" },
  { id: "protean", name: "Protean PAN", emoji: "🪪" },
  { id: "csc", name: "Common Service Centre", emoji: "🖥️" },
  { id: "aadhaar", name: "Aadhaar", emoji: "🆔" },
];

function loadAuthCerts(): AuthorisedCertAdmin[] {
  try {
    const saved = localStorage.getItem("authorisedCerts");
    if (saved) return JSON.parse(saved) as AuthorisedCertAdmin[];
  } catch (_e) {
    // ignore
  }
  return AUTH_ORGS.map((o) => ({ orgId: o.id, photos: [], link: "" }));
}

function AuthCertsTab() {
  const [certs, setCerts] = useState<AuthorisedCertAdmin[]>(loadAuthCerts);

  const updateCert = (orgId: string, updates: Partial<AuthorisedCertAdmin>) => {
    setCerts((prev) =>
      prev.map((c) => (c.orgId === orgId ? { ...c, ...updates } : c)),
    );
  };

  const handlePhotoUpload = (orgId: string, slotIdx: number, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setCerts((prev) =>
        prev.map((c) => {
          if (c.orgId !== orgId) return c;
          const photos = [...c.photos];
          photos[slotIdx] = dataUrl;
          return { ...c, photos };
        }),
      );
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (orgId: string) => {
    localStorage.setItem("authorisedCerts", JSON.stringify(certs));
    toast.success(
      `Saved certificates for ${AUTH_ORGS.find((o) => o.id === orgId)?.name}!`,
    );
  };

  const handleSaveAll = () => {
    localStorage.setItem("authorisedCerts", JSON.stringify(certs));
    toast.success("All authorised certificates saved!");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
            🏛️ Authorised Certificates
          </h3>
          <p className="text-sm" style={{ color: "#8BA5BB" }}>
            Manage certificate photos and links for each authorised organisation
          </p>
        </div>
        <Button
          data-ocid="admin.authcerts.save_all.button"
          onClick={handleSaveAll}
          style={{ background: "#FFD700", color: "#1a1a1a" }}
          className="gap-2 font-bold"
        >
          <Save size={15} />
          Save All
        </Button>
      </div>

      <div className="space-y-6">
        {AUTH_ORGS.map((org) => {
          const cert = certs.find((c) => c.orgId === org.id) ?? {
            orgId: org.id,
            photos: [],
            link: "",
          };
          return (
            <div
              key={org.id}
              className="rounded-2xl p-5"
              style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{org.emoji}</span>
                <h4
                  className="font-bold text-base"
                  style={{ color: "#0B1F2E" }}
                >
                  {org.name}
                </h4>
              </div>

              {/* 4 Photo Slots */}
              <p
                className="text-xs font-semibold uppercase tracking-wider mb-3"
                style={{ color: "#8BA5BB" }}
              >
                Certificate Photos (up to 4)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[0, 1, 2, 3].map((idx) => {
                  const photo = cert.photos[idx];
                  return (
                    <label
                      key={idx}
                      className="aspect-video rounded-xl flex items-center justify-center overflow-hidden cursor-pointer transition-all hover:opacity-80"
                      style={{
                        border: photo
                          ? "2px solid #FFD700"
                          : "2px dashed #CBD5E0",
                        background: photo ? "transparent" : "#EDF2F7",
                      }}
                      data-ocid={`admin.authcerts.${org.id}.photo.${idx + 1}`}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handlePhotoUpload(org.id, idx, file);
                        }}
                      />
                      {photo ? (
                        <img
                          src={photo}
                          alt={`Cert ${idx + 1}`}
                          className="w-full h-full object-cover rounded-xl"
                        />
                      ) : (
                        <div className="text-center p-2">
                          <div className="text-lg mb-1">📷</div>
                          <p
                            className="text-[10px]"
                            style={{ color: "#8BA5BB" }}
                          >
                            Photo {idx + 1}
                          </p>
                          <p
                            className="text-[9px]"
                            style={{ color: "#B0BEC5" }}
                          >
                            Click to upload
                          </p>
                        </div>
                      )}
                    </label>
                  );
                })}
              </div>

              {/* External Link */}
              <div className="flex items-center gap-3 mb-3">
                <div className="flex-1">
                  <Label
                    htmlFor={`link-${org.id}`}
                    className="text-xs font-semibold mb-1 block"
                    style={{ color: "#8BA5BB" }}
                  >
                    Certificate / Verification Link
                  </Label>
                  <Input
                    id={`link-${org.id}`}
                    data-ocid={`admin.authcerts.${org.id}.link.input`}
                    type="url"
                    value={cert.link}
                    onChange={(e) =>
                      updateCert(org.id, { link: e.target.value })
                    }
                    placeholder="https://example.com/certificate"
                    className="text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  data-ocid={`admin.authcerts.${org.id}.save.button`}
                  onClick={() => handleSave(org.id)}
                  size="sm"
                  style={{ background: "#1FB6B2", color: "#fff" }}
                  className="gap-1.5"
                >
                  <Save size={13} /> Save {org.name}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---- Orders Tab ----

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  pending: { bg: "rgba(251,146,60,0.15)", text: "#F97316" },
  confirmed: { bg: "rgba(99,102,241,0.15)", text: "#4F46E5" },
  shipped: { bg: "rgba(14,165,233,0.15)", text: "#0284C7" },
  delivered: { bg: "rgba(34,197,94,0.15)", text: "#16A34A" },
  cancelled: { bg: "rgba(239,68,68,0.15)", text: "#DC2626" },
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

function formatOrderDate(ns: bigint): string {
  const d = new Date(Number(ns / 1_000_000n));
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function OrdersTab() {
  const { data: orders, isLoading } = useGetAllOrders();
  const updateOrderStatus = useUpdateOrderStatus();
  const deleteOrder = useDeleteOrder();

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [trackingInput, setTrackingInput] = useState("");
  const [statusInput, setStatusInput] = useState<OrderStatus>(
    OrderStatus.pending,
  );
  const [deleteConfirmId, setDeleteConfirmId] = useState<bigint | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const filtered = (orders ?? []).filter(
    (o) => statusFilter === "all" || o.status === statusFilter,
  );

  const handleOpenOrder = (order: Order) => {
    setSelectedOrder(order);
    setTrackingInput(order.trackingId);
    setStatusInput(order.status as OrderStatus);
  };

  const handleUpdateStatus = async () => {
    if (!selectedOrder) return;
    setUpdatingStatus(true);
    try {
      await updateOrderStatus.mutateAsync({
        orderId: selectedOrder.id,
        status: statusInput,
        trackingId: trackingInput,
      });
      toast.success("Order status updated!");
      setSelectedOrder(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDeleteOrder = async (id: bigint) => {
    try {
      await deleteOrder.mutateAsync(id);
      toast.success("Order deleted.");
      setDeleteConfirmId(null);
      setSelectedOrder(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed.");
    }
  };

  const gst = selectedOrder
    ? Math.round((Number(selectedOrder.totalAmount) / 1.18) * 0.18)
    : 0;
  const subtotal = selectedOrder ? Number(selectedOrder.totalAmount) - gst : 0;

  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
          Orders Management
        </h3>
        <div className="flex items-center gap-2 flex-wrap">
          {[
            "all",
            "pending",
            "confirmed",
            "shipped",
            "delivered",
            "cancelled",
          ].map((s) => (
            <button
              key={s}
              type="button"
              data-ocid={`admin.orders.${s}.tab`}
              onClick={() => setStatusFilter(s)}
              className="text-xs px-3 py-1.5 rounded-full font-medium transition-all"
              style={{
                background: statusFilter === s ? "#1FB6B2" : "#F0F4F8",
                color: statusFilter === s ? "#fff" : "#5B6776",
              }}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="admin.orders.loading_state">
          {Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          data-ocid="admin.orders.empty_state"
          className="text-center py-16 rounded-xl"
          style={{ background: "#F7F9FC", border: "1px dashed #E6ECF2" }}
        >
          <ShoppingBag
            size={40}
            className="mx-auto mb-3"
            style={{ color: "#C7D2E0" }}
          />
          <p className="font-medium" style={{ color: "#5B6776" }}>
            No orders yet
          </p>
          <p className="text-sm mt-1" style={{ color: "#94A3B8" }}>
            Orders will appear here once customers place them
          </p>
        </div>
      ) : (
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: "#E6ECF2" }}
        >
          <Table data-ocid="admin.orders.table">
            <TableHeader>
              <TableRow style={{ background: "#F7F9FC" }}>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((order, i) => {
                const sc = STATUS_COLORS[order.status] ?? STATUS_COLORS.pending;
                return (
                  <TableRow
                    key={order.id.toString()}
                    data-ocid={`admin.orders.row.${i + 1}`}
                  >
                    <TableCell
                      className="font-mono text-xs font-bold"
                      style={{ color: "#1FB6B2" }}
                    >
                      #{order.id.toString()}
                    </TableCell>
                    <TableCell className="font-medium text-sm">
                      {order.customerName}
                    </TableCell>
                    <TableCell className="text-sm">
                      {order.customerPhone}
                    </TableCell>
                    <TableCell className="text-sm">
                      {order.addressCity}
                    </TableCell>
                    <TableCell className="text-sm font-semibold">
                      ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className="text-xs"
                        style={{
                          background: sc.bg,
                          color: sc.text,
                          border: "none",
                        }}
                      >
                        {STATUS_LABELS[order.status] ?? order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs">
                      {formatOrderDate(order.orderDate)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          data-ocid={`admin.orders.view.button.${i + 1}`}
                          size="sm"
                          variant="outline"
                          className="h-7 px-2 text-xs gap-1"
                          onClick={() => handleOpenOrder(order)}
                        >
                          <Eye size={11} /> Invoice
                        </Button>
                        <Button
                          data-ocid={`admin.orders.delete_button.${i + 1}`}
                          size="sm"
                          variant="destructive"
                          className="h-7 px-2 text-xs"
                          onClick={() => setDeleteConfirmId(order.id)}
                        >
                          <Trash2 size={11} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Invoice Dialog */}
      <Dialog
        open={!!selectedOrder}
        onOpenChange={(open) => {
          if (!open) setSelectedOrder(null);
        }}
      >
        <DialogContent
          data-ocid="admin.orders.invoice.dialog"
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText size={18} style={{ color: "#1FB6B2" }} />
              Invoice — Order #{selectedOrder?.id.toString()}
            </DialogTitle>
          </DialogHeader>

          {selectedOrder && (
            <div id="invoice-print-area">
              {/* Invoice Header */}
              <div
                className="rounded-xl p-5 mb-4 flex items-start justify-between"
                style={{
                  background: "linear-gradient(135deg, #0B1F2E, #0E2A40)",
                }}
              >
                <div>
                  <div className="font-bold text-xl text-white mb-1">
                    NextGen IT Hub
                  </div>
                  <div className="text-xs" style={{ color: "#8BA5BB" }}>
                    Main Market Road, Itanagar, Arunachal Pradesh
                  </div>
                  <div className="text-xs mt-1" style={{ color: "#8BA5BB" }}>
                    Phone: +91 98640-00000
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className="text-2xl font-bold"
                    style={{ color: "#1FB6B2" }}
                  >
                    INVOICE
                  </div>
                  <div className="text-xs mt-1" style={{ color: "#8BA5BB" }}>
                    Order #{selectedOrder.id.toString()}
                  </div>
                  <div className="text-xs" style={{ color: "#8BA5BB" }}>
                    {formatOrderDate(selectedOrder.orderDate)}
                  </div>
                </div>
              </div>

              {/* Customer Details */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div
                  className="rounded-xl p-4"
                  style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-wider mb-2"
                    style={{ color: "#8BA5BB" }}
                  >
                    Bill To
                  </p>
                  <p className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
                    {selectedOrder.customerName}
                  </p>
                  <p className="text-xs mt-1" style={{ color: "#5B6776" }}>
                    {selectedOrder.customerPhone}
                  </p>
                  <p className="text-xs" style={{ color: "#5B6776" }}>
                    {selectedOrder.customerEmail}
                  </p>
                </div>
                <div
                  className="rounded-xl p-4"
                  style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-wider mb-2"
                    style={{ color: "#8BA5BB" }}
                  >
                    Ship To
                  </p>
                  <p className="text-xs" style={{ color: "#5B6776" }}>
                    {selectedOrder.addressStreet}
                  </p>
                  <p className="text-xs" style={{ color: "#5B6776" }}>
                    {selectedOrder.addressCity}, {selectedOrder.addressState}
                  </p>
                  <p className="text-xs" style={{ color: "#5B6776" }}>
                    PIN: {selectedOrder.addressPincode}
                  </p>
                </div>
              </div>

              {/* Items Table */}
              <div
                className="rounded-xl overflow-hidden border mb-4"
                style={{ borderColor: "#E6ECF2" }}
              >
                <Table>
                  <TableHeader>
                    <TableRow style={{ background: "#F7F9FC" }}>
                      <TableHead>Product</TableHead>
                      <TableHead className="text-center">Qty</TableHead>
                      <TableHead className="text-right">Unit Price</TableHead>
                      <TableHead className="text-right">Subtotal</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedOrder.items.map((item, idx) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: invoice items list
                      <TableRow key={idx}>
                        <TableCell className="font-medium text-sm">
                          {item.productTitle}
                        </TableCell>
                        <TableCell className="text-center text-sm">
                          {item.quantity.toString()}
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          ₹{Number(item.price).toLocaleString("en-IN")}
                        </TableCell>
                        <TableCell className="text-right text-sm font-semibold">
                          ₹
                          {(
                            Number(item.price) * Number(item.quantity)
                          ).toLocaleString("en-IN")}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Totals */}
              <div className="flex justify-end mb-4">
                <div className="w-56 space-y-1.5">
                  <div
                    className="flex justify-between text-sm"
                    style={{ color: "#5B6776" }}
                  >
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div
                    className="flex justify-between text-sm"
                    style={{ color: "#5B6776" }}
                  >
                    <span>GST (18%)</span>
                    <span>₹{gst.toLocaleString("en-IN")}</span>
                  </div>
                  <div
                    className="flex justify-between font-bold text-base pt-2 border-t"
                    style={{ borderColor: "#E6ECF2", color: "#0B1F2E" }}
                  >
                    <span>Grand Total</span>
                    <span>
                      ₹
                      {Number(selectedOrder.totalAmount).toLocaleString(
                        "en-IN",
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment & Shipment */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div
                  className="rounded-xl p-4"
                  style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-wider mb-2"
                    style={{ color: "#8BA5BB" }}
                  >
                    Payment
                  </p>
                  <p
                    className="text-sm font-medium"
                    style={{ color: "#0B1F2E" }}
                  >
                    {selectedOrder.paymentMethod}
                  </p>
                  <Badge
                    className="mt-1 text-xs"
                    style={{
                      background:
                        selectedOrder.paymentStatus === "paid"
                          ? "rgba(34,197,94,0.15)"
                          : "rgba(251,146,60,0.15)",
                      color:
                        selectedOrder.paymentStatus === "paid"
                          ? "#16A34A"
                          : "#F97316",
                      border: "none",
                    }}
                  >
                    {selectedOrder.paymentStatus}
                  </Badge>
                </div>
                <div
                  className="rounded-xl p-4"
                  style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-wider mb-2"
                    style={{ color: "#8BA5BB" }}
                  >
                    Shipment
                  </p>
                  <Badge
                    className="text-xs"
                    style={{
                      background:
                        STATUS_COLORS[selectedOrder.status]?.bg ??
                        STATUS_COLORS.pending.bg,
                      color:
                        STATUS_COLORS[selectedOrder.status]?.text ??
                        STATUS_COLORS.pending.text,
                      border: "none",
                    }}
                  >
                    {STATUS_LABELS[selectedOrder.status] ??
                      selectedOrder.status}
                  </Badge>
                  {selectedOrder.trackingId && (
                    <p className="text-xs mt-1" style={{ color: "#5B6776" }}>
                      Tracking: {selectedOrder.trackingId}
                    </p>
                  )}
                </div>
              </div>

              {/* Admin Controls */}
              <div
                className="rounded-xl p-4"
                style={{ background: "#EBF3FE", border: "1px solid #BFDBFE" }}
              >
                <p
                  className="text-xs font-bold uppercase tracking-wider mb-3"
                  style={{ color: "#2874F0" }}
                >
                  Update Order
                </p>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <Label
                      className="text-xs mb-1 block"
                      style={{ color: "#5B6776" }}
                    >
                      Status
                    </Label>
                    <Select
                      value={statusInput}
                      onValueChange={(v) => setStatusInput(v as OrderStatus)}
                    >
                      <SelectTrigger
                        data-ocid="admin.orders.status.select"
                        className="text-sm"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {(Object.values(OrderStatus) as string[]).map((s) => (
                          <SelectItem key={s} value={s}>
                            {STATUS_LABELS[s] ?? s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label
                      className="text-xs mb-1 block"
                      style={{ color: "#5B6776" }}
                    >
                      Tracking ID
                    </Label>
                    <Input
                      data-ocid="admin.orders.tracking.input"
                      value={trackingInput}
                      onChange={(e) => setTrackingInput(e.target.value)}
                      placeholder="e.g. SR1234567890"
                      className="text-sm"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    data-ocid="admin.orders.update.button"
                    size="sm"
                    disabled={updatingStatus}
                    onClick={handleUpdateStatus}
                    style={{ background: "#1FB6B2", color: "#fff" }}
                    className="gap-1.5"
                  >
                    {updatingStatus ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <Save size={13} />
                    )}
                    Update Status
                  </Button>
                  <Button
                    data-ocid="admin.orders.print.button"
                    size="sm"
                    variant="outline"
                    className="gap-1.5"
                    onClick={() => window.print()}
                  >
                    <Printer size={13} /> Print Invoice
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog
        open={deleteConfirmId !== null}
        onOpenChange={() => setDeleteConfirmId(null)}
      >
        <DialogContent data-ocid="admin.orders.delete.dialog">
          <DialogHeader>
            <DialogTitle>Delete Order?</DialogTitle>
          </DialogHeader>
          <p className="text-sm" style={{ color: "#5B6776" }}>
            Are you sure you want to delete this order? This cannot be undone.
          </p>
          <DialogFooter>
            <Button
              data-ocid="admin.orders.delete.cancel.button"
              variant="outline"
              onClick={() => setDeleteConfirmId(null)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.orders.delete.confirm.button"
              variant="destructive"
              disabled={deleteOrder.isPending}
              onClick={() =>
                deleteConfirmId !== null && handleDeleteOrder(deleteConfirmId)
              }
            >
              {deleteOrder.isPending ? (
                <Loader2 size={13} className="mr-2 animate-spin" />
              ) : null}
              Delete Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ---- App Settings Tab ----
function AppSettingsTab() {
  const { data: existing } = useGetAppSettings();
  const saveAppSettings = useSaveAppSettings();

  const [form, setForm] = useState<AppSettings>({
    razorpayKeyId: "",
    razorpayKeySecret: "",
    adsensePublisherId: "",
    adsenseCode: "",
    shipmentApiKey: "",
    shipmentProvider: "",
    shipmentApiUrl: "",
  });

  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (existing && !loaded) {
      setForm(existing);
      setLoaded(true);
    }
  }, [existing, loaded]);

  const handleSave = async () => {
    try {
      await saveAppSettings.mutateAsync(form);
      toast.success("App settings saved!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed.");
    }
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-5" style={{ color: "#0B1F2E" }}>
        App Settings
      </h3>

      {/* Payment Gateway */}
      <div
        className="rounded-xl p-5 mb-5"
        style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(99,102,241,0.12)" }}
          >
            <CreditCard size={16} style={{ color: "#4F46E5" }} />
          </div>
          <h4 className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
            Payment Gateway (Razorpay)
          </h4>
        </div>
        <p className="text-xs mb-4" style={{ color: "#8BA5BB" }}>
          Enter your Razorpay credentials. Customers can use online payment once
          key is set. Get keys from{" "}
          <a
            href="https://razorpay.com"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#4F46E5" }}
          >
            razorpay.com
          </a>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label
              className="text-xs mb-1.5 block"
              style={{ color: "#5B6776" }}
            >
              Razorpay Key ID
            </Label>
            <Input
              data-ocid="admin.appsettings.razorpay_key.input"
              value={form.razorpayKeyId}
              onChange={(e) =>
                setForm((f) => ({ ...f, razorpayKeyId: e.target.value }))
              }
              placeholder="rzp_live_xxxxxxxxxxxx"
            />
          </div>
          <div>
            <Label
              className="text-xs mb-1.5 block"
              style={{ color: "#5B6776" }}
            >
              Razorpay Key Secret
            </Label>
            <Input
              data-ocid="admin.appsettings.razorpay_secret.input"
              type="password"
              value={form.razorpayKeySecret}
              onChange={(e) =>
                setForm((f) => ({ ...f, razorpayKeySecret: e.target.value }))
              }
              placeholder="••••••••••••••••••••"
            />
          </div>
        </div>
      </div>

      {/* AdSense */}
      <div
        className="rounded-xl p-5 mb-5"
        style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(251,191,36,0.15)" }}
          >
            <Globe size={16} style={{ color: "#D97706" }} />
          </div>
          <h4 className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
            Google AdSense
          </h4>
        </div>
        <p className="text-xs mb-4" style={{ color: "#8BA5BB" }}>
          Enter your Google AdSense publisher ID and script code to monetize the
          site. Get from{" "}
          <a
            href="https://adsense.google.com"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#D97706" }}
          >
            adsense.google.com
          </a>
        </p>
        <div className="space-y-3">
          <div>
            <Label
              className="text-xs mb-1.5 block"
              style={{ color: "#5B6776" }}
            >
              Publisher ID
            </Label>
            <Input
              data-ocid="admin.appsettings.adsense_id.input"
              value={form.adsensePublisherId}
              onChange={(e) =>
                setForm((f) => ({ ...f, adsensePublisherId: e.target.value }))
              }
              placeholder="ca-pub-xxxxxxxxxxxxxxxx"
            />
          </div>
          <div>
            <Label
              className="text-xs mb-1.5 block"
              style={{ color: "#5B6776" }}
            >
              AdSense Script Code
            </Label>
            <Textarea
              data-ocid="admin.appsettings.adsense_code.textarea"
              value={form.adsenseCode}
              onChange={(e) =>
                setForm((f) => ({ ...f, adsenseCode: e.target.value }))
              }
              placeholder={`<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-xxxxx" crossorigin="anonymous"></script>`}
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Shipment */}
      <div
        className="rounded-xl p-5 mb-5"
        style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(31,182,178,0.12)" }}
          >
            <Truck size={16} style={{ color: "#1FB6B2" }} />
          </div>
          <h4 className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
            Shipment / Courier
          </h4>
        </div>
        <p className="text-xs mb-4" style={{ color: "#8BA5BB" }}>
          Configure your courier partner API to enable shipment tracking.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label
              className="text-xs mb-1.5 block"
              style={{ color: "#5B6776" }}
            >
              Shipment Provider
            </Label>
            <Input
              data-ocid="admin.appsettings.shipment_provider.input"
              value={form.shipmentProvider}
              onChange={(e) =>
                setForm((f) => ({ ...f, shipmentProvider: e.target.value }))
              }
              placeholder="e.g. Shiprocket, Delhivery"
            />
          </div>
          <div>
            <Label
              className="text-xs mb-1.5 block"
              style={{ color: "#5B6776" }}
            >
              Shipment API Key
            </Label>
            <Input
              data-ocid="admin.appsettings.shipment_key.input"
              value={form.shipmentApiKey}
              onChange={(e) =>
                setForm((f) => ({ ...f, shipmentApiKey: e.target.value }))
              }
              placeholder="API key from your courier partner"
            />
          </div>
          <div className="sm:col-span-2">
            <Label
              className="text-xs mb-1.5 block"
              style={{ color: "#5B6776" }}
            >
              Shipment API URL
            </Label>
            <Input
              data-ocid="admin.appsettings.shipment_url.input"
              value={form.shipmentApiUrl}
              onChange={(e) =>
                setForm((f) => ({ ...f, shipmentApiUrl: e.target.value }))
              }
              placeholder="https://apiv2.shiprocket.in/v1/external"
            />
          </div>
        </div>
      </div>

      <Button
        data-ocid="admin.appsettings.save.button"
        disabled={saveAppSettings.isPending}
        onClick={handleSave}
        className="gap-1.5"
        style={{ background: "#1FB6B2", color: "#fff" }}
      >
        {saveAppSettings.isPending ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <Save size={14} />
        )}
        Save App Settings
      </Button>
    </div>
  );
}

// ---- Promo Codes Tab ----
function PromoCodesTab() {
  const { data: promoCodes, isLoading } = useGetAllPromoCodes();
  const savePromo = useSavePromoCode();
  const deletePromo = useDeletePromoCode();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCode, setEditingCode] = useState<PromoCode | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const DEFAULT_FORM: Omit<PromoCode, "id"> = {
    code: "",
    discountPercent: 10,
    description: "",
    isActive: true,
    minOrderAmount: 0,
  };
  const [form, setForm] = useState<Omit<PromoCode, "id">>(DEFAULT_FORM);

  const openAdd = () => {
    setEditingCode(null);
    setForm(DEFAULT_FORM);
    setDialogOpen(true);
  };

  const openEdit = (pc: PromoCode) => {
    setEditingCode(pc);
    setForm({
      code: pc.code,
      discountPercent: pc.discountPercent,
      description: pc.description,
      isActive: pc.isActive,
      minOrderAmount: pc.minOrderAmount,
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.code.trim()) {
      toast.error("Promo code required");
      return;
    }
    if (form.discountPercent < 1 || form.discountPercent > 100) {
      toast.error("Discount must be between 1-100%");
      return;
    }
    const id = editingCode?.id ?? `pc_${Date.now()}`;
    try {
      await savePromo.mutateAsync({ id, ...form });
      toast.success(editingCode ? "Promo code updated!" : "Promo code added!");
      setDialogOpen(false);
    } catch {
      toast.error("Failed to save promo code");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deletePromo.mutateAsync(id);
      toast.success("Promo code deleted");
      setDeleteId(null);
    } catch {
      toast.error("Failed to delete promo code");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-bold text-xl" style={{ color: "#0B1F2E" }}>
            Promo Codes
          </h2>
          <p className="text-sm mt-1" style={{ color: "#8BA5BB" }}>
            Manage discount codes for customers
          </p>
        </div>
        <Button
          data-ocid="admin.promocodes.add.button"
          onClick={openAdd}
          className="gap-1.5"
          style={{ background: "#1FB6B2", color: "#fff" }}
        >
          <Plus size={15} />
          Add Promo Code
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={`skel-${String(i)}`}
              className="h-14 rounded-xl animate-pulse"
              style={{ background: "#F0F4F8" }}
            />
          ))}
        </div>
      ) : (
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: "#E6ECF2" }}
        >
          <Table data-ocid="admin.promocodes.table">
            <TableHeader>
              <TableRow style={{ background: "#F7F9FC" }}>
                <TableHead
                  className="text-xs font-bold"
                  style={{ color: "#5B6776" }}
                >
                  Code
                </TableHead>
                <TableHead
                  className="text-xs font-bold"
                  style={{ color: "#5B6776" }}
                >
                  Discount
                </TableHead>
                <TableHead
                  className="text-xs font-bold"
                  style={{ color: "#5B6776" }}
                >
                  Min Order
                </TableHead>
                <TableHead
                  className="text-xs font-bold"
                  style={{ color: "#5B6776" }}
                >
                  Description
                </TableHead>
                <TableHead
                  className="text-xs font-bold"
                  style={{ color: "#5B6776" }}
                >
                  Status
                </TableHead>
                <TableHead
                  className="text-xs font-bold text-right"
                  style={{ color: "#5B6776" }}
                >
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(promoCodes ?? []).map((pc, i) => (
                <TableRow
                  key={pc.id}
                  data-ocid={`admin.promocodes.row.${i + 1}`}
                  style={{ borderColor: "#E6ECF2" }}
                >
                  <TableCell>
                    <span
                      className="font-mono font-bold text-sm px-2 py-1 rounded-lg"
                      style={{
                        background: "rgba(212,175,55,0.12)",
                        color: "#B45309",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {pc.code}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className="font-bold text-sm"
                      style={{ color: "#10B981" }}
                    >
                      {pc.discountPercent}% OFF
                    </span>
                  </TableCell>
                  <TableCell className="text-sm" style={{ color: "#5B6776" }}>
                    {pc.minOrderAmount > 0
                      ? `₹${pc.minOrderAmount.toLocaleString("en-IN")}`
                      : "No minimum"}
                  </TableCell>
                  <TableCell
                    className="text-xs max-w-[180px] truncate"
                    style={{ color: "#5B6776" }}
                  >
                    {pc.description}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className="text-xs"
                      style={{
                        background: pc.isActive
                          ? "rgba(16,185,129,0.12)"
                          : "rgba(239,68,68,0.12)",
                        color: pc.isActive ? "#059669" : "#DC2626",
                        border: "none",
                      }}
                    >
                      {pc.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        data-ocid={`admin.promocodes.edit.${i + 1}.button`}
                        variant="ghost"
                        size="sm"
                        onClick={() => openEdit(pc)}
                        className="h-7 w-7 p-0"
                        style={{ color: "#1FB6B2" }}
                      >
                        <Pencil size={13} />
                      </Button>
                      <Button
                        data-ocid={`admin.promocodes.delete.${i + 1}.button`}
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteId(pc.id)}
                        className="h-7 w-7 p-0"
                        style={{ color: "#EF4444" }}
                      >
                        <Trash2 size={13} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {(promoCodes ?? []).length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-10"
                    data-ocid="admin.promocodes.empty_state"
                    style={{ color: "#8BA5BB" }}
                  >
                    No promo codes yet. Click "Add Promo Code" to create one.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Add / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md" data-ocid="admin.promocodes.dialog">
          <DialogHeader>
            <DialogTitle style={{ color: "#0B1F2E" }}>
              {editingCode ? "Edit Promo Code" : "Add Promo Code"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <Label
                className="text-xs mb-1.5 block"
                style={{ color: "#5B6776" }}
              >
                Promo Code *
              </Label>
              <Input
                data-ocid="admin.promocodes.code.input"
                value={form.code}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    code: e.target.value.toUpperCase().replace(/\s/g, ""),
                  }))
                }
                placeholder="e.g. NEXTGEN10"
                style={{ fontFamily: "monospace", letterSpacing: "0.08em" }}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label
                  className="text-xs mb-1.5 block"
                  style={{ color: "#5B6776" }}
                >
                  Discount % (1-100) *
                </Label>
                <Input
                  data-ocid="admin.promocodes.percent.input"
                  type="number"
                  min={1}
                  max={100}
                  value={form.discountPercent}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      discountPercent: Math.min(
                        100,
                        Math.max(1, Number.parseInt(e.target.value) || 1),
                      ),
                    }))
                  }
                />
              </div>
              <div>
                <Label
                  className="text-xs mb-1.5 block"
                  style={{ color: "#5B6776" }}
                >
                  Min Order Amount (₹)
                </Label>
                <Input
                  data-ocid="admin.promocodes.minorder.input"
                  type="number"
                  min={0}
                  value={form.minOrderAmount}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      minOrderAmount: Math.max(
                        0,
                        Number.parseInt(e.target.value) || 0,
                      ),
                    }))
                  }
                  placeholder="0 = no minimum"
                />
              </div>
            </div>
            <div>
              <Label
                className="text-xs mb-1.5 block"
                style={{ color: "#5B6776" }}
              >
                Description
              </Label>
              <Input
                data-ocid="admin.promocodes.description.input"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                placeholder="e.g. 10% off on all orders"
              />
            </div>
            <div
              className="flex items-center justify-between p-3 rounded-xl"
              style={{ background: "#F7F9FC" }}
            >
              <div>
                <p className="text-sm font-medium" style={{ color: "#0B1F2E" }}>
                  Active
                </p>
                <p className="text-xs" style={{ color: "#8BA5BB" }}>
                  Enable or disable this promo code
                </p>
              </div>
              <Switch
                data-ocid="admin.promocodes.active.switch"
                checked={form.isActive}
                onCheckedChange={(v) => setForm((f) => ({ ...f, isActive: v }))}
              />
            </div>
          </div>
          <DialogFooter className="mt-4 gap-2">
            <Button
              data-ocid="admin.promocodes.cancel.button"
              variant="outline"
              onClick={() => setDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.promocodes.save.button"
              disabled={savePromo.isPending}
              onClick={handleSave}
              style={{ background: "#1FB6B2", color: "#fff" }}
            >
              {savePromo.isPending ? (
                <Loader2 size={14} className="mr-1 animate-spin" />
              ) : (
                <Save size={14} className="mr-1" />
              )}
              {editingCode ? "Update" : "Add Code"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog
        open={!!deleteId}
        onOpenChange={(o) => {
          if (!o) setDeleteId(null);
        }}
      >
        <DialogContent
          className="max-w-sm"
          data-ocid="admin.promocodes.delete.dialog"
        >
          <DialogHeader>
            <DialogTitle style={{ color: "#0B1F2E" }}>
              Delete Promo Code?
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm mt-2" style={{ color: "#5B6776" }}>
            This action cannot be undone. The promo code will be permanently
            removed.
          </p>
          <DialogFooter className="mt-4 gap-2">
            <Button
              data-ocid="admin.promocodes.delete.cancel.button"
              variant="outline"
              onClick={() => setDeleteId(null)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.promocodes.delete.confirm.button"
              disabled={deletePromo.isPending}
              onClick={() => deleteId && handleDelete(deleteId)}
              style={{ background: "#EF4444", color: "#fff" }}
            >
              {deletePromo.isPending ? (
                <Loader2 size={14} className="mr-1 animate-spin" />
              ) : null}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ---- Movies Tab ----
function MoviesTab() {
  const [movies, setMovies] = useState<AdminMovieItem[]>(() =>
    loadAdminMovies(),
  );
  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newYoutubeUrl, setNewYoutubeUrl] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleAdd = () => {
    if (!newTitle.trim() || !newYoutubeUrl.trim()) {
      toast.error("Title and YouTube URL/ID are required.");
      return;
    }
    const ytId = extractYTId(newYoutubeUrl);
    const movie: AdminMovieItem = {
      id: `movie_${Date.now()}`,
      title: newTitle.trim(),
      youtubeId: ytId,
      description: newDescription.trim(),
      addedAt: new Date().toISOString(),
    };
    const updated = [movie, ...movies];
    setMovies(updated);
    saveAdminMovies(updated);
    toast.success("Movie added! Visible on the Zubeen Garg page.");
    setNewTitle("");
    setNewYoutubeUrl("");
    setNewDescription("");
    setAddOpen(false);
  };

  const handleDelete = (id: string) => {
    const updated = movies.filter((m) => m.id !== id);
    setMovies(updated);
    saveAdminMovies(updated);
    toast.success("Movie deleted.");
    setDeleteId(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
            🎬 Movies Management
          </h3>
          <p className="text-sm" style={{ color: "#8BA5BB" }}>
            Add and manage movies shown in Zubeen Garg tribute page
          </p>
        </div>
        <Button
          data-ocid="admin.movies.add.button"
          size="sm"
          onClick={() => setAddOpen(true)}
          className="gap-1.5 rounded-full"
          style={{ background: "#D4AF37", color: "#0B0E14" }}
        >
          <Plus size={14} /> Add Movie
        </Button>
      </div>

      {movies.length === 0 ? (
        <div
          data-ocid="admin.movies.empty_state"
          className="text-center py-16 rounded-xl"
          style={{ background: "#F7F9FC", border: "1px dashed #E6ECF2" }}
        >
          <Clapperboard
            size={40}
            className="mx-auto mb-3"
            style={{ color: "#C7D2E0" }}
          />
          <p style={{ color: "#5B6776" }}>
            No movies added yet. Click "Add Movie" to get started.
          </p>
        </div>
      ) : (
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: "#E6ECF2" }}
        >
          <Table data-ocid="admin.movies.table">
            <TableHeader>
              <TableRow style={{ background: "#F7F9FC" }}>
                <TableHead>Title</TableHead>
                <TableHead>YouTube ID</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Added</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {movies.map((movie, i) => (
                <TableRow
                  key={movie.id}
                  data-ocid={`admin.movies.row.${i + 1}`}
                >
                  <TableCell className="font-medium text-sm">
                    {movie.title}
                  </TableCell>
                  <TableCell>
                    <a
                      href={`https://www.youtube.com/watch?v=${movie.youtubeId}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono px-1.5 py-0.5 rounded"
                      style={{
                        background: "rgba(255,0,0,0.1)",
                        color: "#DC2626",
                      }}
                    >
                      {movie.youtubeId.substring(0, 11)}
                    </a>
                  </TableCell>
                  <TableCell
                    className="text-xs max-w-[180px] truncate"
                    style={{ color: "#5B6776" }}
                  >
                    {movie.description || "—"}
                  </TableCell>
                  <TableCell className="text-xs" style={{ color: "#8BA5BB" }}>
                    {new Date(movie.addedAt).toLocaleDateString("en-IN")}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      data-ocid={`admin.movies.delete.button.${i + 1}`}
                      size="sm"
                      variant="destructive"
                      className="h-7 px-2 text-xs"
                      onClick={() => setDeleteId(movie.id)}
                    >
                      <Trash2 size={11} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Add Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-md" data-ocid="admin.movies.add.dialog">
          <DialogHeader>
            <DialogTitle>🎬 Add New Movie</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div>
              <Label htmlFor="movie-title">Movie Title *</Label>
              <Input
                data-ocid="admin.movies.title.input"
                id="movie-title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Puberun (2003)"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="movie-yt">YouTube URL or Video ID *</Label>
              <Input
                data-ocid="admin.movies.youtube.input"
                id="movie-yt"
                value={newYoutubeUrl}
                onChange={(e) => setNewYoutubeUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=... or just the 11-char ID"
                className="mt-1"
              />
              <p className="text-xs mt-1" style={{ color: "#8BA5BB" }}>
                Both full URL and short ID formats are accepted.
              </p>
            </div>
            <div>
              <Label htmlFor="movie-desc">Description (optional)</Label>
              <Textarea
                data-ocid="admin.movies.description.textarea"
                id="movie-desc"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Brief description of the movie..."
                rows={2}
                className="mt-1"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              data-ocid="admin.movies.cancel.button"
              variant="outline"
              onClick={() => setAddOpen(false)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="admin.movies.submit.button"
              onClick={handleAdd}
              style={{ background: "#D4AF37", color: "#0B0E14" }}
            >
              <Plus size={14} className="mr-1.5" /> Add Movie
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <Dialog
        open={!!deleteId}
        onOpenChange={(o) => {
          if (!o) setDeleteId(null);
        }}
      >
        <DialogContent
          className="max-w-sm"
          data-ocid="admin.movies.delete.dialog"
        >
          <DialogHeader>
            <DialogTitle>Delete Movie?</DialogTitle>
          </DialogHeader>
          <p className="text-sm mt-2" style={{ color: "#5B6776" }}>
            This will remove the movie from the Zubeen Garg page. Cannot be
            undone.
          </p>
          <DialogFooter className="mt-4 gap-2">
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button
              data-ocid="admin.movies.delete.confirm.button"
              onClick={() => deleteId && handleDelete(deleteId)}
              style={{ background: "#EF4444", color: "#fff" }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ---- Contact Page Admin Tab ----
function ContactPageTab() {
  const [adminPhoto, setAdminPhotoState] = useState(() =>
    getContactAdminPhoto(),
  );
  const [heroParagraph, setHeroParagraphState] = useState(() =>
    getContactHeroParagraph(),
  );
  const [aboutParagraph, setAboutParagraphState] = useState(() =>
    getContactAboutParagraph(),
  );
  const [mapsEmbed, setMapsEmbedState] = useState(() => getContactMapsEmbed());
  const [social, setSocialState] = useState(() => getContactSocialLinks());
  const [certificates, setCertificatesState] = useState<ContactCertificate[]>(
    () => getContactCertificates(),
  );
  const [newCertUrl, setNewCertUrl] = useState("");
  const [newCertTitle, setNewCertTitle] = useState("");

  const handleSaveAdminPhoto = () => {
    setContactAdminPhoto(adminPhoto);
    toast.success("Admin photo URL saved! Reload Contact page.");
  };
  const handleSaveHeroParagraph = () => {
    setContactHeroParagraph(heroParagraph);
    toast.success("Hero paragraph saved!");
  };
  const handleSaveAboutParagraph = () => {
    setContactAboutParagraph(aboutParagraph);
    toast.success("About paragraph saved!");
  };
  const handleSaveMapsEmbed = () => {
    setContactMapsEmbed(mapsEmbed);
    toast.success("Google Maps embed saved! Reload Contact page.");
  };
  const handleSaveSocial = () => {
    setContactSocialLinks(social);
    toast.success("Social links saved!");
  };

  const handleAddCert = () => {
    if (!newCertUrl.trim()) {
      toast.error("URL is required.");
      return;
    }
    const newCert: ContactCertificate = {
      id: `cert_${Date.now()}`,
      url: newCertUrl.trim(),
      title: newCertTitle.trim() || "Certificate",
    };
    const updated = [...certificates, newCert];
    setCertificatesState(updated);
    setContactCertificates(updated);
    setNewCertUrl("");
    setNewCertTitle("");
    toast.success("Certificate added!");
  };

  const handleDeleteCert = (id: string) => {
    const updated = certificates.filter((c) => c.id !== id);
    setCertificatesState(updated);
    setContactCertificates(updated);
    toast.success("Certificate removed.");
  };

  const sectionClass = "rounded-2xl p-5 mb-6 space-y-4";
  const sectionStyle = { background: "#F7F9FC", border: "1px solid #E6ECF2" };
  const darkSectionStyle = {
    background: "linear-gradient(135deg, #061A2A, #0B1F2E)",
    border: "1px solid rgba(8,145,178,0.3)",
  };

  return (
    <div>
      <div className="mb-6">
        <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
          📞 Contact Page Settings
        </h3>
        <p className="text-sm" style={{ color: "#8BA5BB" }}>
          Manage all content shown on the Contact Us page
        </p>
      </div>

      {/* Admin Photo */}
      <div className={sectionClass} style={darkSectionStyle}>
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(212,175,55,0.15)" }}
          >
            <User size={15} style={{ color: "#D4AF37" }} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">
              Admin / Owner Photo
            </h4>
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              URL of the photo shown in hero section (right side)
            </p>
          </div>
        </div>
        {adminPhoto && (
          <div className="flex justify-center mb-3">
            <img
              src={adminPhoto}
              alt="Admin preview"
              className="w-24 h-28 object-cover rounded-xl"
              style={{ border: "2px solid rgba(212,175,55,0.4)" }}
            />
          </div>
        )}
        <div className="flex gap-2">
          <Input
            data-ocid="admin.contact.photo.input"
            value={adminPhoto}
            onChange={(e) => setAdminPhotoState(e.target.value)}
            placeholder="https://example.com/photo.jpg"
            style={{
              background: "rgba(255,255,255,0.07)",
              borderColor: "rgba(212,175,55,0.3)",
              color: "#fff",
            }}
          />
          <Button
            data-ocid="admin.contact.photo.save.button"
            onClick={handleSaveAdminPhoto}
            style={{ background: "#D4AF37", color: "#0B1F2E", flexShrink: 0 }}
          >
            <Save size={14} className="mr-1" /> Save
          </Button>
        </div>
      </div>

      {/* Hero Paragraph */}
      <div className={sectionClass} style={sectionStyle}>
        <h4 className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
          Hero Section Paragraph
        </h4>
        <p className="text-xs" style={{ color: "#8BA5BB" }}>
          Shown below "Manash PC World" title in hero section
        </p>
        <Textarea
          data-ocid="admin.contact.hero_para.textarea"
          value={heroParagraph}
          onChange={(e) => setHeroParagraphState(e.target.value)}
          rows={3}
          placeholder="Welcome to Manash PC World..."
        />
        <div className="flex justify-end">
          <Button
            data-ocid="admin.contact.hero_para.save.button"
            onClick={handleSaveHeroParagraph}
            style={{ background: "#1FB6B2", color: "#fff" }}
          >
            <Save size={14} className="mr-1" /> Save Hero Paragraph
          </Button>
        </div>
      </div>

      {/* About Paragraph */}
      <div className={sectionClass} style={sectionStyle}>
        <h4 className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
          About Section Paragraph
        </h4>
        <p className="text-xs" style={{ color: "#8BA5BB" }}>
          Shown in the "NextGen IT Hub Formally Manash PC World" section
        </p>
        <Textarea
          data-ocid="admin.contact.about_para.textarea"
          value={aboutParagraph}
          onChange={(e) => setAboutParagraphState(e.target.value)}
          rows={5}
          placeholder="Manash PC World, located in Nalbari, Assam..."
        />
        <div className="flex justify-end">
          <Button
            data-ocid="admin.contact.about_para.save.button"
            onClick={handleSaveAboutParagraph}
            style={{ background: "#6366F1", color: "#fff" }}
          >
            <Save size={14} className="mr-1" /> Save About Paragraph
          </Button>
        </div>
      </div>

      {/* Certificates / Achievements */}
      <div
        className={sectionClass}
        style={{ background: "#FFFDF4", border: "1px solid #E8D98A" }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
              🏆 Achievement Certificates
            </h4>
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              Certificate cards shown in achievements section (add via URL)
            </p>
          </div>
        </div>
        {/* Add new cert */}
        <div
          className="rounded-xl p-4"
          style={{ background: "#FFF8E1", border: "1px dashed #D4AF37" }}
        >
          <p className="text-xs font-bold mb-2" style={{ color: "#8B6914" }}>
            Add New Certificate
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
            <div>
              <Label htmlFor="cert-url" className="text-xs">
                Certificate Image URL *
              </Label>
              <Input
                id="cert-url"
                data-ocid="admin.contact.cert.url.input"
                value={newCertUrl}
                onChange={(e) => setNewCertUrl(e.target.value)}
                placeholder="https://example.com/cert.jpg"
                className="mt-1 text-sm"
              />
            </div>
            <div>
              <Label htmlFor="cert-title" className="text-xs">
                Title / Name
              </Label>
              <Input
                id="cert-title"
                data-ocid="admin.contact.cert.title.input"
                value={newCertTitle}
                onChange={(e) => setNewCertTitle(e.target.value)}
                placeholder="e.g. CSC VLE Certificate"
                className="mt-1 text-sm"
              />
            </div>
          </div>
          <Button
            data-ocid="admin.contact.cert.add.button"
            size="sm"
            onClick={handleAddCert}
            style={{ background: "#D4AF37", color: "#0B1F2E" }}
          >
            <Plus size={13} className="mr-1" /> Add Certificate
          </Button>
        </div>
        {/* List */}
        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{ background: "#fff", border: "1px solid #E8D98A" }}
              >
                {cert.url && (
                  <img
                    src={cert.url}
                    alt={cert.title}
                    className="w-14 h-12 object-cover rounded-lg flex-shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p
                    className="font-medium text-xs truncate"
                    style={{ color: "#0B1F2E" }}
                  >
                    {cert.title}
                  </p>
                  <p className="text-xs truncate" style={{ color: "#8BA5BB" }}>
                    {cert.url}
                  </p>
                </div>
                <Button
                  data-ocid={`admin.contact.cert.delete.button.${cert.id}`}
                  size="sm"
                  variant="destructive"
                  className="h-7 w-7 p-0 flex-shrink-0"
                  onClick={() => handleDeleteCert(cert.id)}
                  aria-label="Delete certificate"
                >
                  <Trash2 size={11} />
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-center py-4" style={{ color: "#8BA5BB" }}>
            No certificates added yet. Add one above.
          </p>
        )}
      </div>

      {/* Google Maps Embed */}
      <div className={sectionClass} style={sectionStyle}>
        <h4 className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
          🗺️ Google Maps Embed Code
        </h4>
        <p className="text-xs" style={{ color: "#8BA5BB" }}>
          Paste the full Google Maps embed iframe code. Get it from Google Maps
          → Share → Embed a map.
        </p>
        <Textarea
          data-ocid="admin.contact.maps.textarea"
          value={mapsEmbed}
          onChange={(e) => setMapsEmbedState(e.target.value)}
          rows={4}
          placeholder='<iframe src="https://www.google.com/maps/embed?..." ...></iframe>'
          className="font-mono text-xs"
        />
        <div className="flex justify-end">
          <Button
            data-ocid="admin.contact.maps.save.button"
            onClick={handleSaveMapsEmbed}
            style={{ background: "#388E3C", color: "#fff" }}
          >
            <Save size={14} className="mr-1" /> Save Maps Embed
          </Button>
        </div>
      </div>

      {/* Social Links */}
      <div className={sectionClass} style={darkSectionStyle}>
        <div className="flex items-center gap-2 mb-2">
          <Globe size={16} style={{ color: "#1FB6B2" }} />
          <h4 className="font-bold text-sm text-white">Social Media Links</h4>
        </div>
        <p className="text-xs mb-4" style={{ color: "#8BA5BB" }}>
          Links shown as buttons on the Contact page
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            {
              key: "whatsapp" as const,
              label: "WhatsApp Link",
              placeholder: "https://wa.me/91XXXXXXXXXX",
              icon: "📱",
            },
            {
              key: "youtube" as const,
              label: "YouTube Channel",
              placeholder: "https://youtube.com/@channel",
              icon: "▶️",
            },
            {
              key: "instagram" as const,
              label: "Instagram Page",
              placeholder: "https://instagram.com/page",
              icon: "📸",
            },
            {
              key: "facebook" as const,
              label: "Facebook Page",
              placeholder: "https://facebook.com/page",
              icon: "👍",
            },
          ].map(({ key, label, placeholder, icon }) => (
            <div key={key}>
              <Label
                htmlFor={`social-${key}`}
                className="text-xs mb-1 block"
                style={{ color: "#C7D2E0" }}
              >
                {icon} {label}
              </Label>
              <Input
                id={`social-${key}`}
                data-ocid={`admin.contact.social.${key}.input`}
                value={social[key]}
                onChange={(e) =>
                  setSocialState((s) => ({ ...s, [key]: e.target.value }))
                }
                placeholder={placeholder}
                style={{
                  background: "rgba(255,255,255,0.07)",
                  borderColor: "rgba(31,182,178,0.3)",
                  color: "#fff",
                }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-2">
          <Button
            data-ocid="admin.contact.social.save.button"
            onClick={handleSaveSocial}
            style={{ background: "#1FB6B2", color: "#fff" }}
          >
            <Save size={14} className="mr-1" /> Save Social Links
          </Button>
        </div>
      </div>
    </div>
  );
}

// ---- Contact Submissions Tab ----
function ContactSubmissionsTab() {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>(() =>
    getContactSubmissions(),
  );
  const [selected, setSelected] = useState<ContactSubmission | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [filterUnread, setFilterUnread] = useState(false);

  const filtered = filterUnread
    ? submissions.filter((s) => !s.isRead)
    : submissions;
  const unreadCount = submissions.filter((s) => !s.isRead).length;

  const handleMarkRead = (id: string) => {
    markContactSubmissionRead(id);
    setSubmissions(getContactSubmissions());
    if (selected?.id === id)
      setSelected((s) => (s ? { ...s, isRead: true } : null));
  };

  const handleDelete = (id: string) => {
    deleteContactSubmission(id);
    setSubmissions(getContactSubmissions());
    setDeleteId(null);
    if (selected?.id === id) setSelected(null);
    toast.success("Message deleted.");
  };

  const openMsg = (sub: ContactSubmission) => {
    setSelected(sub);
    if (!sub.isRead) handleMarkRead(sub.id);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h3
            className="font-bold text-lg flex items-center gap-2"
            style={{ color: "#0B1F2E" }}
          >
            <MessageSquare size={18} style={{ color: "#0891B2" }} />
            Contact Submissions
            {unreadCount > 0 && (
              <span
                className="text-xs px-2 py-0.5 rounded-full font-bold"
                style={{ background: "#EF4444", color: "#fff" }}
              >
                {unreadCount} new
              </span>
            )}
          </h3>
          <p className="text-sm" style={{ color: "#8BA5BB" }}>
            Messages sent via the Contact Us page form
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-ocid="admin.contact_subs.filter_unread.toggle"
            onClick={() => setFilterUnread((v) => !v)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium transition-all"
            style={{
              background: filterUnread ? "#0891B2" : "#F0F4F8",
              color: filterUnread ? "#fff" : "#5B6776",
            }}
          >
            {filterUnread ? "Show All" : "Unread Only"}
          </button>
          <Button
            data-ocid="admin.contact_subs.refresh.button"
            variant="outline"
            size="sm"
            onClick={() => setSubmissions(getContactSubmissions())}
            className="gap-1.5"
          >
            <RefreshCw size={13} /> Refresh
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          data-ocid="admin.contact_subs.empty_state"
          className="text-center py-16 rounded-xl"
          style={{ background: "#F7F9FC", border: "1px dashed #E6ECF2" }}
        >
          <Mail
            size={40}
            className="mx-auto mb-3"
            style={{ color: "#C7D2E0" }}
          />
          <p className="font-medium" style={{ color: "#5B6776" }}>
            {filterUnread ? "No unread messages" : "No messages yet"}
          </p>
          <p className="text-sm mt-1" style={{ color: "#94A3B8" }}>
            Messages from the Contact page form will appear here
          </p>
        </div>
      ) : (
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: "#E6ECF2" }}
        >
          <Table data-ocid="admin.contact_subs.table">
            <TableHeader>
              <TableRow style={{ background: "#F7F9FC" }}>
                <TableHead className="text-xs">Status</TableHead>
                <TableHead className="text-xs">Name</TableHead>
                <TableHead className="text-xs">Email</TableHead>
                <TableHead className="text-xs">Phone</TableHead>
                <TableHead className="text-xs">Subject</TableHead>
                <TableHead className="text-xs">Date</TableHead>
                <TableHead className="text-xs text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((sub, i) => (
                <TableRow
                  key={sub.id}
                  data-ocid={`admin.contact_subs.row.${i + 1}`}
                  style={{
                    background: sub.isRead
                      ? "transparent"
                      : "rgba(8,145,178,0.04)",
                  }}
                >
                  <TableCell>
                    <span
                      className="w-2 h-2 rounded-full inline-block"
                      style={{ background: sub.isRead ? "#C7D2E0" : "#0891B2" }}
                    />
                  </TableCell>
                  <TableCell
                    className="font-medium text-sm"
                    style={{
                      color: sub.isRead ? "#5B6776" : "#0B1F2E",
                      fontWeight: sub.isRead ? 400 : 600,
                    }}
                  >
                    {sub.name}
                  </TableCell>
                  <TableCell className="text-xs" style={{ color: "#5B6776" }}>
                    {sub.email}
                  </TableCell>
                  <TableCell className="text-xs" style={{ color: "#5B6776" }}>
                    {sub.phone || "—"}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {sub.subject}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs" style={{ color: "#8BA5BB" }}>
                    {new Date(sub.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-1.5 justify-end">
                      <Button
                        data-ocid={`admin.contact_subs.view.button.${i + 1}`}
                        size="sm"
                        variant="outline"
                        className="h-7 px-2 text-xs gap-1"
                        onClick={() => openMsg(sub)}
                      >
                        <Eye size={11} /> View
                      </Button>
                      {!sub.isRead && (
                        <Button
                          data-ocid={`admin.contact_subs.read.button.${i + 1}`}
                          size="sm"
                          variant="outline"
                          className="h-7 px-2 text-xs"
                          onClick={() => handleMarkRead(sub.id)}
                          style={{ color: "#0891B2", borderColor: "#BAE6FD" }}
                        >
                          ✓
                        </Button>
                      )}
                      <Button
                        data-ocid={`admin.contact_subs.delete.button.${i + 1}`}
                        size="sm"
                        variant="destructive"
                        className="h-7 px-2 text-xs"
                        onClick={() => setDeleteId(sub.id)}
                      >
                        <Trash2 size={11} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Message detail dialog */}
      <Dialog
        open={!!selected}
        onOpenChange={(o) => {
          if (!o) setSelected(null);
        }}
      >
        <DialogContent
          className="max-w-lg"
          data-ocid="admin.contact_subs.detail.dialog"
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare size={18} style={{ color: "#0891B2" }} />
              Message from {selected?.name}
            </DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div
                  className="rounded-xl p-3"
                  style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-wider mb-1"
                    style={{ color: "#8BA5BB" }}
                  >
                    Email
                  </p>
                  <div className="flex items-center gap-1.5">
                    <Mail size={13} style={{ color: "#0891B2" }} />
                    <p className="text-sm" style={{ color: "#0B1F2E" }}>
                      {selected.email}
                    </p>
                  </div>
                </div>
                <div
                  className="rounded-xl p-3"
                  style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-wider mb-1"
                    style={{ color: "#8BA5BB" }}
                  >
                    Phone
                  </p>
                  <div className="flex items-center gap-1.5">
                    <Phone size={13} style={{ color: "#10B981" }} />
                    <p className="text-sm" style={{ color: "#0B1F2E" }}>
                      {selected.phone || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="rounded-xl p-3"
                style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
              >
                <p
                  className="text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ color: "#8BA5BB" }}
                >
                  Subject
                </p>
                <Badge variant="outline" className="text-xs">
                  {selected.subject}
                </Badge>
              </div>
              <div
                className="rounded-xl p-4"
                style={{ background: "#EFF6FF", border: "1px solid #BFDBFE" }}
              >
                <p
                  className="text-xs font-bold uppercase tracking-wider mb-2"
                  style={{ color: "#2874F0" }}
                >
                  Message
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#1E40AF" }}
                >
                  {selected.message}
                </p>
              </div>
              <p className="text-xs text-right" style={{ color: "#8BA5BB" }}>
                Received: {new Date(selected.date).toLocaleString("en-IN")}
              </p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Close
            </Button>
            {selected && (
              <Button
                data-ocid="admin.contact_subs.detail.delete.button"
                variant="destructive"
                onClick={() => {
                  setDeleteId(selected.id);
                  setSelected(null);
                }}
              >
                <Trash2 size={13} className="mr-1" /> Delete
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <Dialog
        open={!!deleteId}
        onOpenChange={(o) => {
          if (!o) setDeleteId(null);
        }}
      >
        <DialogContent
          className="max-w-sm"
          data-ocid="admin.contact_subs.delete.dialog"
        >
          <DialogHeader>
            <DialogTitle>Delete Message?</DialogTitle>
          </DialogHeader>
          <p className="text-sm" style={{ color: "#5B6776" }}>
            This will permanently delete this message. Cannot be undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button
              data-ocid="admin.contact_subs.delete.confirm.button"
              variant="destructive"
              onClick={() => deleteId && handleDelete(deleteId)}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ---- Users Tab ----
function UsersTab() {
  const { data: registrations, refetch } = useUserRegistrations();
  const verifyUser = useVerifyUser();
  const [filter, setFilter] = useState<"all" | "pending" | "verified">(
    "pending",
  );
  const [approvingId, setApprovingId] = useState<string | null>(null);
  const [credForm, setCredForm] = useState<{
    userId: string;
    password: string;
  }>({ userId: "", password: "" });
  const [revealPass, setRevealPass] = useState<Record<string, boolean>>({});

  const allUsers = registrations ?? getAllUserRegistrationsLocal();
  const filtered = allUsers.filter((u) =>
    filter === "all" ? true : u.status === filter,
  );

  function genUserId(): string {
    const count = (allUsers.length + 1).toString().padStart(3, "0");
    return `NEXTGEN${count}`;
  }
  function genPassword(): string {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let pw = "NGP@";
    for (let i = 0; i < 5; i++)
      pw += chars[Math.floor(Math.random() * chars.length)];
    return pw;
  }

  function startApprove(user: UserRegistrationData) {
    setApprovingId(user.userId);
    setCredForm({ userId: genUserId(), password: genPassword() });
  }

  async function handleApprove(userId: string) {
    if (!credForm.userId.trim() || !credForm.password.trim()) {
      toast.error("User ID and Password are required.");
      return;
    }
    try {
      await verifyUser.mutateAsync({
        userId,
        adminUserId: credForm.userId.trim(),
        adminPassword: credForm.password.trim(),
      });
      toast.success(`✅ User verified! ID: ${credForm.userId}`);
      setApprovingId(null);
      refetch();
    } catch {
      updateUserRegistrationLocal(userId, {
        status: "verified",
        adminUserId: credForm.userId.trim(),
        adminPassword: credForm.password.trim(),
      });
      toast.success(`✅ User verified (local)! ID: ${credForm.userId}`);
      setApprovingId(null);
      refetch();
    }
  }

  const FILTER_TABS: {
    id: "all" | "pending" | "verified";
    label: string;
    color: string;
  }[] = [
    { id: "pending", label: "⏳ Pending", color: "#F59E0B" },
    { id: "verified", label: "✅ Verified", color: "#10B981" },
    { id: "all", label: "📋 All", color: "#6366F1" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
            👥 User Management / उपयोगकर्ता
          </h3>
          <p className="text-xs mt-0.5" style={{ color: "#8BA5BB" }}>
            Admin-verified credentials only. Review &amp; approve registrations.
          </p>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => refetch()}
          className="gap-1.5"
        >
          <RefreshCw size={13} /> Refresh
        </Button>
      </div>

      <div className="flex gap-2 mb-5 flex-wrap">
        {FILTER_TABS.map((ft) => (
          <button
            key={ft.id}
            type="button"
            onClick={() => setFilter(ft.id)}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-all border"
            style={{
              background: filter === ft.id ? ft.color : "transparent",
              color: filter === ft.id ? "#fff" : ft.color,
              borderColor: ft.color,
            }}
          >
            {ft.label} (
            {
              allUsers.filter((u) =>
                ft.id === "all" ? true : u.status === ft.id,
              ).length
            }
            )
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div
          data-ocid="admin.users.empty_state"
          className="rounded-xl py-16 text-center"
          style={{ background: "#F7F9FC", border: "1px dashed #CBD5E1" }}
        >
          <Users
            size={36}
            className="mx-auto mb-3"
            style={{ color: "#CBD5E1" }}
          />
          <p className="font-medium" style={{ color: "#8BA5BB" }}>
            कोई पंजीकरण नहीं / No registrations yet
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((user) => (
            <div
              key={user.userId}
              data-ocid={`admin.users.card.${user.userId}`}
              className="rounded-xl p-5 border"
              style={{
                background:
                  user.status === "verified"
                    ? "rgba(16,185,129,0.04)"
                    : "#FFFBF0",
                borderColor:
                  user.status === "verified"
                    ? "rgba(16,185,129,0.25)"
                    : "rgba(245,158,11,0.3)",
              }}
            >
              <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{
                      background:
                        user.status === "verified"
                          ? "rgba(16,185,129,0.15)"
                          : "rgba(245,158,11,0.15)",
                      color: user.status === "verified" ? "#10B981" : "#F59E0B",
                    }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p
                      className="font-semibold text-sm"
                      style={{ color: "#0B1F2E" }}
                    >
                      {user.name}
                    </p>
                    <p className="text-xs" style={{ color: "#8BA5BB" }}>
                      {new Date(user.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>
                <Badge
                  style={{
                    background:
                      user.status === "verified"
                        ? "rgba(16,185,129,0.12)"
                        : "rgba(245,158,11,0.12)",
                    color: user.status === "verified" ? "#10B981" : "#F59E0B",
                    border: "none",
                  }}
                >
                  {user.status === "verified" ? "✅ Verified" : "⏳ Pending"}
                </Badge>
              </div>

              <div
                className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 mb-4 text-xs"
                style={{ color: "#5B6776" }}
              >
                {[
                  { label: "📱 Mobile", value: user.phone },
                  { label: "💬 WhatsApp", value: user.whatsapp },
                  { label: "📧 Email", value: user.email },
                  { label: "📍 District", value: user.district },
                  { label: "🗺️ State", value: user.state },
                  { label: "📮 PIN", value: user.pincode },
                  { label: "🏠 C/O", value: user.careOf },
                  { label: "🏘️ Address", value: user.address || "—" },
                ].map((item) => (
                  <div key={item.label}>
                    <span style={{ color: "#8BA5BB" }}>{item.label}: </span>
                    <span className="font-medium" style={{ color: "#0B1F2E" }}>
                      {item.value || "—"}
                    </span>
                  </div>
                ))}
              </div>

              {user.status === "verified" && (
                <div
                  className="rounded-lg p-3 mb-3 flex flex-wrap gap-3 items-center"
                  style={{
                    background: "rgba(16,185,129,0.08)",
                    border: "1px solid rgba(16,185,129,0.2)",
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="text-xs font-medium"
                      style={{ color: "#8BA5BB" }}
                    >
                      User ID:
                    </span>
                    <code
                      className="text-xs font-bold px-2 py-0.5 rounded"
                      style={{
                        background: "rgba(16,185,129,0.15)",
                        color: "#10B981",
                      }}
                    >
                      {user.adminUserId}
                    </code>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(user.adminUserId);
                        toast.success("User ID copied!");
                      }}
                      className="p-1 rounded"
                      aria-label="Copy User ID"
                    >
                      <Copy size={12} style={{ color: "#10B981" }} />
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="text-xs font-medium"
                      style={{ color: "#8BA5BB" }}
                    >
                      Password:
                    </span>
                    <code
                      className="text-xs font-bold px-2 py-0.5 rounded"
                      style={{
                        background: "rgba(16,185,129,0.15)",
                        color: "#10B981",
                      }}
                    >
                      {revealPass[user.userId]
                        ? user.adminPassword
                        : "••••••••"}
                    </code>
                    <button
                      type="button"
                      aria-label="Toggle password visibility"
                      onClick={() =>
                        setRevealPass((r) => ({
                          ...r,
                          [user.userId]: !r[user.userId],
                        }))
                      }
                      className="p-1 rounded"
                    >
                      {revealPass[user.userId] ? (
                        <EyeOff size={12} style={{ color: "#8BA5BB" }} />
                      ) : (
                        <Eye size={12} style={{ color: "#8BA5BB" }} />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(user.adminPassword);
                        toast.success("Password copied!");
                      }}
                      className="p-1 rounded"
                      aria-label="Copy password"
                    >
                      <Copy size={12} style={{ color: "#10B981" }} />
                    </button>
                  </div>
                </div>
              )}

              {user.status === "pending" && approvingId === user.userId ? (
                <div
                  className="rounded-lg p-4 space-y-3"
                  style={{
                    background: "rgba(99,102,241,0.06)",
                    border: "1px solid rgba(99,102,241,0.2)",
                  }}
                >
                  <p
                    className="text-xs font-semibold"
                    style={{ color: "#6366F1" }}
                  >
                    🔐 Set Credentials / क्रेडेंशियल सेट करें
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <div className="flex-1 min-w-[140px]">
                      <Label
                        className="text-xs mb-1 block"
                        style={{ color: "#5B6776" }}
                      >
                        User ID
                      </Label>
                      <Input
                        data-ocid="admin.users.cred.userid.input"
                        value={credForm.userId}
                        onChange={(e) =>
                          setCredForm((f) => ({
                            ...f,
                            userId: e.target.value.toUpperCase(),
                          }))
                        }
                        placeholder="NEXTGEN001"
                        className="h-8 text-xs"
                        style={{ borderColor: "rgba(99,102,241,0.3)" }}
                      />
                    </div>
                    <div className="flex-1 min-w-[140px]">
                      <Label
                        className="text-xs mb-1 block"
                        style={{ color: "#5B6776" }}
                      >
                        Password
                      </Label>
                      <Input
                        data-ocid="admin.users.cred.password.input"
                        value={credForm.password}
                        onChange={(e) =>
                          setCredForm((f) => ({
                            ...f,
                            password: e.target.value,
                          }))
                        }
                        placeholder="NGP@XXXXX"
                        className="h-8 text-xs"
                        style={{ borderColor: "rgba(99,102,241,0.3)" }}
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      data-ocid="admin.users.cred.generate.button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setCredForm({
                          userId: genUserId(),
                          password: genPassword(),
                        })
                      }
                      className="gap-1.5 h-8 text-xs"
                      style={{
                        borderColor: "rgba(99,102,241,0.3)",
                        color: "#6366F1",
                      }}
                    >
                      <RefreshCw size={11} /> Generate Random
                    </Button>
                    <Button
                      data-ocid="admin.users.cred.approve.button"
                      size="sm"
                      onClick={() => handleApprove(user.userId)}
                      disabled={verifyUser.isPending}
                      className="gap-1.5 h-8 text-xs"
                      style={{ background: "#6366F1", color: "#fff" }}
                    >
                      {verifyUser.isPending ? (
                        <Loader2 size={11} className="animate-spin" />
                      ) : (
                        <CheckCircle2 size={11} />
                      )}
                      Save &amp; Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setApprovingId(null)}
                      className="h-8 text-xs"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : user.status === "pending" ? (
                <Button
                  data-ocid={`admin.users.verify.button.${user.userId}`}
                  size="sm"
                  onClick={() => startApprove(user)}
                  className="gap-1.5"
                  style={{ background: "#F59E0B", color: "#fff" }}
                >
                  <Shield size={13} /> Verify &amp; Set Credentials
                </Button>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---- Bill Hub Settings Tab ----
function BillHubTab() {
  const [promos, setPromos] = useState<BillPaymentPromo[]>(() =>
    getBillHubPromos(),
  );
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [form, setForm] = useState<BillPaymentPromo>({
    code: "",
    type: "percentage",
    value: 10,
    minAmount: 0,
    maxUses: 0,
    usedCount: 0,
    expiryDate: "2027-12-31",
    isActive: true,
  });

  const [txStats] = useState(() => {
    try {
      const txRaw = localStorage.getItem("billHubTransactions");
      const txs = txRaw
        ? (JSON.parse(txRaw) as Array<{ amount?: number; billType?: string }>)
        : [];
      const total = txs.length;
      const revenue = txs.reduce((s, t) => s + (t.amount ?? 0), 0);
      const typeCount: Record<string, number> = {};
      for (const t of txs) {
        if (t.billType)
          typeCount[t.billType] = (typeCount[t.billType] ?? 0) + 1;
      }
      const popular =
        Object.entries(typeCount).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
      return { total, revenue, popular };
    } catch {
      return { total: 0, revenue: 0, popular: "—" };
    }
  });

  const SERVICE_SUMMARY = [
    {
      label: "📱 Mobile",
      providers:
        "Airtel (15 plans), Jio (15 plans), Vi (10 plans), BSNL (10 plans), IDEA (10 plans)",
    },
    {
      label: "📡 DTH",
      providers: "Dish TV, Tata Play, Sun Direct, Videocon d2h",
    },
    {
      label: "🌐 WiFi",
      providers: "Airtel Xstream, Jio Fiber, ACT, BSNL, Excitel, Hathway",
    },
  ];

  function openAdd() {
    setEditingCode(null);
    setForm({
      code: "",
      type: "percentage",
      value: 10,
      minAmount: 0,
      maxUses: 0,
      usedCount: 0,
      expiryDate: "2027-12-31",
      isActive: true,
    });
    setShowAddForm(true);
  }
  function openEdit(p: BillPaymentPromo) {
    setEditingCode(p.code);
    setForm({ ...p });
    setShowAddForm(true);
  }
  function handleSave() {
    if (!form.code.trim()) {
      toast.error("Promo code is required.");
      return;
    }
    const updated = editingCode
      ? promos.map((p) =>
          p.code === editingCode
            ? { ...form, code: form.code.toUpperCase() }
            : p,
        )
      : [
          ...promos.filter(
            (p) => p.code.toUpperCase() !== form.code.toUpperCase(),
          ),
          { ...form, code: form.code.toUpperCase() },
        ];
    saveBillHubPromos(updated);
    setPromos(updated);
    setShowAddForm(false);
    toast.success(editingCode ? "Promo updated!" : "Promo added!");
  }
  function handleDelete(code: string) {
    const updated = promos.filter((p) => p.code !== code);
    saveBillHubPromos(updated);
    setPromos(updated);
    toast.success("Promo deleted.");
  }
  function toggleActive(code: string) {
    const updated = promos.map((p) =>
      p.code === code ? { ...p, isActive: !p.isActive } : p,
    );
    saveBillHubPromos(updated);
    setPromos(updated);
  }
  function resetDefaults() {
    saveBillHubPromos(DEFAULT_BILL_PROMOS);
    setPromos(DEFAULT_BILL_PROMOS);
    toast.success("Reset to default promos!");
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
            💳 Bill Hub Settings
          </h3>
          <p className="text-xs mt-0.5" style={{ color: "#8BA5BB" }}>
            Manage promo codes, view service providers and transaction analytics
          </p>
        </div>
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          {
            label: "Total Transactions",
            value: txStats.total,
            color: "#6366F1",
            icon: "📊",
          },
          {
            label: "Total Revenue",
            value: `₹${txStats.revenue.toLocaleString("en-IN")}`,
            color: "#10B981",
            icon: "💰",
          },
          {
            label: "Popular Service",
            value: txStats.popular,
            color: "#F59E0B",
            icon: "⭐",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-xl p-4 border"
            style={{ background: `${s.color}08`, borderColor: `${s.color}25` }}
          >
            <div className="text-xl mb-1">{s.icon}</div>
            <div className="font-bold text-base" style={{ color: s.color }}>
              {s.value}
            </div>
            <div className="text-xs mt-0.5" style={{ color: "#8BA5BB" }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Promo Codes */}
      <div
        className="rounded-xl p-5 mb-5"
        style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-sm" style={{ color: "#0B1F2E" }}>
            🏷️ Bill Payment Promo Codes
          </h4>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={resetDefaults}
              className="gap-1.5 h-8 text-xs"
            >
              <RefreshCw size={11} /> Reset Defaults
            </Button>
            <Button
              data-ocid="admin.billhub.promo.add.button"
              size="sm"
              onClick={openAdd}
              className="gap-1.5 h-8 text-xs"
              style={{ background: "#6366F1", color: "#fff" }}
            >
              <Plus size={11} /> Add Promo
            </Button>
          </div>
        </div>

        {showAddForm && (
          <div
            className="rounded-xl p-4 mb-4 space-y-3"
            style={{
              background: "#fff",
              border: "1px solid rgba(99,102,241,0.2)",
            }}
            data-ocid="admin.billhub.promo.form"
          >
            <p className="text-xs font-semibold" style={{ color: "#6366F1" }}>
              {editingCode ? "✏️ Edit Promo" : "➕ New Promo Code"}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label
                  className="text-xs mb-1 block"
                  style={{ color: "#5B6776" }}
                >
                  Code *
                </Label>
                <Input
                  data-ocid="admin.billhub.promo.code.input"
                  value={form.code}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      code: e.target.value.toUpperCase(),
                    }))
                  }
                  placeholder="SAVE20"
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <Label
                  className="text-xs mb-1 block"
                  style={{ color: "#5B6776" }}
                >
                  Type
                </Label>
                <Select
                  value={form.type}
                  onValueChange={(v) =>
                    setForm((f) => ({
                      ...f,
                      type: v as "percentage" | "fixed",
                    }))
                  }
                >
                  <SelectTrigger
                    className="h-8 text-xs"
                    data-ocid="admin.billhub.promo.type.select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage (%)</SelectItem>
                    <SelectItem value="fixed">Fixed (₹)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label
                  className="text-xs mb-1 block"
                  style={{ color: "#5B6776" }}
                >
                  Value ({form.type === "percentage" ? "%" : "₹"})
                </Label>
                <Input
                  type="number"
                  value={form.value}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, value: Number(e.target.value) }))
                  }
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <Label
                  className="text-xs mb-1 block"
                  style={{ color: "#5B6776" }}
                >
                  Min Amount (₹)
                </Label>
                <Input
                  type="number"
                  value={form.minAmount}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      minAmount: Number(e.target.value),
                    }))
                  }
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <Label
                  className="text-xs mb-1 block"
                  style={{ color: "#5B6776" }}
                >
                  Max Uses (0 = unlimited)
                </Label>
                <Input
                  type="number"
                  value={form.maxUses}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, maxUses: Number(e.target.value) }))
                  }
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <Label
                  className="text-xs mb-1 block"
                  style={{ color: "#5B6776" }}
                >
                  Expiry Date
                </Label>
                <Input
                  type="date"
                  value={form.expiryDate}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, expiryDate: e.target.value }))
                  }
                  className="h-8 text-xs"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                checked={form.isActive}
                onCheckedChange={(v) => setForm((f) => ({ ...f, isActive: v }))}
              />
              <span className="text-xs" style={{ color: "#5B6776" }}>
                Active
              </span>
            </div>
            <div className="flex gap-2">
              <Button
                data-ocid="admin.billhub.promo.save.button"
                size="sm"
                onClick={handleSave}
                className="gap-1.5 h-8 text-xs"
                style={{ background: "#6366F1", color: "#fff" }}
              >
                <Save size={11} /> {editingCode ? "Update" : "Add"} Promo
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setShowAddForm(false)}
                className="h-8 text-xs"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-2" data-ocid="admin.billhub.promo.list">
          {promos.map((p) => (
            <div
              key={p.code}
              className="rounded-lg px-4 py-3 flex items-center justify-between gap-3 flex-wrap"
              style={{
                background: p.isActive
                  ? "rgba(99,102,241,0.04)"
                  : "rgba(0,0,0,0.03)",
                border: `1px solid ${p.isActive ? "rgba(99,102,241,0.2)" : "#E6ECF2"}`,
              }}
            >
              <div className="flex items-center gap-3">
                <code
                  className="text-sm font-bold px-2 py-0.5 rounded"
                  style={{
                    background: p.isActive
                      ? "rgba(99,102,241,0.12)"
                      : "#F0F0F0",
                    color: p.isActive ? "#6366F1" : "#8BA5BB",
                  }}
                >
                  {p.code}
                </code>
                <span
                  className="text-xs font-semibold"
                  style={{ color: "#0B1F2E" }}
                >
                  {p.type === "percentage"
                    ? `${p.value}% off`
                    : `₹${p.value} off`}
                </span>
                <span className="text-xs" style={{ color: "#8BA5BB" }}>
                  {p.minAmount > 0 ? `Min ₹${p.minAmount}` : "No min"} ·{" "}
                  {p.maxUses > 0
                    ? `${p.usedCount}/${p.maxUses} used`
                    : "Unlimited"}{" "}
                  · Expires {p.expiryDate}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={p.isActive}
                  onCheckedChange={() => toggleActive(p.code)}
                  aria-label={`Toggle ${p.code}`}
                />
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => openEdit(p)}
                  className="h-7 w-7 p-0"
                  aria-label={`Edit ${p.code}`}
                >
                  <Pencil size={12} style={{ color: "#6366F1" }} />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDelete(p.code)}
                  className="h-7 w-7 p-0"
                  aria-label={`Delete ${p.code}`}
                >
                  <Trash2 size={12} style={{ color: "#EF4444" }} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Providers */}
      <div
        className="rounded-xl p-5 mb-5"
        style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
      >
        <h4 className="font-semibold text-sm mb-3" style={{ color: "#0B1F2E" }}>
          📡 Service Providers
        </h4>
        <div className="space-y-2">
          {SERVICE_SUMMARY.map((s) => (
            <div key={s.label} className="flex gap-3 text-sm">
              <span
                className="font-medium w-20 flex-shrink-0"
                style={{ color: "#0B1F2E" }}
              >
                {s.label}
              </span>
              <span style={{ color: "#5B6776" }}>{s.providers}</span>
            </div>
          ))}
        </div>
        <p className="text-xs mt-3 italic" style={{ color: "#8BA5BB" }}>
          ℹ️ Plans are pre-configured. Contact developer to update plans.
        </p>
      </div>
    </div>
  );
}

// ---- Zubeen Content Tab ----
function ZubeenContentTab() {
  const [subTab, setSubTab] = useState<
    "books" | "photos" | "achievements" | "pagesettings"
  >("pagesettings");

  // --- Zubeen Page Settings ---
  const [heroTitle, setHeroTitle] = useState(() => getZubeenHeroTitle());
  const [heroSubtitle, setHeroSubtitle] = useState(() =>
    getZubeenHeroSubtitle(),
  );
  const [biographyText, setBiographyText] = useState(() =>
    getZubeenBiographyText(),
  );

  const handleSaveHero = () => {
    saveZubeenHeroTitle(heroTitle);
    saveZubeenHeroSubtitle(heroSubtitle);
    toast.success(
      "Zubeen page hero saved! Reload the Zubeen page to see changes.",
    );
  };

  const handleSaveBiography = () => {
    saveZubeenBiographyText(biographyText);
    toast.success(
      "Biography text saved! Reload the Zubeen page to see changes.",
    );
  };

  // --- Books State ---
  const [books, setBooks] = useState<ZubeenBook[]>(() => getZubeenBooks());
  const [bookDialogOpen, setBookDialogOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<ZubeenBook | null>(null);
  const [bookForm, setBookForm] = useState<Omit<ZubeenBook, "id">>({
    title: "",
    author: "",
    priceBuy: "",
    priceRent: "",
    buyLink: "",
    rentLink: "",
    coverImageUrl: "",
  });

  const openAddBook = () => {
    setEditingBook(null);
    setBookForm({
      title: "",
      author: "",
      priceBuy: "",
      priceRent: "",
      buyLink: "",
      rentLink: "",
      coverImageUrl: "",
    });
    setBookDialogOpen(true);
  };

  const openEditBook = (book: ZubeenBook) => {
    setEditingBook(book);
    setBookForm({
      title: book.title,
      author: book.author,
      priceBuy: book.priceBuy,
      priceRent: book.priceRent,
      buyLink: book.buyLink,
      rentLink: book.rentLink,
      coverImageUrl: book.coverImageUrl,
    });
    setBookDialogOpen(true);
  };

  const handleSaveBook = () => {
    if (!bookForm.title.trim()) {
      toast.error("Book title is required.");
      return;
    }
    const newBook: ZubeenBook = {
      id: editingBook?.id ?? `zb_${Date.now()}`,
      ...bookForm,
    };
    const updated = editingBook
      ? books.map((b) => (b.id === editingBook.id ? newBook : b))
      : [...books, newBook];
    setBooks(updated);
    saveZubeenBooks(updated);
    toast.success(editingBook ? "Book updated!" : "Book added!");
    setBookDialogOpen(false);
  };

  const handleDeleteBook = (id: string) => {
    const updated = books.filter((b) => b.id !== id);
    setBooks(updated);
    saveZubeenBooks(updated);
    toast.success("Book deleted.");
  };

  // --- Photos State ---
  const [photos, setPhotos] = useState<ZubeenPhoto[]>(() => getZubeenPhotos());
  const [newPhotoUrl, setNewPhotoUrl] = useState("");
  const [newPhotoCaption, setNewPhotoCaption] = useState("");

  const handleAddPhoto = () => {
    if (!newPhotoUrl.trim()) {
      toast.error("Photo URL is required.");
      return;
    }
    const newPhoto: ZubeenPhoto = {
      id: `zp_${Date.now()}`,
      url: newPhotoUrl.trim(),
      caption: newPhotoCaption.trim(),
    };
    const updated = [...photos, newPhoto];
    setPhotos(updated);
    saveZubeenPhotos(updated);
    setNewPhotoUrl("");
    setNewPhotoCaption("");
    toast.success("Photo added!");
  };

  const handleDeletePhoto = (id: string) => {
    const updated = photos.filter((p) => p.id !== id);
    setPhotos(updated);
    saveZubeenPhotos(updated);
    toast.success("Photo deleted.");
  };

  // --- Achievements State ---
  const [achievements, setAchievements] = useState<ZubeenAchievement[]>(() =>
    getZubeenAchievements(),
  );
  const [achDialogOpen, setAchDialogOpen] = useState(false);
  const [editingAch, setEditingAch] = useState<ZubeenAchievement | null>(null);
  const [achForm, setAchForm] = useState<Omit<ZubeenAchievement, "id">>({
    title: "",
    description: "",
    year: new Date().getFullYear().toString(),
    category: "Award",
  });

  const openAddAch = () => {
    setEditingAch(null);
    setAchForm({
      title: "",
      description: "",
      year: new Date().getFullYear().toString(),
      category: "Award",
    });
    setAchDialogOpen(true);
  };

  const openEditAch = (ach: ZubeenAchievement) => {
    setEditingAch(ach);
    setAchForm({
      title: ach.title,
      description: ach.description,
      year: ach.year,
      category: ach.category,
    });
    setAchDialogOpen(true);
  };

  const handleSaveAch = () => {
    if (!achForm.title.trim()) {
      toast.error("Achievement title is required.");
      return;
    }
    const newAch: ZubeenAchievement = {
      id: editingAch?.id ?? `za_${Date.now()}`,
      ...achForm,
    };
    const updated = editingAch
      ? achievements.map((a) => (a.id === editingAch.id ? newAch : a))
      : [...achievements, newAch];
    setAchievements(updated);
    saveZubeenAchievements(updated);
    toast.success(editingAch ? "Achievement updated!" : "Achievement added!");
    setAchDialogOpen(false);
  };

  const handleDeleteAch = (id: string) => {
    const updated = achievements.filter((a) => a.id !== id);
    setAchievements(updated);
    saveZubeenAchievements(updated);
    toast.success("Achievement deleted.");
  };

  const SUBTAB_STYLE = (active: boolean, color: string) => ({
    background: active ? `${color}20` : "transparent",
    color: active ? color : "#5B6776",
    border: active ? `1px solid ${color}40` : "1px solid transparent",
  });

  return (
    <div>
      <div className="mb-5">
        <h3 className="font-bold text-lg" style={{ color: "#0B1F2E" }}>
          🎵 Zubeen Content
        </h3>
        <p className="text-sm" style={{ color: "#8BA5BB" }}>
          Manage Books, Photo Gallery, and Prizes &amp; Achievements for the
          Zubeen Culture Factory
        </p>
      </div>

      {/* Sub-tab navigation */}
      <div
        className="flex items-center gap-1 p-1 rounded-xl mb-6 w-fit flex-wrap"
        style={{ background: "#F0F4F8", border: "1px solid #E6ECF2" }}
      >
        {(
          [
            { key: "pagesettings", label: "⚙️ Page Settings", color: "#FF6B6B" },
            { key: "books", label: "📚 Books", color: "#10B981" },
            { key: "photos", label: "📸 Photos", color: "#6366F1" },
            {
              key: "achievements",
              label: "🏆 Achievements",
              color: "#D4AF37",
            },
          ] as {
            key: "pagesettings" | "books" | "photos" | "achievements";
            label: string;
            color: string;
          }[]
        ).map(({ key, label, color }) => (
          <button
            key={key}
            type="button"
            data-ocid={`admin.zubeen.subtab.${key}.button`}
            onClick={() => setSubTab(key)}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={SUBTAB_STYLE(subTab === key, color)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Page Settings Sub-tab */}
      {subTab === "pagesettings" && (
        <div className="space-y-6">
          {/* Hero Title & Subtitle */}
          <div
            className="rounded-2xl p-5"
            style={{
              background: "linear-gradient(135deg, #1A0820, #0F0515)",
              border: "1px solid rgba(255,107,107,0.3)",
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(255,107,107,0.15)",
                  border: "1px solid rgba(255,107,107,0.3)",
                }}
              >
                <Pencil size={16} style={{ color: "#FF6B6B" }} />
              </div>
              <div>
                <h4 className="font-bold text-sm" style={{ color: "#FFD5D5" }}>
                  ✏️ Zubeen Page Hero Title &amp; Subtitle
                </h4>
                <p className="text-xs" style={{ color: "#8BA5BB" }}>
                  Shown at the top of the Zubeen Garg tribute page
                </p>
              </div>
            </div>
            <div className="space-y-3 mb-4">
              <div>
                <Label
                  htmlFor="zubeen-hero-title"
                  className="text-xs mb-1.5 block font-semibold"
                  style={{ color: "#C7D2E0" }}
                >
                  Zubeen Page Hero Title
                </Label>
                <Input
                  data-ocid="admin.zubeen.settings.hero_title.input"
                  id="zubeen-hero-title"
                  value={heroTitle}
                  onChange={(e) => setHeroTitle(e.target.value)}
                  placeholder="Zubeen Garg"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    borderColor: "rgba(255,107,107,0.3)",
                    color: "#fff",
                  }}
                />
              </div>
              <div>
                <Label
                  htmlFor="zubeen-hero-subtitle"
                  className="text-xs mb-1.5 block font-semibold"
                  style={{ color: "#C7D2E0" }}
                >
                  Zubeen Page Hero Subtitle
                </Label>
                <Input
                  data-ocid="admin.zubeen.settings.hero_subtitle.input"
                  id="zubeen-hero-subtitle"
                  value={heroSubtitle}
                  onChange={(e) => setHeroSubtitle(e.target.value)}
                  placeholder="The Voice of Assam"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    borderColor: "rgba(255,107,107,0.3)",
                    color: "#fff",
                  }}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button
                data-ocid="admin.zubeen.settings.save_hero.button"
                onClick={handleSaveHero}
                className="gap-2"
                style={{ background: "#FF6B6B", color: "#fff" }}
              >
                <Save size={14} />
                Save Hero Text
              </Button>
            </div>
          </div>

          {/* Biography Text */}
          <div
            className="rounded-2xl p-5"
            style={{
              background: "linear-gradient(135deg, #1A1206, #0F0900)",
              border: "1px solid rgba(212,175,55,0.3)",
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(212,175,55,0.15)",
                  border: "1px solid rgba(212,175,55,0.3)",
                }}
              >
                <FileText size={16} style={{ color: "#D4AF37" }} />
              </div>
              <div>
                <h4 className="font-bold text-sm" style={{ color: "#F0E0A0" }}>
                  📖 Zubeen Biography Text
                </h4>
                <p className="text-xs" style={{ color: "#8BA5BB" }}>
                  Shown in the Biography popup window (Heartthrob Zubeen Garg)
                </p>
              </div>
            </div>
            <Textarea
              data-ocid="admin.zubeen.settings.biography.textarea"
              value={biographyText}
              onChange={(e) => setBiographyText(e.target.value)}
              rows={8}
              placeholder="Write Zubeen Garg's biography here..."
              className="mb-4 text-sm"
              style={{
                background: "rgba(255,255,255,0.06)",
                borderColor: "rgba(212,175,55,0.3)",
                color: "#E8D5A0",
              }}
            />
            <div className="flex justify-end">
              <Button
                data-ocid="admin.zubeen.settings.save_biography.button"
                onClick={handleSaveBiography}
                className="gap-2"
                style={{ background: "#D4AF37", color: "#0B0E14" }}
              >
                <Save size={14} />
                Save Biography
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Books Sub-tab */}
      {subTab === "books" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
                Zubeen Books Library
              </h4>
              <p className="text-xs" style={{ color: "#8BA5BB" }}>
                Books shown in Culture Factory — users can buy or rent
              </p>
            </div>
            <Button
              data-ocid="admin.zubeen.books.add.button"
              size="sm"
              onClick={openAddBook}
              className="gap-1.5"
              style={{ background: "#10B981", color: "#fff" }}
            >
              <Plus size={13} /> Add Book
            </Button>
          </div>

          {books.length === 0 ? (
            <div
              data-ocid="admin.zubeen.books.empty_state"
              className="text-center py-12 rounded-xl"
              style={{ background: "#F7F9FC", border: "1px dashed #E6ECF2" }}
            >
              <p style={{ color: "#8BA5BB" }}>No books yet. Add one above.</p>
            </div>
          ) : (
            <div
              className="rounded-xl overflow-hidden border"
              style={{ borderColor: "#E6ECF2" }}
            >
              <Table data-ocid="admin.zubeen.books.table">
                <TableHeader>
                  <TableRow style={{ background: "#F7F9FC" }}>
                    <TableHead className="text-xs">Cover</TableHead>
                    <TableHead className="text-xs">Title</TableHead>
                    <TableHead className="text-xs">Author</TableHead>
                    <TableHead className="text-xs">Buy Price</TableHead>
                    <TableHead className="text-xs">Rent Price</TableHead>
                    <TableHead className="text-xs text-right">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {books.map((book, i) => (
                    <TableRow
                      key={book.id}
                      data-ocid={`admin.zubeen.books.row.${i + 1}`}
                    >
                      <TableCell>
                        <img
                          src={
                            book.coverImageUrl ||
                            "https://placehold.co/40x56/1A1206/D4AF37?text=📖"
                          }
                          alt={book.title}
                          className="w-8 h-10 object-cover rounded"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "https://placehold.co/40x56/1A1206/D4AF37?text=📖";
                          }}
                        />
                      </TableCell>
                      <TableCell className="font-medium text-sm max-w-[160px]">
                        <div className="truncate">{book.title}</div>
                      </TableCell>
                      <TableCell
                        className="text-sm"
                        style={{ color: "#5B6776" }}
                      >
                        {book.author || "—"}
                      </TableCell>
                      <TableCell className="text-sm">
                        {book.priceBuy || "—"}
                      </TableCell>
                      <TableCell className="text-sm">
                        {book.priceRent || "—"}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button
                            data-ocid={`admin.zubeen.books.edit.${i + 1}.button`}
                            size="sm"
                            variant="outline"
                            className="h-7 px-2"
                            onClick={() => openEditBook(book)}
                          >
                            <Pencil size={11} />
                          </Button>
                          <Button
                            data-ocid={`admin.zubeen.books.delete.${i + 1}.button`}
                            size="sm"
                            variant="destructive"
                            className="h-7 px-2"
                            onClick={() => handleDeleteBook(book.id)}
                          >
                            <Trash2 size={11} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Book Dialog */}
          <Dialog open={bookDialogOpen} onOpenChange={setBookDialogOpen}>
            <DialogContent
              className="max-w-lg max-h-[90vh] overflow-y-auto"
              data-ocid="admin.zubeen.books.dialog"
            >
              <DialogHeader>
                <DialogTitle>
                  {editingBook ? "Edit Book" : "Add Zubeen Book"}
                </DialogTitle>
              </DialogHeader>
              <div className="grid gap-3 py-2">
                <div>
                  <Label htmlFor="zb-title" className="text-xs">
                    Title *
                  </Label>
                  <Input
                    data-ocid="admin.zubeen.books.title.input"
                    id="zb-title"
                    value={bookForm.title}
                    onChange={(e) =>
                      setBookForm((f) => ({ ...f, title: e.target.value }))
                    }
                    placeholder="Zubeen Garg: The Golden Voice"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="zb-author" className="text-xs">
                    Author
                  </Label>
                  <Input
                    data-ocid="admin.zubeen.books.author.input"
                    id="zb-author"
                    value={bookForm.author}
                    onChange={(e) =>
                      setBookForm((f) => ({ ...f, author: e.target.value }))
                    }
                    placeholder="Author name"
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="zb-buyprice" className="text-xs">
                      Buy Price
                    </Label>
                    <Input
                      data-ocid="admin.zubeen.books.buyprice.input"
                      id="zb-buyprice"
                      value={bookForm.priceBuy}
                      onChange={(e) =>
                        setBookForm((f) => ({ ...f, priceBuy: e.target.value }))
                      }
                      placeholder="₹350"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="zb-rentprice" className="text-xs">
                      Rent Price
                    </Label>
                    <Input
                      data-ocid="admin.zubeen.books.rentprice.input"
                      id="zb-rentprice"
                      value={bookForm.priceRent}
                      onChange={(e) =>
                        setBookForm((f) => ({
                          ...f,
                          priceRent: e.target.value,
                        }))
                      }
                      placeholder="₹50/month"
                      className="mt-1"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="zb-buylink" className="text-xs">
                    Buy Link (URL)
                  </Label>
                  <Input
                    data-ocid="admin.zubeen.books.buylink.input"
                    id="zb-buylink"
                    value={bookForm.buyLink}
                    onChange={(e) =>
                      setBookForm((f) => ({ ...f, buyLink: e.target.value }))
                    }
                    placeholder="https://amazon.in/..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="zb-rentlink" className="text-xs">
                    Rent Link (URL)
                  </Label>
                  <Input
                    data-ocid="admin.zubeen.books.rentlink.input"
                    id="zb-rentlink"
                    value={bookForm.rentLink}
                    onChange={(e) =>
                      setBookForm((f) => ({ ...f, rentLink: e.target.value }))
                    }
                    placeholder="https://amazon.in/kindle/..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="zb-cover" className="text-xs">
                    Cover Image URL
                  </Label>
                  <Input
                    data-ocid="admin.zubeen.books.cover.input"
                    id="zb-cover"
                    value={bookForm.coverImageUrl}
                    onChange={(e) =>
                      setBookForm((f) => ({
                        ...f,
                        coverImageUrl: e.target.value,
                      }))
                    }
                    placeholder="https://example.com/cover.jpg"
                    className="mt-1"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setBookDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  data-ocid="admin.zubeen.books.submit.button"
                  onClick={handleSaveBook}
                  style={{ background: "#10B981", color: "#fff" }}
                >
                  <Save size={13} className="mr-1" />
                  {editingBook ? "Update Book" : "Add Book"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      )}

      {/* Photos Sub-tab */}
      {subTab === "photos" && (
        <div>
          <div className="mb-4">
            <h4 className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
              Photo Gallery Management
            </h4>
            <p className="text-xs" style={{ color: "#8BA5BB" }}>
              Photos shown in Zubeen Culture Factory gallery. Paste image URLs.
            </p>
          </div>

          {/* Add photo form */}
          <div
            className="rounded-xl p-4 mb-5"
            style={{ background: "#F7F9FC", border: "1px solid #E6ECF2" }}
          >
            <p className="text-xs font-bold mb-3" style={{ color: "#5B6776" }}>
              ➕ Add New Photo
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div>
                <Label htmlFor="zp-url" className="text-xs">
                  Image URL *
                </Label>
                <Input
                  data-ocid="admin.zubeen.photos.url.input"
                  id="zp-url"
                  value={newPhotoUrl}
                  onChange={(e) => setNewPhotoUrl(e.target.value)}
                  placeholder="https://example.com/zubeen.jpg"
                  className="mt-1 text-sm"
                />
              </div>
              <div>
                <Label htmlFor="zp-caption" className="text-xs">
                  Caption (optional)
                </Label>
                <Input
                  data-ocid="admin.zubeen.photos.caption.input"
                  id="zp-caption"
                  value={newPhotoCaption}
                  onChange={(e) => setNewPhotoCaption(e.target.value)}
                  placeholder="e.g. Performing at Bihu Festival"
                  className="mt-1 text-sm"
                />
              </div>
            </div>
            <Button
              data-ocid="admin.zubeen.photos.add.button"
              size="sm"
              onClick={handleAddPhoto}
              style={{ background: "#6366F1", color: "#fff" }}
              className="gap-1.5"
            >
              <Plus size={13} /> Add Photo
            </Button>
          </div>

          {/* Photos grid */}
          {photos.length === 0 ? (
            <div
              data-ocid="admin.zubeen.photos.empty_state"
              className="text-center py-12 rounded-xl"
              style={{ background: "#F7F9FC", border: "1px dashed #E6ECF2" }}
            >
              <p style={{ color: "#8BA5BB" }}>
                No photos yet. Add a photo URL above.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {photos.map((photo, i) => (
                <div
                  key={photo.id}
                  data-ocid={`admin.zubeen.photos.card.${i + 1}`}
                  className="rounded-xl overflow-hidden border relative group"
                  style={{ borderColor: "#E6ECF2" }}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={photo.url}
                      alt={photo.caption || `Photo ${i + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://placehold.co/200x200/F7F9FC/8BA5BB?text=📷";
                      }}
                    />
                  </div>
                  {photo.caption && (
                    <div className="px-2 py-1.5">
                      <p
                        className="text-[10px] truncate"
                        style={{ color: "#5B6776" }}
                      >
                        {photo.caption}
                      </p>
                    </div>
                  )}
                  <button
                    type="button"
                    data-ocid={`admin.zubeen.photos.delete.${i + 1}.button`}
                    onClick={() => handleDeletePhoto(photo.id)}
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "rgba(239,68,68,0.9)" }}
                    aria-label="Delete photo"
                  >
                    <Trash2 size={11} className="text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Achievements Sub-tab */}
      {subTab === "achievements" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-sm" style={{ color: "#0B1F2E" }}>
                Prizes &amp; Achievements
              </h4>
              <p className="text-xs" style={{ color: "#8BA5BB" }}>
                Zubeen's Bollywood &amp; Regional awards, prize-winning moments
              </p>
            </div>
            <Button
              data-ocid="admin.zubeen.achievements.add.button"
              size="sm"
              onClick={openAddAch}
              className="gap-1.5"
              style={{ background: "#D4AF37", color: "#0B1F2E" }}
            >
              <Plus size={13} /> Add Achievement
            </Button>
          </div>

          {achievements.length === 0 ? (
            <div
              data-ocid="admin.zubeen.achievements.empty_state"
              className="text-center py-12 rounded-xl"
              style={{ background: "#F7F9FC", border: "1px dashed #E6ECF2" }}
            >
              <p style={{ color: "#8BA5BB" }}>
                No achievements yet. Add one above.
              </p>
            </div>
          ) : (
            <div
              className="rounded-xl overflow-hidden border"
              style={{ borderColor: "#E6ECF2" }}
            >
              <Table data-ocid="admin.zubeen.achievements.table">
                <TableHeader>
                  <TableRow style={{ background: "#F7F9FC" }}>
                    <TableHead className="text-xs">Title</TableHead>
                    <TableHead className="text-xs">Category</TableHead>
                    <TableHead className="text-xs">Year</TableHead>
                    <TableHead className="text-xs">Description</TableHead>
                    <TableHead className="text-xs text-right">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {achievements.map((ach, i) => (
                    <TableRow
                      key={ach.id}
                      data-ocid={`admin.zubeen.achievements.row.${i + 1}`}
                    >
                      <TableCell className="font-medium text-sm max-w-[140px]">
                        <div className="truncate">{ach.title}</div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className="text-xs"
                          style={{
                            background:
                              ach.category === "Award"
                                ? "rgba(212,175,55,0.12)"
                                : ach.category === "Bollywood"
                                  ? "rgba(236,72,153,0.12)"
                                  : ach.category === "Regional"
                                    ? "rgba(34,197,94,0.12)"
                                    : "rgba(148,163,184,0.12)",
                            color:
                              ach.category === "Award"
                                ? "#B45309"
                                : ach.category === "Bollywood"
                                  ? "#DB2777"
                                  : ach.category === "Regional"
                                    ? "#16A34A"
                                    : "#475569",
                            border: "none",
                          }}
                        >
                          {ach.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs">{ach.year}</TableCell>
                      <TableCell
                        className="text-xs max-w-[180px] truncate"
                        style={{ color: "#5B6776" }}
                      >
                        {ach.description}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button
                            data-ocid={`admin.zubeen.achievements.edit.${i + 1}.button`}
                            size="sm"
                            variant="outline"
                            className="h-7 px-2"
                            onClick={() => openEditAch(ach)}
                          >
                            <Pencil size={11} />
                          </Button>
                          <Button
                            data-ocid={`admin.zubeen.achievements.delete.${i + 1}.button`}
                            size="sm"
                            variant="destructive"
                            className="h-7 px-2"
                            onClick={() => handleDeleteAch(ach.id)}
                          >
                            <Trash2 size={11} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Achievement Dialog */}
          <Dialog open={achDialogOpen} onOpenChange={setAchDialogOpen}>
            <DialogContent
              className="max-w-lg max-h-[90vh] overflow-y-auto"
              data-ocid="admin.zubeen.achievements.dialog"
            >
              <DialogHeader>
                <DialogTitle>
                  {editingAch ? "Edit Achievement" : "Add Achievement"}
                </DialogTitle>
              </DialogHeader>
              <div className="grid gap-3 py-2">
                <div>
                  <Label htmlFor="za-title" className="text-xs">
                    Title *
                  </Label>
                  <Input
                    data-ocid="admin.zubeen.achievements.title.input"
                    id="za-title"
                    value={achForm.title}
                    onChange={(e) =>
                      setAchForm((f) => ({ ...f, title: e.target.value }))
                    }
                    placeholder="National Film Award Nomination"
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Category</Label>
                    <Select
                      value={achForm.category}
                      onValueChange={(v) =>
                        setAchForm((f) => ({
                          ...f,
                          category: v as ZubeenAchievement["category"],
                        }))
                      }
                    >
                      <SelectTrigger
                        data-ocid="admin.zubeen.achievements.category.select"
                        className="mt-1"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Award">Award</SelectItem>
                        <SelectItem value="Bollywood">Bollywood</SelectItem>
                        <SelectItem value="Regional">Regional</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="za-year" className="text-xs">
                      Year
                    </Label>
                    <Input
                      data-ocid="admin.zubeen.achievements.year.input"
                      id="za-year"
                      value={achForm.year}
                      onChange={(e) =>
                        setAchForm((f) => ({ ...f, year: e.target.value }))
                      }
                      placeholder="2024"
                      className="mt-1"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="za-desc" className="text-xs">
                    Description
                  </Label>
                  <Textarea
                    data-ocid="admin.zubeen.achievements.desc.textarea"
                    id="za-desc"
                    value={achForm.description}
                    onChange={(e) =>
                      setAchForm((f) => ({
                        ...f,
                        description: e.target.value,
                      }))
                    }
                    rows={3}
                    placeholder="Brief description of this achievement..."
                    className="mt-1 text-xs"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setAchDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  data-ocid="admin.zubeen.achievements.submit.button"
                  onClick={handleSaveAch}
                  style={{ background: "#D4AF37", color: "#0B1F2E" }}
                >
                  <Save size={13} className="mr-1" />
                  {editingAch ? "Update" : "Add Achievement"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </div>
  );
}

type TabId =
  | "dashboard"
  | "products"
  | "jobs"
  | "documents"
  | "songs"
  | "movies"
  | "zubeencontent"
  | "settings"
  | "footer"
  | "theme"
  | "authcerts"
  | "orders"
  | "appsettings"
  | "promocodes"
  | "contactpage"
  | "contactmsgs"
  | "users"
  | "billhub";

const NAV_ITEMS: {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "songs", label: "Songs", icon: Music2 },
  { id: "movies", label: "Movies", icon: Clapperboard },
  { id: "zubeencontent", label: "🎵 Zubeen Content", icon: Music2 },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "settings", label: "Site Settings", icon: Settings },
  { id: "footer", label: "Footer Settings", icon: Globe },
  { id: "theme", label: "Theme Settings", icon: Palette },
  { id: "authcerts", label: "Auth Certs", icon: Shield },
  { id: "appsettings", label: "App Settings", icon: Key },
  { id: "promocodes", label: "Promo Codes", icon: Tag },
  { id: "contactpage", label: "Contact Page", icon: Phone },
  { id: "contactmsgs", label: "Messages", icon: MessageSquare },
  { id: "users", label: "👥 Users", icon: Users },
  { id: "billhub", label: "💳 Bill Hub", icon: CreditCard },
];

// ---- Main Admin Panel ----
export default function AdminPanel() {
  const [isAuthed, setIsAuthed] = useState(
    () => localStorage.getItem(AUTH_KEY) === "true",
  );
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY);
    setIsAuthed(false);
  };

  if (!isAuthed) {
    return <AdminLoginGate onSuccess={() => setIsAuthed(true)} />;
  }

  return (
    <div className="min-h-screen flex" style={{ background: "#F0F4F8" }}>
      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex flex-col w-60 flex-shrink-0 h-screen sticky top-0"
        style={{ background: "#0B1F2E" }}
      >
        {/* Logo */}
        <div
          className="px-5 py-5 border-b"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, #1FB6B2, #14B8A6)",
              }}
            >
              <Shield size={17} className="text-white" />
            </div>
            <div>
              <div className="font-bold text-sm" style={{ color: "#E2EBF5" }}>
                NextGen IT Hub
              </div>
              <div className="text-xs" style={{ color: "#4A6B85" }}>
                Admin Panel
              </div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              data-ocid={`admin.nav.${item.id}.button`}
              onClick={() => setActiveTab(item.id)}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-all text-sm"
              style={{
                background:
                  activeTab === item.id
                    ? "rgba(31,182,178,0.15)"
                    : "transparent",
                color:
                  activeTab === item.id
                    ? "#1FB6B2"
                    : item.id === "songs"
                      ? "#D4AF37"
                      : "#C7D2E0",
                fontWeight: activeTab === item.id ? "600" : "400",
              }}
            >
              <item.icon size={16} />
              {item.label}
              {activeTab === item.id && (
                <div
                  className="ml-auto w-1.5 h-1.5 rounded-full"
                  style={{
                    background: item.id === "songs" ? "#D4AF37" : "#1FB6B2",
                  }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div
          className="px-3 py-4 border-t"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <button
            type="button"
            data-ocid="admin.logout.button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-all hover:bg-red-500/10"
            style={{ color: "#8BA5BB" }}
          >
            <LogOut size={15} /> Logout
          </button>
          <button
            type="button"
            onClick={() => window.location.assign("/")}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs mt-1 transition-all hover:bg-white/5"
            style={{ color: "#4A6B85" }}
          >
            ← Back to Website
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div
        className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-14"
        style={{
          background: "#0B1F2E",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #1FB6B2, #14B8A6)" }}
          >
            <Shield size={14} className="text-white" />
          </div>
          <span className="font-bold text-sm" style={{ color: "#E2EBF5" }}>
            Admin Panel
          </span>
        </div>
        <button
          type="button"
          data-ocid="admin.mobile.menu.button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-8 h-8 flex items-center justify-center rounded-lg"
          style={{ color: "#C7D2E0", background: "rgba(255,255,255,0.05)" }}
        >
          <User size={15} />
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed top-14 left-0 right-0 z-40 p-2"
          style={{
            background: "#0B1F2E",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-sm mb-0.5"
              style={{
                background:
                  activeTab === item.id
                    ? "rgba(31,182,178,0.15)"
                    : "transparent",
                color: activeTab === item.id ? "#1FB6B2" : "#C7D2E0",
              }}
            >
              <item.icon size={15} /> {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-red-400 mt-1"
          >
            <LogOut size={15} /> Logout
          </button>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 min-w-0 p-4 md:p-8 mt-14 md:mt-0">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <span className="text-xs" style={{ color: "#8BA5BB" }}>
              Admin
            </span>
            <span className="text-xs" style={{ color: "#C7D2E0" }}>
              /
            </span>
            <span className="text-xs font-medium" style={{ color: "#0B1F2E" }}>
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </span>
          </div>

          <div
            className="bg-white rounded-2xl p-6 shadow-sm"
            style={{ border: "1px solid #E6ECF2" }}
          >
            {activeTab === "dashboard" && (
              <DashboardTab onNavigate={(tab) => setActiveTab(tab as TabId)} />
            )}
            {activeTab === "products" && <ProductsTab />}
            {activeTab === "jobs" && <JobsTab />}
            {activeTab === "documents" && <DocumentsTab />}
            {activeTab === "songs" && <SongsTab />}
            {activeTab === "movies" && <MoviesTab />}
            {activeTab === "zubeencontent" && <ZubeenContentTab />}
            {activeTab === "orders" && <OrdersTab />}
            {activeTab === "settings" && <SiteSettingsTab />}
            {activeTab === "footer" && <FooterSettingsTab />}
            {activeTab === "theme" && <ThemeSettingsTab />}
            {activeTab === "authcerts" && <AuthCertsTab />}
            {activeTab === "appsettings" && <AppSettingsTab />}
            {activeTab === "promocodes" && <PromoCodesTab />}
            {activeTab === "contactpage" && <ContactPageTab />}
            {activeTab === "contactmsgs" && <ContactSubmissionsTab />}
            {activeTab === "users" && <UsersTab />}
            {activeTab === "billhub" && <BillHubTab />}
          </div>
        </div>
      </main>
    </div>
  );
}
