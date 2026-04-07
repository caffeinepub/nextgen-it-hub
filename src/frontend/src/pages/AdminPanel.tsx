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
  CreditCard,
  Eye,
  FileText,
  Globe,
  Key,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Music2,
  Package,
  Palette,
  Pencil,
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
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  DocumentCategory,
  JobSector,
  ProductCategory,
  SongLanguage,
  SongStyle,
} from "../backend";
import type {
  DocumentCard,
  Job,
  Product,
  SiteSettings,
  Song,
} from "../backend";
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
import { formatDeadlineRelative, formatRupees } from "../utils/formatters";
import type { AppSettings, Order, PromoCode } from "../utils/localData";
import { OrderStatus } from "../utils/localData";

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

  const nowNs = BigInt(Date.now()) * 1_000_000n;

  const openAdd = () => {
    setEditingJob(null);
    setForm(DEFAULT_JOB);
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
      if (editingJob) {
        await updateJob.mutateAsync(job);
        toast.success("Job updated!");
      } else {
        await addJob.mutateAsync(job);
        toast.success("Job added!");
      }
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

// ---- Document Form ----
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

  const openAdd = () => {
    setEditingSong(null);
    setForm(DEFAULT_SONG);
    setModalOpen(true);
  };

  const openEdit = (s: Song) => {
    setEditingSong(s);
    setForm({
      title: s.title,
      album: s.album,
      movie: s.movie,
      year: s.year.toString(),
      style: s.style,
      language: s.language,
      youtubeId: s.youtubeId,
      duration: s.duration,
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
        toast.success("Song updated!");
      } else {
        await addSong.mutateAsync(song);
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
                    {Object.values(SongStyle).map((s) => (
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
                    {Object.values(SongLanguage).map((l) => (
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

type TabId =
  | "dashboard"
  | "products"
  | "jobs"
  | "documents"
  | "songs"
  | "settings"
  | "footer"
  | "theme"
  | "authcerts"
  | "orders"
  | "appsettings"
  | "promocodes";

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
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "settings", label: "Site Settings", icon: Settings },
  { id: "footer", label: "Footer Settings", icon: Globe },
  { id: "theme", label: "Theme Settings", icon: Palette },
  { id: "authcerts", label: "Auth Certs", icon: Shield },
  { id: "appsettings", label: "App Settings", icon: Key },
  { id: "promocodes", label: "Promo Codes", icon: Tag },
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
            {activeTab === "orders" && <OrdersTab />}
            {activeTab === "settings" && <SiteSettingsTab />}
            {activeTab === "footer" && <FooterSettingsTab />}
            {activeTab === "theme" && <ThemeSettingsTab />}
            {activeTab === "authcerts" && <AuthCertsTab />}
            {activeTab === "appsettings" && <AppSettingsTab />}
            {activeTab === "promocodes" && <PromoCodesTab />}
          </div>
        </div>
      </main>
    </div>
  );
}
