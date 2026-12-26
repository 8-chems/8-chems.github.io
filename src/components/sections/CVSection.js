import React, { useCallback, useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import { GlobalWorkerOptions } from "pdfjs-dist";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  RefreshCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const GIT_CONFIG = {
  rawBaseUrl: "https://raw.githubusercontent.com/8-chems/myportfolio-src/main",
  blobBaseUrl: "https://github.com/8-chems/myportfolio-src/blob/main",
};

GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.mjs`;

const CV_FILE = "cv/Chemseddine_Berbague_Portfolio.pdf";
const CV_PDF_URL = `${GIT_CONFIG.rawBaseUrl}/${CV_FILE}`;
const CV_GITHUB_URL = `${GIT_CONFIG.blobBaseUrl}/${CV_FILE}`;

const CVSection = () => {
  const [pageNum, setPageNum] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const renderTaskRef = useRef(null);
  const isMounted = useRef(true);

  const loadPdf = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const loadingTask = pdfjsLib.getDocument(CV_PDF_URL);
      const pdf = await loadingTask.promise;

      if (isMounted.current) {
        setPdfDoc(pdf);
        setTotalPages(pdf.numPages);
        setPageNum(1);
      }
    } catch (err) {
      if (isMounted.current) {
        console.error("Failed to load CV PDF:", err);
        setError(
          "Failed to load CV PDF from repository. You can still open or download it directly using the buttons below."
        );
      }
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    isMounted.current = true;
    loadPdf();

    return () => {
      isMounted.current = false;
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
      }
    };
  }, [loadPdf]);

  const renderPage = useCallback(async () => {
    if (!pdfDoc || !canvasRef.current || !containerRef.current) return;

    try {
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
      }

      const page = await pdfDoc.getPage(pageNum);
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      const containerWidth = Math.max(containerRef.current.clientWidth - 24, 280);

      const baseViewport = page.getViewport({ scale: 1 });
      const fitScale = (containerWidth / baseViewport.width) * zoom;
      const dpr = window.devicePixelRatio || 1;
      const scaledViewport = page.getViewport({ scale: fitScale * dpr });

      canvas.width = Math.floor(scaledViewport.width);
      canvas.height = Math.floor(scaledViewport.height);
      canvas.style.width = `${Math.floor(scaledViewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(scaledViewport.height / dpr)}px`;

      const renderTask = page.render({
        canvasContext: context,
        viewport: scaledViewport,
      });
      renderTaskRef.current = renderTask;

      await renderTask.promise;
    } catch (err) {
      if (err?.name !== "RenderingCancelledException" && isMounted.current) {
        console.error("Error rendering CV page:", err);
        setError("Failed to render the CV PDF page. Please try again.");
      }
    }
  }, [pdfDoc, pageNum, zoom]);

  useEffect(() => {
    renderPage();
  }, [renderPage]);

  useEffect(() => {
    const handleResize = () => {
      renderPage();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [renderPage]);

  const goToPreviousPage = () => {
    setPageNum((prev) => Math.max(1, prev - 1));
  };

  const goToNextPage = () => {
    setPageNum((prev) => Math.min(totalPages, prev + 1));
  };

  return (
    <section className="page active section-container" id="page-11">
      <div className="section-header text-center mb-4">
        <h2 className="section-title">Curriculum Vitae &amp; Portfolio</h2>
        <p className="section-subtitle mb-0">
          Preview or download my latest portfolio CV.
        </p>
      </div>

      {/* Action & Navigation Bar */}
      <div className="card border-0 shadow-sm p-3 mb-3">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              onClick={goToPreviousPage}
              className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center"
              disabled={loading || pageNum <= 1}
              aria-label="Previous Page"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="small fw-medium text-muted px-1">
              {totalPages > 0 ? `Page ${pageNum} of ${totalPages}` : "CV Document"}
            </span>
            <button
              type="button"
              onClick={goToNextPage}
              className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center"
              disabled={loading || pageNum >= totalPages}
              aria-label="Next Page"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.15).toFixed(2))))}
              className="btn btn-sm btn-outline-secondary"
              title="Zoom Out"
              aria-label="Zoom Out"
              disabled={loading}
            >
              <ZoomOut size={16} />
            </button>
            <span className="small text-muted" style={{ minWidth: "44px", textAlign: "center" }}>
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2, Number((z + 0.15).toFixed(2))))}
              className="btn btn-sm btn-outline-secondary"
              title="Zoom In"
              aria-label="Zoom In"
              disabled={loading}
            >
              <ZoomIn size={16} />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="btn btn-sm btn-outline-secondary"
              title="Reset Zoom"
              aria-label="Reset Zoom"
              disabled={loading}
            >
              <RefreshCw size={15} />
            </button>
          </div>

          <div className="d-flex align-items-center gap-2">
            <a
              href={CV_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1"
            >
              <ExternalLink size={15} />
              <span>GitHub</span>
            </a>
            <a
              href={CV_PDF_URL}
              download="Chemseddine_Berbague_Portfolio.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-primary d-inline-flex align-items-center gap-1"
            >
              <Download size={15} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Viewer Surface */}
      <div className="pdf-viewer card border-0 shadow-sm p-3" ref={containerRef}>
        {loading && (
          <div className="py-5 text-center">
            <div className="spinner mx-auto mb-3" />
            <p className="text-muted text-center mb-0">Loading CV PDF...</p>
          </div>
        )}

        {error && (
          <div className="alert alert-warning mb-0 d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>{error}</span>
            <button type="button" className="btn btn-sm btn-outline-dark" onClick={loadPdf}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="pdf-container overflow-auto py-2">
            <canvas ref={canvasRef} className="pdf-canvas" />
          </div>
        )}
      </div>
    </section>
  );
};

export default CVSection;
