import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

interface Checklist {
  matter_name: string;
  practice_area: string | null;
  responsible_attorney: string | null;
  items: ChecklistItem[];
  completed_at: string | null;
  created_at: string;
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export default function ChecklistPage() {
  const { token } = useParams<{ token: string }>();
  const [checklist, setChecklist] = useState<Checklist | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toggling, setToggling] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    fetchChecklist();
  }, [token]);

  async function fetchChecklist() {
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/new_matter_checklists?token=eq.${token}&select=matter_name,practice_area,responsible_attorney,items,completed_at,created_at`,
        {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
        }
      );
      const data = await res.json();
      if (!data || data.length === 0) {
        setError("Checklist not found.");
      } else {
        setChecklist(data[0]);
      }
    } catch {
      setError("Unable to load checklist.");
    } finally {
      setLoading(false);
    }
  }

  async function toggleItem(itemId: string, currentState: boolean) {
    if (!token || toggling) return;
    setToggling(itemId);

    // Optimistic update
    setChecklist((prev) =>
      prev
        ? {
            ...prev,
            items: prev.items.map((i) =>
              i.id === itemId ? { ...i, completed: !currentState } : i
            ),
          }
        : prev
    );

    try {
      await fetch(`${SUPABASE_URL}/functions/v1/checklist-item-toggle`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
        },
        body: JSON.stringify({ token, item_id: itemId, completed: !currentState }),
      });
      await fetchChecklist();
    } catch {
      // Revert optimistic update on failure
      setChecklist((prev) =>
        prev
          ? {
              ...prev,
              items: prev.items.map((i) =>
                i.id === itemId ? { ...i, completed: currentState } : i
              ),
            }
          : prev
      );
    } finally {
      setToggling(null);
    }
  }

  if (loading) {
    return (
      <div style={{ fontFamily: "Inter, sans-serif", maxWidth: 560, margin: "80px auto", padding: "0 24px", color: "#0A0A09" }}>
        <p style={{ color: "#6B6B69", fontSize: 14 }}>Loading checklist…</p>
      </div>
    );
  }

  if (error || !checklist) {
    return (
      <div style={{ fontFamily: "Inter, sans-serif", maxWidth: 560, margin: "80px auto", padding: "0 24px", color: "#0A0A09" }}>
        <p style={{ color: "#6B6B69", fontSize: 14 }}>{error || "Checklist not found."}</p>
      </div>
    );
  }

  const completedCount = checklist.items.filter((i) => i.completed).length;
  const allComplete = completedCount === checklist.items.length;

  return (
    <div style={{ fontFamily: "Inter, sans-serif", maxWidth: 560, margin: "80px auto", padding: "0 24px", color: "#0A0A09" }}>
      {/* Header */}
      <div style={{ marginBottom: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "#369EA1" }}>
          New Matter Checklist
        </span>
      </div>
      <h1 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 4px", lineHeight: 1.2 }}>
        {checklist.matter_name}
      </h1>
      {(checklist.practice_area || checklist.responsible_attorney) && (
        <p style={{ fontSize: 13, color: "#6B6B69", margin: "0 0 32px" }}>
          {[checklist.practice_area, checklist.responsible_attorney].filter(Boolean).join(" · ")}
        </p>
      )}

      {/* Progress */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontSize: 13, color: "#6B6B69" }}>
            {completedCount} of {checklist.items.length} complete
          </span>
          {allComplete && (
            <span style={{ fontSize: 13, color: "#369EA1", fontWeight: 500 }}>All done</span>
          )}
        </div>
        <div style={{ height: 3, background: "#E8E8E6", borderRadius: 2 }}>
          <div
            style={{
              height: 3,
              background: "#369EA1",
              borderRadius: 2,
              width: `${(completedCount / checklist.items.length) * 100}%`,
              transition: "width 300ms ease-out",
            }}
          />
        </div>
      </div>

      {/* Items */}
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {checklist.items.map((item) => (
          <button
            key={item.id}
            onClick={() => toggleItem(item.id, item.completed)}
            disabled={toggling === item.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "14px 16px",
              background: item.completed ? "#F7F7F6" : "#FFFFFF",
              border: "1px solid #E8E8E6",
              borderRadius: 6,
              cursor: toggling === item.id ? "wait" : "pointer",
              textAlign: "left",
              transition: "background 120ms ease-out",
              width: "100%",
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 4,
                border: item.completed ? "none" : "1.5px solid #C8C8C5",
                background: item.completed ? "#369EA1" : "transparent",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 120ms ease-out, border 120ms ease-out",
              }}
            >
              {item.completed && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="#0A0A09" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <span
              style={{
                fontSize: 14,
                fontWeight: 400,
                color: item.completed ? "#A8A8A5" : "#0A0A09",
                textDecoration: item.completed ? "line-through" : "none",
                transition: "color 120ms ease-out",
              }}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* Footer */}
      <p style={{ fontSize: 12, color: "#A8A8A5", marginTop: 40, lineHeight: 1.6 }}>
        LawStack watches your practice while you practice law.{" "}
        <a href="https://newmatter.lawstack.co" style={{ color: "#A8A8A5" }}>
          newmatter.lawstack.co
        </a>
      </p>
    </div>
  );
}
