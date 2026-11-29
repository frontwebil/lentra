"use client";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { RxCheck, RxChevronDown } from "react-icons/rx";
import { STATUS_COLORS } from "@/dictionaries/status-colors";
import "./style.css";

type LeadStatus = { text: string; colorId: string };
type StatusItem = { id: string; name: string; colorId: string };

export type StatusChangeResult = {
  fields: Record<string, unknown>;
  status: unknown;
  logs: unknown;
};

type Props = {
  leadId: string;
  xSiteId: string;
  statuses: unknown;
  current: LeadStatus;
  language: string;
  onChanged: (data: StatusChangeResult) => void;
};

/**
 * Quick status switch next to the status badge on the lead page.
 * Uses the same PATCH /api/crm/update-lead as the edit modal, so the change
 * is validated against the site's statuses and written to the lead's logs.
 */
export function StatusQuickChange({
  leadId,
  xSiteId,
  statuses,
  current,
  language,
  onChanged,
}: Props) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isUk = language !== "en";

  const t = isUk
    ? {
        change: "Змінити статус",
        title: "Статус заявки",
        newStatus: "Новий",
        success: "Статус змінено",
        error: "Не вдалося змінити статус",
      }
    : {
        change: "Change status",
        title: "Lead status",
        newStatus: "New",
        success: "Status updated",
        error: "Failed to update status",
      };

  const options: LeadStatus[] = [
    { text: "New", colorId: "new" },
    ...((Array.isArray(statuses) ? statuses : []) as StatusItem[]).map(
      (item) => ({ text: item.name, colorId: item.colorId }),
    ),
  ];

  const isCurrent = (option: LeadStatus) =>
    option.colorId === "new"
      ? current.colorId === "new" &&
        ["new", "новий", "новый"].includes(current.text.toLowerCase())
      : option.text === current.text && option.colorId === current.colorId;

  useEffect(() => {
    if (!open) return;

    const onDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = async (option: LeadStatus) => {
    if (saving) return;
    if (isCurrent(option)) {
      setOpen(false);
      return;
    }

    setSaving(true);
    try {
      // Empty fields: the API keeps every stored field and only changes the status.
      const { data } = await axios.patch("/api/crm/update-lead", {
        leadId,
        xSiteId,
        fields: {},
        status: option,
      });
      onChanged(data);
      toast.success(t.success, {
        description: `${current.colorId === "new" ? t.newStatus : current.text} → ${
          option.colorId === "new" ? t.newStatus : option.text
        }`,
      });
      setOpen(false);
    } catch (error) {
      console.error("Error changing lead status:", error);
      toast.error(t.error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="status-quick" ref={ref}>
      <button
        type="button"
        className="status-quick-button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={saving}
      >
        {saving ? <span className="status-quick-spinner" /> : null}
        <span>{t.change}</span>
        <RxChevronDown />
      </button>

      {open && (
        <div className="status-quick-menu" role="listbox" aria-label={t.title}>
          <div className="status-quick-title">{t.title}</div>
          {options.map((option) => {
            const colors = STATUS_COLORS.find((c) => c.id === option.colorId);
            const selected = isCurrent(option);

            return (
              <button
                type="button"
                role="option"
                aria-selected={selected}
                key={`${option.colorId}-${option.text}`}
                className={`status-quick-option${selected ? " is-current" : ""}`}
                onClick={() => void choose(option)}
                disabled={saving}
              >
                <span
                  className="status-badge"
                  style={{ backgroundColor: colors?.bg, color: colors?.text }}
                >
                  {option.colorId === "new" ? t.newStatus : option.text}
                </span>
                {selected && <RxCheck className="status-quick-check" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
