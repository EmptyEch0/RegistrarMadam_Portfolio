import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Building2, GraduationCap, Gamepad2, Sparkles, X, ArrowRight, ShieldCheck } from "lucide-react";
import { saveVisitorProfile, logVisitorAccess, VisitorProfile } from "@/lib/visitorTracking";

interface VisitorAccessModalProps {
  isOpen: boolean;
  onClose?: () => void;
  onSuccess: (profile: VisitorProfile) => void;
  targetItem?: string;
  targetType?: "course" | "puzzle" | "general";
  canDismiss?: boolean;
}

export function VisitorAccessModal({
  isOpen,
  onClose,
  onSuccess,
  targetItem = "Courses & Puzzles",
  targetType = "course",
  canDismiss = true,
}: VisitorAccessModalProps) {
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim().replace(/\s+/g, " ");
    const code = college.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");

    if (!trimmedName || trimmedName.length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }

    if (code.length < 2) {
      setError("Please enter your college code (e.g. JNTU).");
      return;
    }

    // Shown to admin as e.g. "JNTU-Likhith"; email follows the "<id>@student.portal" pattern used for students
    const displayName = `${code}-${trimmedName}`;
    const visitorEmail = `${displayName.toLowerCase().replace(/[^a-z0-9-]/g, "")}@visitor.qlearn`;

    setLoading(true);
    try {
      // 1. Save profile
      const profile = saveVisitorProfile(displayName, visitorEmail);

      // 2. Log access immediately
      await logVisitorAccess(targetItem, targetType);

      // 3. Callback
      onSuccess(profile);
    } catch (err) {
      console.error("Error in visitor submission:", err);
      // Still allow visitor in even if logging had an issue
      const profile = saveVisitorProfile(displayName, visitorEmail);
      onSuccess(profile);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl bg-card border border-border/70 shadow-2xl p-6 sm:p-8"
        >
          {/* Subtle decorative gradient top bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-500" />

          {/* Dismiss button if allowed */}
          {canDismiss && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted/80 transition-colors"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          )}

          {/* Header Icon */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400">
              {targetType === "puzzle" ? (
                <Gamepad2 size={24} />
              ) : (
                <GraduationCap size={24} />
              )}
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mb-1">
                <Sparkles size={11} /> Welcome Visitor
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground">
                Access {targetType === "puzzle" ? "Word Puzzles" : "Courses & Hub"}
              </h3>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            Enter your college code and name to explore the interactive courses, domain roadmaps, and word puzzles. 
            <span className="font-semibold text-foreground/90"> No password required!</span>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="p-3 text-xs font-medium text-rose-600 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-xl"
              >
                {error}
              </motion.div>
            )}

            {/* College Code Input */}
            <div>
              <label htmlFor="visitor-college" className="block text-xs font-semibold text-foreground mb-1.5">
                College Code <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
                  <Building2 size={16} />
                </div>
                <input
                  id="visitor-college"
                  type="text"
                  required
                  autoFocus
                  maxLength={12}
                  placeholder="e.g. JNTU"
                  value={college}
                  onChange={(e) => setCollege(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))}
                  className="w-full pl-10 pr-4 py-2.5 bg-background border border-border rounded-xl text-sm uppercase focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                />
              </div>
            </div>

            {/* Name Input */}
            <div>
              <label htmlFor="visitor-name" className="block text-xs font-semibold text-foreground mb-1.5">
                Your Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
                  <User size={16} />
                </div>
                <input
                  id="visitor-name"
                  type="text"
                  required
                  placeholder="e.g. Likhith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                />
              </div>
            </div>

            {/* Live ID preview */}
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-[11px] text-muted-foreground flex items-center justify-between">
              <span>You'll appear as:</span>
              <span className="font-mono font-semibold text-foreground truncate max-w-[220px]">
                {(college || "JNTU")}-{name.trim() || "Likhith"}
              </span>
            </div>

            {/* Target Item Pill */}
            {targetItem && (
              <div className="p-2.5 rounded-xl bg-muted/60 border border-border/50 text-[11px] text-muted-foreground flex items-center justify-between">
                <span>Accessing:</span>
                <span className="font-semibold text-foreground truncate max-w-[200px]">
                  {targetItem}
                </span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <span>Entering...</span>
              ) : (
                <>
                  <span>Continue to Learning Hub</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Privacy Note */}
          <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground text-center">
            <ShieldCheck size={13} className="text-emerald-500 shrink-0" />
            <span>Recorded in the professor's admin portal for learner attendance & ranking.</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
