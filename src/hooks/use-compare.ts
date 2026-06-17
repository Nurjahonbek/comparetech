import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useToast } from "@/hooks/use-toast";

const STORAGE_KEY = "compare_selection";
const MAX_SELECTION = 3;

export function useCompare() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const { toast } = useToast();
  const { t } = useTranslation();

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSelectedIds(parsed);
        }
      }
    } catch {
    }
  }, []);

  const saveToStorage = useCallback((ids: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
    }
  }, []);

  const toggleSelection = useCallback(
    (id: string) => {
      if (selectedIds.includes(id)) {
        const next = selectedIds.filter((p) => p !== id);
        setSelectedIds(next);
        saveToStorage(next);
        return;
      }

      if (selectedIds.length >= MAX_SELECTION) {
        toast({
          title: t("toast.maxTitle"),
          description: t("toast.maxDesc"),
          variant: "destructive",
        });
        return;
      }

      const next = [...selectedIds, id];
      setSelectedIds(next);
      saveToStorage(next);
    },
    [selectedIds, saveToStorage, toast, t],
  );

  const removeProduct = useCallback(
    (id: string) => {
      const next = selectedIds.filter((p) => p !== id);
      setSelectedIds(next);
      saveToStorage(next);
    },
    [selectedIds, saveToStorage],
  );

  const clearAll = useCallback(() => {
    setSelectedIds([]);
    saveToStorage([]);
  }, [saveToStorage]);

  return { selectedIds, toggleSelection, removeProduct, clearAll };
}
