import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "./storeHooks";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  loadPersistedSettings,
  setLoading,
} from "../store/slices/settingsSlice";
import { loadPersistedInvoices } from "../store/slices/invoiceSlice";

export const usePersistence = () => {
  const dispatch = useAppDispatch();
  const settings = useAppSelector((state) => state.settings);
  const invoices = useAppSelector((state) => state.invoices.invoices);

  // Cross-platform safe NodeJS Timeout reference typing
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 1. Safe Isolated Hydration Bridge
  useEffect(() => {
    const hydrate = async () => {
      try {
        const storedSettings = await AsyncStorage.getItem("@pos_settings");
        if (storedSettings) {
          try {
            dispatch(loadPersistedSettings(JSON.parse(storedSettings)));
          } catch (e) {
            console.warn("Corrupted settings data found, skipping hydration.");
          }
        }

        const storedInvoices = await AsyncStorage.getItem("@pos_invoices");
        if (storedInvoices) {
          try {
            dispatch(loadPersistedInvoices(JSON.parse(storedInvoices)));
          } catch (e) {
            console.warn(
              "Corrupted invoice history data found, skipping hydration.",
            );
          }
        }
      } catch (err) {
        console.error("Failed to read from native local storage:", err);
      } finally {
        dispatch(setLoading(false));
      }
    };
    hydrate();
  }, [dispatch]);

  // 2. Debounced Persistence Syncing Layer
  useEffect(() => {
    if (settings.loading) return;

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      // Clean runtime variables before writing to storage
      const { loading, ...persistableSettings } = settings;

      AsyncStorage.setItem(
        "@pos_settings",
        JSON.stringify(persistableSettings),
      );
      AsyncStorage.setItem("@pos_invoices", JSON.stringify(invoices));
    }, 500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [settings, invoices]);
};
