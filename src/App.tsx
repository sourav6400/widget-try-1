import { FormEvent, useEffect, useMemo, useState } from "react";
import { deleteAttachment, fetchAttachments, initZoho, isZohoAvailable } from "./lib/zoho";
import type { ZohoAttachment } from "./types/zoho";
import "./styles/widget.css";

const formatSize = (size?: number) => {
  if (!size || Number.isNaN(size)) {
    return "—";
  }
  if (size < 1024) {
    return `${size} B`;
  }
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

const formatDate = (iso?: string) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString();
};

const moduleSuggestions = ["Leads", "Contacts", "Deals", "Accounts", "Cases"];

function App() {
  const [moduleName, setModuleName] = useState(moduleSuggestions[0]);
  const [recordId, setRecordId] = useState("");
  const [attachments, setAttachments] = useState<ZohoAttachment[]>([]);
  const [sdkReady, setSdkReady] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  useEffect(() => {
    if (!isZohoAvailable()) {
      setError("Zoho CRM SDK was not detected. Load the widget inside Zoho CRM.");
      return;
    }

    const bootstrap = async () => {
      try {
        await initZoho();
        setSdkReady(true);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to initialize Zoho SDK.");
      }
    };

    bootstrap();
  }, []);

  const hasRecords = useMemo(() => attachments.length > 0, [attachments]);

  const handleFetch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setStatus(null);

    if (!moduleName || !recordId) {
      setError("Module and Record ID are required.");
      return;
    }

    try {
      setIsLoading(true);
      const data = await fetchAttachments(moduleName.trim(), recordId.trim());
      setAttachments(data);
      setStatus(`Loaded ${data.length} attachment${data.length === 1 ? "" : "s"}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to fetch attachments.");
      setAttachments([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (attachmentId: string) => {
    if (!attachmentId) return;

    setError(null);
    setStatus(null);
    setIsDeleting(attachmentId);

    try {
      await deleteAttachment(moduleName.trim(), recordId.trim(), attachmentId);
      setAttachments((prev) => prev.filter((item) => item.id !== attachmentId));
      setStatus("Attachment deleted successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete attachment.");
    } finally {
      setIsDeleting(null);
    }
  };

  return (
    <div className="widget-shell">
      <h1>Attachment Manager</h1>
      <p className="subhead">Search a record and delete unnecessary attachments directly within Zoho CRM.</p>

      {!sdkReady && !error && <div className="status-banner">Initializing Zoho SDK…</div>}
      {error && <div className="status-banner error">{error}</div>}
      {status && !error && <div className="status-banner success">{status}</div>}

      <form className="form-panel" onSubmit={handleFetch}>
        <div className="field-group">
          <label htmlFor="module">Module Name</label>
          <input
            id="module"
            list="module-options"
            placeholder="e.g. Deals"
            value={moduleName}
            onChange={(event) => setModuleName(event.target.value)}
            disabled={!sdkReady}
          />
          <datalist id="module-options">
            {moduleSuggestions.map((module) => (
              <option value={module} key={module} />
            ))}
          </datalist>
        </div>

        <div className="field-group">
          <label htmlFor="recordId">Record ID</label>
          <input
            id="recordId"
            placeholder="Enter Zoho record ID"
            value={recordId}
            onChange={(event) => setRecordId(event.target.value)}
            disabled={!sdkReady}
          />
        </div>

        <button className="primary" type="submit" disabled={!sdkReady || isLoading}>
          {isLoading ? "Fetching…" : "Load Attachments"}
        </button>
      </form>

      <section>
        <h2>Attachments</h2>
        {!hasRecords && <div className="empty-state">No attachments loaded yet.</div>}
        {hasRecords && (
          <div className="attachment-list">
            {attachments.map((attachment) => (
              <article className="attachment-card" key={attachment.id}>
                <div className="attachment-meta">
                  <span className="name">{attachment.File_Name?.name ?? "Untitled"}</span>
                  <span>{formatSize(attachment.Size)}</span>
                  <span>Added: {formatDate(attachment.Created_Time)}</span>
                </div>
                <div className="actions">
                  <button
                    className="danger"
                    type="button"
                    onClick={() => handleDelete(attachment.id)}
                    disabled={isDeleting === attachment.id}
                  >
                    {isDeleting === attachment.id ? "Removing…" : "Delete"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
