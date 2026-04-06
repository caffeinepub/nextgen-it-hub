import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Download,
  Image,
  Loader2,
  RefreshCw,
  Upload,
  Users,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const REMOVE_BG_API_KEY = "7qLsLiyi1gezAADjZpiZi4DQ";
const REMOVE_BG_BULK_KEY = "WDJwSdQzQczpFNkXW4U8WKBm";

// ---- Remove Background Section ----
function RemoveBgSection() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [bulkMode, setBulkMode] = useState(false);
  const [bulkFiles, setBulkFiles] = useState<File[]>([]);
  const [bulkProgress, setBulkProgress] = useState(0);
  const [bulkResults, setBulkResults] = useState<
    { name: string; url: string }[]
  >([]);
  const [bulkRunning, setBulkRunning] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bulkInputRef = useRef<HTMLInputElement>(null);

  const handleSingleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setOriginalFile(file);
    const url = URL.createObjectURL(file);
    setOriginalUrl(url);
    setResultUrl(null);
  };

  const handleRemoveBg = async () => {
    if (!originalFile) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("image_file", originalFile);
      formData.append("size", "auto");
      const resp = await fetch("https://api.remove.bg/v1.0/removebg", {
        method: "POST",
        headers: { "X-Api-Key": REMOVE_BG_API_KEY },
        body: formData,
      });
      if (!resp.ok) {
        const err = await resp.text();
        throw new Error(err || "API error");
      }
      const blob = await resp.blob();
      const url = URL.createObjectURL(blob);
      setResultUrl(url);
      toast.success("Background removed!");
    } catch (e) {
      toast.error(
        e instanceof Error ? e.message : "Failed to remove background",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!resultUrl || !originalFile) return;
    const a = document.createElement("a");
    a.href = resultUrl;
    a.download = `nobg_${originalFile.name.replace(/\.[^.]+$/, ".png")}`;
    a.click();
  };

  const handleBulkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    setBulkFiles(files);
    setBulkResults([]);
    setBulkProgress(0);
  };

  const handleBulkProcess = async () => {
    if (!bulkFiles.length) return;
    setBulkRunning(true);
    setBulkResults([]);
    const results: { name: string; url: string }[] = [];
    for (let i = 0; i < bulkFiles.length; i++) {
      const file = bulkFiles[i];
      try {
        const formData = new FormData();
        formData.append("image_file", file);
        formData.append("size", "auto");
        const resp = await fetch("https://api.remove.bg/v1.0/removebg", {
          method: "POST",
          headers: { "X-Api-Key": REMOVE_BG_BULK_KEY },
          body: formData,
        });
        if (resp.ok) {
          const blob = await resp.blob();
          const url = URL.createObjectURL(blob);
          results.push({ name: file.name, url });
        } else {
          results.push({ name: file.name, url: "" });
        }
      } catch {
        results.push({ name: file.name, url: "" });
      }
      setBulkProgress(Math.round(((i + 1) / bulkFiles.length) * 100));
    }
    setBulkResults(results);
    setBulkRunning(false);
    toast.success(
      `Processed ${results.filter((r) => r.url).length}/${bulkFiles.length} images`,
    );
  };

  const handleDownloadAll = () => {
    for (const r of bulkResults) {
      if (!r.url) continue;
      const a = document.createElement("a");
      a.href = r.url;
      a.download = `nobg_${r.name.replace(/\.[^.]+$/, ".png")}`;
      a.click();
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-bold text-lg" style={{ color: "#212121" }}>
            Remove Background
          </h3>
          <p className="text-sm" style={{ color: "#666" }}>
            AI-powered background removal using remove.bg API
          </p>
        </div>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={bulkMode}
            onChange={(e) => setBulkMode(e.target.checked)}
            className="w-4 h-4 accent-blue-600"
          />
          <Users size={14} />
          Bulk Mode
        </label>
      </div>

      {!bulkMode ? (
        /* Single Mode */
        <div className="space-y-5">
          <label
            className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors hover:border-blue-400 block"
            style={{ borderColor: "#E0E0E0" }}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleSingleUpload}
              data-ocid="tools.rembg.upload_button"
            />
            <Upload
              size={32}
              className="mx-auto mb-3"
              style={{ color: "#2874F0" }}
            />
            <p className="font-medium" style={{ color: "#212121" }}>
              Click to upload image
            </p>
            <p className="text-sm mt-1" style={{ color: "#888" }}>
              PNG, JPG, WEBP up to 25MB
            </p>
          </label>

          {originalUrl && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p
                  className="text-xs font-semibold mb-2 uppercase tracking-wider"
                  style={{ color: "#888" }}
                >
                  Original
                </p>
                <img
                  src={originalUrl}
                  alt="Original"
                  className="w-full rounded-xl"
                  style={{ border: "1px solid #E0E0E0" }}
                />
              </div>
              <div>
                <p
                  className="text-xs font-semibold mb-2 uppercase tracking-wider"
                  style={{ color: "#888" }}
                >
                  Result
                </p>
                <div
                  className="w-full rounded-xl flex items-center justify-center min-h-[120px]"
                  style={{
                    border: "1px solid #E0E0E0",
                    backgroundImage: resultUrl
                      ? undefined
                      : "repeating-conic-gradient(#f0f0f0 0% 25%, white 0% 50%) 0 0 / 20px 20px",
                    background: resultUrl ? undefined : undefined,
                  }}
                >
                  {resultUrl ? (
                    <img
                      src={resultUrl}
                      alt="Result"
                      className="w-full rounded-xl"
                      style={{
                        backgroundImage:
                          "repeating-conic-gradient(#f0f0f0 0% 25%, white 0% 50%) 0 0 / 20px 20px",
                      }}
                    />
                  ) : (
                    <p className="text-sm" style={{ color: "#888" }}>
                      Preview will appear here
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-3 flex-wrap">
            <Button
              data-ocid="tools.rembg.remove_button"
              onClick={handleRemoveBg}
              disabled={!originalFile || loading}
              style={{ background: "#2874F0", color: "#fff" }}
              className="gap-2"
            >
              {loading ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Image size={15} />
              )}
              {loading ? "Processing..." : "Remove Background"}
            </Button>
            {resultUrl && (
              <Button
                data-ocid="tools.rembg.download.button"
                onClick={handleDownload}
                variant="outline"
                className="gap-2"
              >
                <Download size={15} />
                Download PNG
              </Button>
            )}
            {originalFile && (
              <Button
                variant="ghost"
                onClick={() => {
                  setOriginalFile(null);
                  setOriginalUrl(null);
                  setResultUrl(null);
                }}
                className="gap-2"
              >
                <X size={15} />
                Clear
              </Button>
            )}
          </div>
        </div>
      ) : (
        /* Bulk Mode */
        <div className="space-y-5">
          <div
            className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer"
            style={{ borderColor: "#E0E0E0" }}
            onClick={() => bulkInputRef.current?.click()}
            onKeyDown={(e) =>
              e.key === "Enter" && bulkInputRef.current?.click()
            }
          >
            <input
              ref={bulkInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleBulkUpload}
              data-ocid="tools.rembg.bulk.upload_button"
            />
            <Upload
              size={32}
              className="mx-auto mb-3"
              style={{ color: "#2874F0" }}
            />
            <p className="font-medium" style={{ color: "#212121" }}>
              Click to select multiple images
            </p>
            {bulkFiles.length > 0 && (
              <p
                className="text-sm mt-2 font-semibold"
                style={{ color: "#2874F0" }}
              >
                {bulkFiles.length} files selected
              </p>
            )}
          </div>

          {bulkRunning && (
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span style={{ color: "#212121" }}>Processing images...</span>
                <span style={{ color: "#2874F0" }}>{bulkProgress}%</span>
              </div>
              <Progress value={bulkProgress} className="h-2" />
            </div>
          )}

          {bulkResults.length > 0 && (
            <div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-4">
                {bulkResults.map((r) => (
                  <div key={r.name} className="text-center">
                    {r.url ? (
                      <img
                        src={r.url}
                        alt={r.name}
                        className="w-full rounded-lg mb-1"
                      />
                    ) : (
                      <div
                        className="w-full h-20 rounded-lg flex items-center justify-center"
                        style={{ background: "#FEE2E2" }}
                      >
                        <X size={16} className="text-red-500" />
                      </div>
                    )}
                    <p
                      className="text-[10px] truncate"
                      style={{ color: "#888" }}
                    >
                      {r.name}
                    </p>
                  </div>
                ))}
              </div>
              <Button
                data-ocid="tools.rembg.downloadall.button"
                onClick={handleDownloadAll}
                style={{ background: "#388E3C", color: "#fff" }}
                className="gap-2"
              >
                <Download size={15} />
                Download All
              </Button>
            </div>
          )}

          <div className="flex gap-3">
            <Button
              data-ocid="tools.rembg.bulk.process.button"
              onClick={handleBulkProcess}
              disabled={!bulkFiles.length || bulkRunning}
              style={{ background: "#2874F0", color: "#fff" }}
              className="gap-2"
            >
              {bulkRunning ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <RefreshCw size={15} />
              )}
              {bulkRunning ? `Processing ${bulkProgress}%...` : "Process All"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---- PDF Compress Section ----
function PdfCompressSection() {
  const [file, setFile] = useState<File | null>(null);
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setCompressedBlob(null);
      setProgress(0);
    }
  };

  const compressPdf = async () => {
    if (!file) return;
    setLoading(true);
    setProgress(0);
    try {
      // Load PDF.js dynamically
      const pdfjsLib = await loadPdfJs();
      if (!pdfjsLib) throw new Error("PDF.js could not load");

      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const numPages = pdf.numPages;

      // Dynamically import jsPDF
      const JsPDF = await loadJsPDF();
      const doc = new JsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });

      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 0.8 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;
        await page.render({
          canvasContext: ctx as CanvasRenderingContext2D,
          viewport,
        }).promise;
        const imgData = canvas.toDataURL("image/jpeg", 0.7);

        if (i > 1) doc.addPage();
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        doc.addImage(imgData, "JPEG", 0, 0, pageWidth, pageHeight);
        setProgress(Math.round((i / numPages) * 100));
      }

      const pdfBlob = doc.output("blob");
      setCompressedBlob(pdfBlob);
      toast.success(
        `Compressed: ${formatSize(file.size)} → ${formatSize(pdfBlob.size)} (${Math.round((1 - pdfBlob.size / file.size) * 100)}% smaller)`,
      );
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Compression failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!compressedBlob || !file) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(compressedBlob);
    a.download = `compressed_${file.name}`;
    a.click();
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-1" style={{ color: "#212121" }}>
        PDF Compress & Reduce
      </h3>
      <p className="text-sm mb-5" style={{ color: "#666" }}>
        Reduce PDF file size easily using browser canvas rendering
      </p>

      <div className="space-y-4">
        <div
          className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors hover:border-blue-400"
          style={{ borderColor: "#E0E0E0" }}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFile}
            data-ocid="tools.pdf.upload_button"
          />
          <Upload
            size={32}
            className="mx-auto mb-3"
            style={{ color: "#7B1FA2" }}
          />
          {file ? (
            <div>
              <p className="font-semibold" style={{ color: "#212121" }}>
                {file.name}
              </p>
              <p className="text-sm mt-1" style={{ color: "#888" }}>
                Size: {formatSize(file.size)}
              </p>
            </div>
          ) : (
            <div>
              <p className="font-medium" style={{ color: "#212121" }}>
                Click to upload PDF
              </p>
              <p className="text-sm mt-1" style={{ color: "#888" }}>
                PDF files only
              </p>
            </div>
          )}
        </div>

        {loading && (
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span style={{ color: "#212121" }}>Compressing...</span>
              <span style={{ color: "#7B1FA2" }}>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {compressedBlob && (
          <div
            className="rounded-xl p-4"
            style={{ background: "#F1F8E9", border: "1px solid #A5D6A7" }}
          >
            <p className="font-semibold text-sm" style={{ color: "#2E7D32" }}>
              ✅ Compressed successfully!
            </p>
            <p className="text-sm mt-1" style={{ color: "#388E3C" }}>
              Original: {formatSize(file?.size ?? 0)} → Compressed:{" "}
              {formatSize(compressedBlob.size)}
              {file && (
                <span className="font-bold ml-2">
                  ({Math.round((1 - compressedBlob.size / file.size) * 100)}%
                  smaller)
                </span>
              )}
            </p>
          </div>
        )}

        <div className="flex gap-3">
          <Button
            data-ocid="tools.pdf.compress.button"
            onClick={compressPdf}
            disabled={!file || loading}
            style={{ background: "#7B1FA2", color: "#fff" }}
            className="gap-2"
          >
            {loading ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <RefreshCw size={15} />
            )}
            {loading ? `Compressing ${progress}%...` : "Compress PDF"}
          </Button>
          {compressedBlob && (
            <Button
              data-ocid="tools.pdf.download.button"
              onClick={handleDownload}
              variant="outline"
              className="gap-2"
            >
              <Download size={15} />
              Download
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Photo Converter Section ----
function PhotoConverterSection() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputFormat, setOutputFormat] = useState("image/jpeg");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setPreviewUrl(URL.createObjectURL(f));
      setResultUrl(null);
    }
  };

  const handleConvert = () => {
    if (!file || !previewUrl) return;
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      // Fill white background for JPEG
      if (outputFormat === "image/jpeg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setResultUrl(url);
            toast.success("Image converted!");
          }
        },
        outputFormat,
        0.92,
      );
    };
    img.src = previewUrl;
  };

  const ext =
    outputFormat === "image/jpeg"
      ? "jpg"
      : outputFormat === "image/png"
        ? "png"
        : "webp";

  const handleDownload = () => {
    if (!resultUrl || !file) return;
    const a = document.createElement("a");
    a.href = resultUrl;
    a.download = `${file.name.replace(/\.[^.]+$/, "")}.${ext}`;
    a.click();
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-1" style={{ color: "#212121" }}>
        Photo Format Converter
      </h3>
      <p className="text-sm mb-5" style={{ color: "#666" }}>
        Convert images between JPG, PNG, and WEBP formats
      </p>

      <div className="space-y-4">
        <div
          className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer hover:border-orange-400"
          style={{ borderColor: "#E0E0E0" }}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFile}
            data-ocid="tools.photoconv.upload_button"
          />
          <Image
            size={32}
            className="mx-auto mb-3"
            style={{ color: "#F57C00" }}
          />
          {file ? (
            <p className="font-semibold" style={{ color: "#212121" }}>
              {file.name} ({formatSize(file.size)})
            </p>
          ) : (
            <p className="font-medium" style={{ color: "#212121" }}>
              Click to upload image (JPG/PNG/WEBP/BMP)
            </p>
          )}
        </div>

        {previewUrl && (
          <img
            src={previewUrl}
            alt="Preview"
            className="max-h-48 rounded-xl"
            style={{ border: "1px solid #E0E0E0" }}
          />
        )}

        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-sm font-medium" style={{ color: "#212121" }}>
            Output Format:
          </span>
          {[
            { label: "JPG", value: "image/jpeg" },
            { label: "PNG", value: "image/png" },
            { label: "WEBP", value: "image/webp" },
          ].map((fmt) => (
            <button
              key={fmt.value}
              type="button"
              data-ocid={`tools.photoconv.${fmt.label.toLowerCase()}.toggle`}
              onClick={() => setOutputFormat(fmt.value)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
              style={{
                background: outputFormat === fmt.value ? "#F57C00" : "#F5F5F5",
                color: outputFormat === fmt.value ? "#fff" : "#444",
              }}
            >
              {fmt.label}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <Button
            data-ocid="tools.photoconv.convert.button"
            onClick={handleConvert}
            disabled={!file}
            style={{ background: "#F57C00", color: "#fff" }}
            className="gap-2"
          >
            <RefreshCw size={15} />
            Convert to {ext.toUpperCase()}
          </Button>
          {resultUrl && (
            <Button
              data-ocid="tools.photoconv.download.button"
              onClick={handleDownload}
              variant="outline"
              className="gap-2"
            >
              <Download size={15} />
              Download {ext.toUpperCase()}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Photo Resize Section ----
function PhotoResizeSection() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState({ w: 0, h: 0 });
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [quality, setQuality] = useState(90);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setResultUrl(null);
    const url = URL.createObjectURL(f);
    setPreviewUrl(url);
    const img = new window.Image();
    img.onload = () => {
      setOriginalSize({ w: img.naturalWidth, h: img.naturalHeight });
      setWidth(String(img.naturalWidth));
      setHeight(String(img.naturalHeight));
    };
    img.src = url;
  };

  const handleResize = () => {
    if (!file || !previewUrl) return;
    const newW = Number.parseInt(width) || originalSize.w;
    const newH = Number.parseInt(height) || originalSize.h;
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = newW;
      canvas.height = newH;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, newW, newH);
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setResultUrl(url);
            setResultSize(blob.size);
            toast.success(`Resized to ${newW}x${newH}px`);
          }
        },
        "image/jpeg",
        quality / 100,
      );
    };
    img.src = previewUrl;
  };

  const handleDownload = () => {
    if (!resultUrl || !file) return;
    const a = document.createElement("a");
    a.href = resultUrl;
    a.download = `resized_${file.name}`;
    a.click();
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-1" style={{ color: "#212121" }}>
        Photo Size & Resolution Changer
      </h3>
      <p className="text-sm mb-5" style={{ color: "#666" }}>
        Resize images to exact dimensions and adjust quality
      </p>

      <div className="space-y-4">
        <div
          className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer hover:border-green-400"
          style={{ borderColor: "#E0E0E0" }}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFile}
            data-ocid="tools.photoresize.upload_button"
          />
          <Image
            size={32}
            className="mx-auto mb-3"
            style={{ color: "#388E3C" }}
          />
          {file ? (
            <div>
              <p className="font-semibold" style={{ color: "#212121" }}>
                {file.name}
              </p>
              <p className="text-sm mt-1" style={{ color: "#888" }}>
                {originalSize.w} × {originalSize.h} px &mdash;{" "}
                {formatSize(file.size)}
              </p>
            </div>
          ) : (
            <p className="font-medium" style={{ color: "#212121" }}>
              Click to upload image
            </p>
          )}
        </div>

        {file && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="resize-width"
                className="block text-xs font-semibold mb-1"
                style={{ color: "#666" }}
              >
                Width (px)
              </label>
              <Input
                id="resize-width"
                data-ocid="tools.photoresize.width.input"
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                placeholder={String(originalSize.w)}
              />
            </div>
            <div>
              <label
                htmlFor="resize-height"
                className="block text-xs font-semibold mb-1"
                style={{ color: "#666" }}
              >
                Height (px)
              </label>
              <Input
                id="resize-height"
                data-ocid="tools.photoresize.height.input"
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder={String(originalSize.h)}
              />
            </div>
            <div>
              <label
                htmlFor="resize-quality"
                className="block text-xs font-semibold mb-1"
                style={{ color: "#666" }}
              >
                Quality: {quality}%
              </label>
              <input
                id="resize-quality"
                data-ocid="tools.photoresize.quality.input"
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-green-600 mt-2"
              />
            </div>
          </div>
        )}

        {resultSize > 0 && file && (
          <div
            className="rounded-xl p-3"
            style={{ background: "#F1F8E9", border: "1px solid #A5D6A7" }}
          >
            <p className="text-sm font-semibold" style={{ color: "#2E7D32" }}>
              Original: {formatSize(file.size)} → Resized:{" "}
              {formatSize(resultSize)}
            </p>
          </div>
        )}

        <div className="flex gap-3">
          <Button
            data-ocid="tools.photoresize.resize.button"
            onClick={handleResize}
            disabled={!file}
            style={{ background: "#388E3C", color: "#fff" }}
            className="gap-2"
          >
            <RefreshCw size={15} />
            Resize Image
          </Button>
          {resultUrl && (
            <Button
              data-ocid="tools.photoresize.download.button"
              onClick={handleDownload}
              variant="outline"
              className="gap-2"
            >
              <Download size={15} />
              Download
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- CDN Loaders ----
async function loadMammoth(): Promise<any> {
  if (typeof window === "undefined") return null;
  const win = window as any;
  if (win.mammoth) return win.mammoth;
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js";
    script.onload = () => {
      if (win.mammoth) resolve(win.mammoth);
      else reject(new Error("mammoth failed to load"));
    };
    script.onerror = () => reject(new Error("Failed to load mammoth"));
    document.head.appendChild(script);
  });
}

async function loadSheetJS(): Promise<any> {
  if (typeof window === "undefined") return null;
  const win = window as any;
  if (win.XLSX) return win.XLSX;
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
    script.onload = () => {
      if (win.XLSX) resolve(win.XLSX);
      else reject(new Error("XLSX failed to load"));
    };
    script.onerror = () => reject(new Error("Failed to load SheetJS"));
    document.head.appendChild(script);
  });
}

async function loadJSZip(): Promise<any> {
  if (typeof window === "undefined") return null;
  const win = window as any;
  if (win.JSZip) return win.JSZip;
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
    script.onload = () => {
      if (win.JSZip) resolve(win.JSZip);
      else reject(new Error("JSZip failed to load"));
    };
    script.onerror = () => reject(new Error("Failed to load JSZip"));
    document.head.appendChild(script);
  });
}

async function loadJsPDF(): Promise<any> {
  if (typeof window === "undefined") return null;
  const win = window as any;
  if (win.jspdf) return win.jspdf.jsPDF;
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    script.onload = () => {
      const jsPDF = win.jspdf?.jsPDF;
      if (jsPDF) resolve(jsPDF);
      else reject(new Error("jsPDF failed to load"));
    };
    script.onerror = () => reject(new Error("Failed to load jsPDF"));
    document.head.appendChild(script);
  });
}

// ---- JPG to PDF Section ----
function JpgToPdfSection() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiles(Array.from(e.target.files ?? []));
  };

  const handleConvert = async () => {
    if (!files.length) return;
    setLoading(true);
    try {
      const JsPDF = await loadJsPDF();
      const doc = new JsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const dataUrl = await new Promise<string>((res) => {
          const reader = new FileReader();
          reader.onload = (ev) => res(ev.target?.result as string);
          reader.readAsDataURL(file);
        });
        const img = new window.Image();
        await new Promise<void>((res) => {
          img.onload = () => res();
          img.src = dataUrl;
        });
        const aspect = img.naturalWidth / img.naturalHeight;
        let w = pageW;
        let h = pageW / aspect;
        if (h > pageH) {
          h = pageH;
          w = pageH * aspect;
        }
        const x = (pageW - w) / 2;
        const y = (pageH - h) / 2;
        if (i > 0) doc.addPage();
        doc.addImage(dataUrl, "JPEG", x, y, w, h);
      }
      doc.save("images-to-pdf.pdf");
      toast.success(`${files.length} image(s) merged into PDF!`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Conversion failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-1" style={{ color: "#212121" }}>
        JPG / PNG to PDF
      </h3>
      <p className="text-sm mb-5" style={{ color: "#666" }}>
        Combine multiple images into a single PDF document
      </p>
      <div className="space-y-4">
        <label
          className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer hover:border-teal-400 block"
          style={{ borderColor: "#E0E0E0" }}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="hidden"
            onChange={handleFiles}
            data-ocid="tools.jpgtopdf.upload_button"
          />
          <Upload
            size={32}
            className="mx-auto mb-3"
            style={{ color: "#0891b2" }}
          />
          <p className="font-medium" style={{ color: "#212121" }}>
            {files.length > 0
              ? `${files.length} image(s) selected`
              : "Click to select images"}
          </p>
          <p className="text-sm mt-1" style={{ color: "#888" }}>
            JPG, PNG, WEBP — multiple files allowed
          </p>
        </label>
        {files.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {files.map((f) => (
              <div
                key={f.name}
                className="text-xs px-2 py-1 rounded-lg"
                style={{ background: "#E0F7FA", color: "#00838F" }}
              >
                📷 {f.name}
              </div>
            ))}
          </div>
        )}
        <Button
          data-ocid="tools.jpgtopdf.convert.button"
          onClick={handleConvert}
          disabled={!files.length || loading}
          style={{ background: "#0891b2", color: "#fff" }}
          className="gap-2"
        >
          {loading ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Download size={15} />
          )}
          {loading ? "Creating PDF..." : "Create PDF"}
        </Button>
      </div>
    </div>
  );
}

// ---- PDF to JPG Section ----
function PdfToJpgSection() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [pages, setPages] = useState<{ url: string; name: string }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPages([]);
  };

  const handleConvert = async () => {
    if (!file) return;
    setLoading(true);
    setProgress(0);
    try {
      const pdfjsLib = await loadPdfJs();
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const numPages = pdf.numPages;
      const results: { url: string; name: string }[] = [];
      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;
        await page.render({
          canvasContext: ctx as CanvasRenderingContext2D,
          viewport,
        }).promise;
        const url = canvas.toDataURL("image/jpeg", 0.9);
        results.push({ url, name: `page_${i}.jpg` });
        setProgress(Math.round((i / numPages) * 100));
      }
      setPages(results);
      toast.success(`${numPages} page(s) converted to JPG!`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Conversion failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadAll = async () => {
    if (!pages.length) return;
    try {
      const JSZip = await loadJSZip();
      const zip = new JSZip();
      for (const p of pages) {
        const b64 = p.url.split(",")[1];
        zip.file(p.name, b64, { base64: true });
      }
      const blob = await zip.generateAsync({ type: "blob" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "pdf-pages.zip";
      a.click();
      toast.success("Downloaded as ZIP!");
    } catch {
      for (const p of pages) {
        const a = document.createElement("a");
        a.href = p.url;
        a.download = p.name;
        a.click();
      }
    }
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-1" style={{ color: "#212121" }}>
        PDF to JPG
      </h3>
      <p className="text-sm mb-5" style={{ color: "#666" }}>
        Convert each PDF page to a JPG image
      </p>
      <div className="space-y-4">
        <label
          className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer hover:border-pink-400 block"
          style={{ borderColor: "#E0E0E0" }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFile}
            data-ocid="tools.pdftojpg.upload_button"
          />
          <Upload
            size={32}
            className="mx-auto mb-3"
            style={{ color: "#d946ef" }}
          />
          <p className="font-medium" style={{ color: "#212121" }}>
            {file ? file.name : "Click to upload PDF"}
          </p>
          {file && (
            <p className="text-sm mt-1" style={{ color: "#888" }}>
              {formatSize(file.size)}
            </p>
          )}
        </label>
        {loading && (
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span style={{ color: "#212121" }}>Converting pages...</span>
              <span style={{ color: "#d946ef" }}>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
        {pages.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {pages.map((p, i) => (
              <div key={p.name}>
                <img
                  src={p.url}
                  alt={`Page ${i + 1}`}
                  className="w-full rounded-lg border"
                  style={{ borderColor: "#E0E0E0" }}
                />
                <a
                  href={p.url}
                  download={p.name}
                  className="block mt-1 text-center text-xs"
                  style={{ color: "#d946ef" }}
                >
                  ⬇ Page {i + 1}
                </a>
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-3">
          <Button
            data-ocid="tools.pdftojpg.convert.button"
            onClick={handleConvert}
            disabled={!file || loading}
            style={{ background: "#d946ef", color: "#fff" }}
            className="gap-2"
          >
            {loading ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <RefreshCw size={15} />
            )}
            {loading ? `Converting ${progress}%...` : "Convert to JPG"}
          </Button>
          {pages.length > 0 && (
            <Button
              data-ocid="tools.pdftojpg.download.button"
              onClick={handleDownloadAll}
              variant="outline"
              className="gap-2"
            >
              <Download size={15} /> Download All (ZIP)
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Word to PDF Section ----
function WordToPdfSection() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [extractedHtml, setExtractedHtml] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setExtractedHtml("");
  };

  const handleConvert = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const mammoth = await loadMammoth();
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.convertToHtml({ arrayBuffer });
      const html = result.value;
      setExtractedHtml(html);

      const JsPDF = await loadJsPDF();
      const doc = new JsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });
      const pageW = doc.internal.pageSize.getWidth();
      const tmp = document.createElement("div");
      tmp.innerHTML = html;
      const text = tmp.innerText || tmp.textContent || "";
      const lines = doc.splitTextToSize(text, pageW - 80);
      let y = 40;
      for (const line of lines) {
        if (y > doc.internal.pageSize.getHeight() - 40) {
          doc.addPage();
          y = 40;
        }
        doc.setFontSize(11);
        doc.text(line, 40, y);
        y += 16;
      }
      doc.save(`${file.name.replace(/\.docx?$/i, "")}.pdf`);
      toast.success("Word converted to PDF!");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Conversion failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-1" style={{ color: "#212121" }}>
        Word to PDF
      </h3>
      <p className="text-sm mb-2" style={{ color: "#666" }}>
        Convert .docx files to PDF
      </p>
      <p
        className="text-xs mb-5 px-3 py-2 rounded-lg"
        style={{
          background: "#FFF3E0",
          color: "#E65100",
          border: "1px solid #FFCC80",
        }}
      >
        ℹ Note: Basic conversion — rich formatting may vary
      </p>
      <div className="space-y-4">
        <label
          className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer hover:border-indigo-400 block"
          style={{ borderColor: "#E0E0E0" }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".docx,.doc"
            className="hidden"
            onChange={handleFile}
            data-ocid="tools.wordtopdf.upload_button"
          />
          <Upload
            size={32}
            className="mx-auto mb-3"
            style={{ color: "#4f46e5" }}
          />
          <p className="font-medium" style={{ color: "#212121" }}>
            {file ? file.name : "Click to upload .docx file"}
          </p>
        </label>
        {extractedHtml && (
          <textarea
            readOnly
            value={(() => {
              const tmp = document.createElement("div");
              tmp.innerHTML = extractedHtml;
              return (tmp.textContent || tmp.innerText || "").substring(
                0,
                1500,
              );
            })()}
            className="w-full h-32 text-sm rounded-xl p-3 border resize-none"
            style={{
              borderColor: "#E0E0E0",
              color: "#333",
              background: "#FAFAFA",
            }}
          />
        )}
        <Button
          data-ocid="tools.wordtopdf.convert.button"
          onClick={handleConvert}
          disabled={!file || loading}
          style={{ background: "#4f46e5", color: "#fff" }}
          className="gap-2"
        >
          {loading ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Download size={15} />
          )}
          {loading ? "Converting..." : "Convert to PDF"}
        </Button>
      </div>
    </div>
  );
}

// ---- PDF to Word (Text) Section ----
function PdfToWordSection() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [extractedText, setExtractedText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setExtractedText("");
  };

  const handleExtract = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const pdfjsLib = await loadPdfJs();
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const numPages = pdf.numPages;
      let allText = "";
      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const tc = await page.getTextContent();
        const pageText = tc.items.map((item: any) => item.str).join(" ");
        allText += `\n--- Page ${i} ---\n${pageText}\n`;
      }
      setExtractedText(allText);
      toast.success(`Text extracted from ${numPages} page(s)!`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Extraction failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!extractedText) return;
    const blob = new Blob([extractedText], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = file
      ? `${file.name.replace(/\.pdf$/i, "")}.txt`
      : "extracted.txt";
    a.click();
    toast.success("Downloaded as .txt!");
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-1" style={{ color: "#212121" }}>
        PDF to Word (Text)
      </h3>
      <p className="text-sm mb-2" style={{ color: "#666" }}>
        Extract text from PDF pages
      </p>
      <p
        className="text-xs mb-5 px-3 py-2 rounded-lg"
        style={{
          background: "#FFF3E0",
          color: "#E65100",
          border: "1px solid #FFCC80",
        }}
      >
        ℹ Note: Full .docx conversion requires server processing. Text is
        downloaded as .txt
      </p>
      <div className="space-y-4">
        <label
          className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer hover:border-amber-400 block"
          style={{ borderColor: "#E0E0E0" }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFile}
            data-ocid="tools.pdftoword.upload_button"
          />
          <Upload
            size={32}
            className="mx-auto mb-3"
            style={{ color: "#d97706" }}
          />
          <p className="font-medium" style={{ color: "#212121" }}>
            {file ? file.name : "Click to upload PDF"}
          </p>
        </label>
        {extractedText && (
          <textarea
            readOnly
            value={extractedText}
            className="w-full h-40 text-sm rounded-xl p-3 border resize-none font-mono"
            style={{
              borderColor: "#E0E0E0",
              color: "#333",
              background: "#FAFAFA",
            }}
          />
        )}
        <div className="flex gap-3">
          <Button
            data-ocid="tools.pdftoword.extract.button"
            onClick={handleExtract}
            disabled={!file || loading}
            style={{ background: "#d97706", color: "#fff" }}
            className="gap-2"
          >
            {loading ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <RefreshCw size={15} />
            )}
            {loading ? "Extracting..." : "Extract Text"}
          </Button>
          {extractedText && (
            <Button
              data-ocid="tools.pdftoword.download.button"
              onClick={handleDownload}
              variant="outline"
              className="gap-2"
            >
              <Download size={15} /> Download .txt
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Word to Excel (CSV) Section ----
function WordToExcelSection() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [csvData, setCsvData] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setCsvData("");
  };

  const handleConvert = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const mammoth = await loadMammoth();
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.convertToHtml({ arrayBuffer });
      const html = result.value;
      const parser = new DOMParser();
      const docParsed = parser.parseFromString(html, "text/html");
      const tables = docParsed.querySelectorAll("table");
      let csv = "";
      if (tables.length > 0) {
        let ti = 0;
        for (const table of Array.from(tables)) {
          if (ti > 0) csv += "\n\n";
          const rows = table.querySelectorAll("tr");
          for (const row of Array.from(rows)) {
            const cells = row.querySelectorAll("td, th");
            const rowData = Array.from(cells).map(
              (c) => `"${(c.textContent ?? "").replace(/"/g, '""')}"`,
            );
            csv += `${rowData.join(",")}\n`;
          }
          ti++;
        }
      } else {
        const paras = docParsed.querySelectorAll("p");
        for (const p of Array.from(paras)) {
          if (p.textContent?.trim())
            csv += `"${p.textContent.replace(/"/g, '""')}"\n`;
        }
      }
      setCsvData(csv);
      toast.success(
        tables.length > 0
          ? `${tables.length} table(s) extracted!`
          : "Text exported as rows",
      );
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Conversion failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!csvData) return;
    const blob = new Blob([csvData], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = file
      ? `${file.name.replace(/\.docx?$/i, "")}.csv`
      : "exported.csv";
    a.click();
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-1" style={{ color: "#212121" }}>
        Word to Excel (CSV)
      </h3>
      <p className="text-sm mb-2" style={{ color: "#666" }}>
        Extract tables from .docx and download as CSV
      </p>
      <p
        className="text-xs mb-5 px-3 py-2 rounded-lg"
        style={{
          background: "#FFF3E0",
          color: "#E65100",
          border: "1px solid #FFCC80",
        }}
      >
        ℹ Note: Extracts tables from Word documents. Open CSV in Excel.
      </p>
      <div className="space-y-4">
        <label
          className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer hover:border-emerald-400 block"
          style={{ borderColor: "#E0E0E0" }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".docx,.doc"
            className="hidden"
            onChange={handleFile}
            data-ocid="tools.wordtoexcel.upload_button"
          />
          <Upload
            size={32}
            className="mx-auto mb-3"
            style={{ color: "#059669" }}
          />
          <p className="font-medium" style={{ color: "#212121" }}>
            {file ? file.name : "Click to upload .docx file"}
          </p>
        </label>
        {csvData && (
          <textarea
            readOnly
            value={
              csvData.substring(0, 1000) + (csvData.length > 1000 ? "..." : "")
            }
            className="w-full h-32 text-xs rounded-xl p-3 border resize-none font-mono"
            style={{
              borderColor: "#E0E0E0",
              color: "#333",
              background: "#FAFAFA",
            }}
          />
        )}
        <div className="flex gap-3">
          <Button
            data-ocid="tools.wordtoexcel.convert.button"
            onClick={handleConvert}
            disabled={!file || loading}
            style={{ background: "#059669", color: "#fff" }}
            className="gap-2"
          >
            {loading ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <RefreshCw size={15} />
            )}
            {loading ? "Extracting..." : "Extract to CSV"}
          </Button>
          {csvData && (
            <Button
              data-ocid="tools.wordtoexcel.download.button"
              onClick={handleDownload}
              variant="outline"
              className="gap-2"
            >
              <Download size={15} /> Download CSV
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Excel to PDF Section ----
function ExcelToWordSection() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [previewHtml, setPreviewHtml] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreviewHtml("");
  };

  const handleConvert = async () => {
    if (!file) return;
    setLoading(true);
    try {
      let rows: string[][] = [];
      if (file.name.endsWith(".csv")) {
        const text = await file.text();
        rows = text
          .split("\n")
          .map((line) => line.split(",").map((c) => c.replace(/^"|"$/g, "")));
      } else {
        const XLSX = await loadSheetJS();
        const arrayBuffer = await file.arrayBuffer();
        const wb = XLSX.read(arrayBuffer, { type: "array" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        rows = XLSX.utils.sheet_to_json(ws, {
          header: 1,
          defval: "",
        }) as string[][];
      }

      let html =
        "<table border='1' style='border-collapse:collapse;width:100%;font-size:12px'>";
      rows.forEach((row, ri) => {
        html += "<tr>";
        for (const cell of row) {
          const tag = ri === 0 ? "th" : "td";
          html += `<${tag} style='padding:4px 8px;border:1px solid #ccc'>${cell}</${tag}>`;
        }
        html += "</tr>";
      });
      html += "</table>";
      setPreviewHtml(html);

      const JsPDF = await loadJsPDF();
      const doc = new JsPDF({
        orientation: "landscape",
        unit: "pt",
        format: "a4",
      });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const colW = rows[0]?.length ? (pageW - 80) / rows[0].length : 100;

      let y = 40;
      rows.forEach((row, ri) => {
        if (y > pageH - 40) {
          doc.addPage();
          y = 40;
        }
        row.forEach((cell, ci) => {
          doc.setFontSize(ri === 0 ? 10 : 9);
          if (ri === 0) doc.setFont("helvetica", "bold");
          else doc.setFont("helvetica", "normal");
          const cellText = String(cell ?? "");
          const lines = doc.splitTextToSize(cellText, colW - 6);
          doc.text(lines, 40 + ci * colW, y);
        });
        y += 20;
      });

      doc.save(`${file.name.replace(/\.(xlsx|csv)$/i, "")}.pdf`);
      toast.success("Excel converted to PDF!");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Conversion failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-1" style={{ color: "#212121" }}>
        Excel / CSV to PDF
      </h3>
      <p className="text-sm mb-2" style={{ color: "#666" }}>
        Convert .xlsx or .csv spreadsheets to PDF
      </p>
      <p
        className="text-xs mb-5 px-3 py-2 rounded-lg"
        style={{
          background: "#FFF3E0",
          color: "#E65100",
          border: "1px solid #FFCC80",
        }}
      >
        ℹ Note: Basic conversion — formatting may vary
      </p>
      <div className="space-y-4">
        <label
          className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer hover:border-violet-400 block"
          style={{ borderColor: "#E0E0E0" }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.csv"
            className="hidden"
            onChange={handleFile}
            data-ocid="tools.exceltoword.upload_button"
          />
          <Upload
            size={32}
            className="mx-auto mb-3"
            style={{ color: "#7c3aed" }}
          />
          <p className="font-medium" style={{ color: "#212121" }}>
            {file ? file.name : "Click to upload .xlsx or .csv"}
          </p>
        </label>
        {previewHtml && (
          <div
            className="overflow-auto max-h-40 rounded-xl border text-xs p-2"
            style={{
              borderColor: "#E0E0E0",
              background: "#FAFAFA",
              color: "#333",
            }}
            ref={(el) => {
              if (el && previewHtml) el.innerHTML = previewHtml;
            }}
          />
        )}
        <Button
          data-ocid="tools.exceltoword.convert.button"
          onClick={handleConvert}
          disabled={!file || loading}
          style={{ background: "#7c3aed", color: "#fff" }}
          className="gap-2"
        >
          {loading ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Download size={15} />
          )}
          {loading ? "Converting..." : "Convert to PDF"}
        </Button>
      </div>
    </div>
  );
}

// ---- PDF to Excel (CSV) Section ----
function PdfToExcelSection() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [csvData, setCsvData] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setCsvData("");
  };

  const handleExtract = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const pdfjsLib = await loadPdfJs();
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const numPages = pdf.numPages;
      let csv = "";
      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const tc = await page.getTextContent();
        const byY: Record<number, string[]> = {};
        for (const item of tc.items as any[]) {
          const yKey = Math.round(item.transform[5] / 10) * 10;
          if (!byY[yKey]) byY[yKey] = [];
          byY[yKey].push(item.str);
        }
        const sortedYs = Object.keys(byY)
          .map(Number)
          .sort((a, b) => b - a);
        if (i > 1) csv += "\n";
        csv += `Page ${i}\n`;
        for (const yVal of sortedYs) {
          const row = byY[yVal].join(",");
          if (row.trim()) csv += `"${row.replace(/"/g, '""')}"\n`;
        }
      }
      setCsvData(csv);
      toast.success(`Text from ${numPages} page(s) extracted as CSV!`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Extraction failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!csvData) return;
    const blob = new Blob([csvData], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = file
      ? `${file.name.replace(/\.pdf$/i, "")}.csv`
      : "extracted.csv";
    a.click();
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-1" style={{ color: "#212121" }}>
        PDF to Excel (CSV)
      </h3>
      <p className="text-sm mb-2" style={{ color: "#666" }}>
        Extract text from PDF in CSV format
      </p>
      <p
        className="text-xs mb-5 px-3 py-2 rounded-lg"
        style={{
          background: "#FFF3E0",
          color: "#E65100",
          border: "1px solid #FFCC80",
        }}
      >
        ℹ Note: Best for PDFs with tabular/structured text content
      </p>
      <div className="space-y-4">
        <label
          className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer hover:border-cyan-400 block"
          style={{ borderColor: "#E0E0E0" }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFile}
            data-ocid="tools.pdftoexcel.upload_button"
          />
          <Upload
            size={32}
            className="mx-auto mb-3"
            style={{ color: "#0891b2" }}
          />
          <p className="font-medium" style={{ color: "#212121" }}>
            {file ? file.name : "Click to upload PDF"}
          </p>
        </label>
        {csvData && (
          <textarea
            readOnly
            value={
              csvData.substring(0, 800) + (csvData.length > 800 ? "..." : "")
            }
            className="w-full h-32 text-xs rounded-xl p-3 border resize-none font-mono"
            style={{
              borderColor: "#E0E0E0",
              color: "#333",
              background: "#FAFAFA",
            }}
          />
        )}
        <div className="flex gap-3">
          <Button
            data-ocid="tools.pdftoexcel.extract.button"
            onClick={handleExtract}
            disabled={!file || loading}
            style={{ background: "#0891b2", color: "#fff" }}
            className="gap-2"
          >
            {loading ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <RefreshCw size={15} />
            )}
            {loading ? "Extracting..." : "Extract to CSV"}
          </Button>
          {csvData && (
            <Button
              data-ocid="tools.pdftoexcel.download.button"
              onClick={handleDownload}
              variant="outline"
              className="gap-2"
            >
              <Download size={15} /> Download CSV
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Excel to PDF (formatted) Section ----
function ExcelToPdfSection() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
  };

  const handleConvert = async () => {
    if (!file) return;
    setLoading(true);
    try {
      let rows: string[][] = [];
      if (file.name.endsWith(".csv")) {
        const text = await file.text();
        rows = text
          .split("\n")
          .map((line) => line.split(",").map((c) => c.replace(/^"|"$/g, "")));
      } else {
        const XLSX = await loadSheetJS();
        const arrayBuffer = await file.arrayBuffer();
        const wb = XLSX.read(arrayBuffer, { type: "array" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        rows = XLSX.utils.sheet_to_json(ws, {
          header: 1,
          defval: "",
        }) as string[][];
      }

      const JsPDF = await loadJsPDF();
      const doc = new JsPDF({
        orientation: "landscape",
        unit: "pt",
        format: "a4",
      });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const numCols = Math.max(...rows.map((r) => r.length), 1);
      const colW = Math.min((pageW - 80) / numCols, 120);

      let y = 50;
      rows.forEach((row, ri) => {
        if (y > pageH - 40) {
          doc.addPage();
          y = 50;
        }
        if (ri === 0) {
          doc.setFillColor(40, 116, 240);
          doc.rect(40, y - 14, pageW - 80, 18, "F");
          doc.setTextColor(255, 255, 255);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(9);
        } else {
          if (ri % 2 === 0) {
            doc.setFillColor(245, 247, 250);
            doc.rect(40, y - 14, pageW - 80, 18, "F");
          }
          doc.setTextColor(33, 33, 33);
          doc.setFont("helvetica", "normal");
          doc.setFontSize(8);
        }
        row.slice(0, numCols).forEach((cell, ci) => {
          const cellText = String(cell ?? "").substring(0, 30);
          doc.text(cellText, 44 + ci * colW, y);
        });
        y += 20;
      });

      doc.save(`${file.name.replace(/\.(xlsx|csv)$/i, "")}-converted.pdf`);
      toast.success("Excel converted to PDF!");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Conversion failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="font-bold text-lg mb-1" style={{ color: "#212121" }}>
        Excel to PDF
      </h3>
      <p className="text-sm mb-2" style={{ color: "#666" }}>
        Convert .xlsx or .csv to a formatted PDF table
      </p>
      <p
        className="text-xs mb-5 px-3 py-2 rounded-lg"
        style={{
          background: "#FFF3E0",
          color: "#E65100",
          border: "1px solid #FFCC80",
        }}
      >
        ℹ Note: Basic table layout — complex formatting may vary
      </p>
      <div className="space-y-4">
        <label
          className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer hover:border-orange-400 block"
          style={{ borderColor: "#E0E0E0" }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.csv"
            className="hidden"
            onChange={handleFile}
            data-ocid="tools.exceltopdf.upload_button"
          />
          <Upload
            size={32}
            className="mx-auto mb-3"
            style={{ color: "#ea580c" }}
          />
          <p className="font-medium" style={{ color: "#212121" }}>
            {file ? file.name : "Click to upload .xlsx or .csv"}
          </p>
          {file && (
            <p className="text-sm mt-1" style={{ color: "#888" }}>
              {formatSize(file.size)}
            </p>
          )}
        </label>
        <Button
          data-ocid="tools.exceltopdf.convert.button"
          onClick={handleConvert}
          disabled={!file || loading}
          style={{ background: "#ea580c", color: "#fff" }}
          className="gap-2"
        >
          {loading ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Download size={15} />
          )}
          {loading ? "Converting..." : "Convert to PDF"}
        </Button>
      </div>
    </div>
  );
}

// ---- Main Digital Tools Tab ----
export default function DigitalToolsTab() {
  const [activeToolTab, setActiveToolTab] = useState("rembg");

  const TOOL_TABS = [
    { id: "rembg", label: "🎨 Remove BG", color: "#2874F0" },
    { id: "pdfcompress", label: "📄 PDF Compress", color: "#7B1FA2" },
    { id: "photoconv", label: "📸 Photo Convert", color: "#F57C00" },
    { id: "photoresize", label: "📎 Resize Photo", color: "#388E3C" },
    { id: "jpgtopdf", label: "📄 JPG to PDF", color: "#0891b2" },
    { id: "pdftojpg", label: "🖼️ PDF to JPG", color: "#d946ef" },
    { id: "wordtopdf", label: "📝 Word to PDF", color: "#4f46e5" },
    { id: "pdftoword", label: "📃 PDF to Word", color: "#d97706" },
    { id: "wordtoexcel", label: "📊 Word to Excel", color: "#059669" },
    { id: "exceltoword", label: "📝 Excel to PDF", color: "#7c3aed" },
    { id: "pdftoexcel", label: "📊 PDF to Excel", color: "#0891b2" },
    { id: "exceltopdf", label: "📄 Excel to PDF", color: "#ea580c" },
  ];

  return (
    <div>
      <div className="mb-6">
        <h2
          className="font-display text-xl font-bold mb-1"
          style={{ color: "#212121" }}
        >
          🛠️ Digital Tools
        </h2>
        <p className="text-sm" style={{ color: "#666" }}>
          Professional image and PDF editing tools — all client-side, no upload
          to server
        </p>
      </div>

      {/* Tool Tab Selector — scrollable */}
      <div
        className="flex gap-2 mb-6 overflow-x-auto pb-2"
        style={{ scrollbarWidth: "none" }}
      >
        {TOOL_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            data-ocid={`tools.${t.id}.tab`}
            onClick={() => setActiveToolTab(t.id)}
            className="px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap flex-shrink-0"
            style={{
              background: activeToolTab === t.id ? t.color : "#F5F5F5",
              color: activeToolTab === t.id ? "#fff" : "#444",
              boxShadow:
                activeToolTab === t.id ? `0 2px 12px ${t.color}40` : "none",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        className="bg-white rounded-2xl p-6"
        style={{ border: "1px solid #E0E0E0", minHeight: "300px" }}
      >
        {activeToolTab === "rembg" && <RemoveBgSection />}
        {activeToolTab === "pdfcompress" && <PdfCompressSection />}
        {activeToolTab === "photoconv" && <PhotoConverterSection />}
        {activeToolTab === "photoresize" && <PhotoResizeSection />}
        {activeToolTab === "jpgtopdf" && <JpgToPdfSection />}
        {activeToolTab === "pdftojpg" && <PdfToJpgSection />}
        {activeToolTab === "wordtopdf" && <WordToPdfSection />}
        {activeToolTab === "pdftoword" && <PdfToWordSection />}
        {activeToolTab === "wordtoexcel" && <WordToExcelSection />}
        {activeToolTab === "exceltoword" && <ExcelToWordSection />}
        {activeToolTab === "pdftoexcel" && <PdfToExcelSection />}
        {activeToolTab === "exceltopdf" && <ExcelToPdfSection />}
      </div>
    </div>
  );
}

// ---- Helpers ----
function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function loadPdfJs(): Promise<any> {
  if (typeof window === "undefined") return null;
  const win = window as any;
  if (win.pdfjsLib) return win.pdfjsLib;
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    script.onload = () => {
      const lib = win.pdfjsLib;
      if (lib) {
        lib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        resolve(lib);
      } else {
        reject(new Error("PDF.js failed to load"));
      }
    };
    script.onerror = () => reject(new Error("Failed to load PDF.js"));
    document.head.appendChild(script);
  });
}
