import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ProposalData = {
  /** ISO date string "YYYY-MM-DD" */
  date: string;
  /** "HH:MM" 24h */
  time: string;
  /** chosen food label */
  food: string;
  /** chosen food emoji */
  foodEmoji: string;
};

type ProposalContextValue = ProposalData & {
  update: (patch: Partial<ProposalData>) => void;
  reset: () => void;
};

const STORAGE_KEY = "proposal-app:data";

const EMPTY: ProposalData = { date: "", time: "", food: "", foodEmoji: "" };

const ProposalContext = createContext<ProposalContextValue | null>(null);

function load(): ProposalData {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) return { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return EMPTY;
}

export function ProposalProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ProposalData>(load);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [data]);

  const update = useCallback((patch: Partial<ProposalData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => setData(EMPTY), []);

  const value = useMemo(
    () => ({ ...data, update, reset }),
    [data, update, reset]
  );

  return (
    <ProposalContext.Provider value={value}>
      {children}
    </ProposalContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProposal() {
  const ctx = useContext(ProposalContext);
  if (!ctx) throw new Error("useProposal must be used within ProposalProvider");
  return ctx;
}
