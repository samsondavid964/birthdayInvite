"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { supabase, type PotluckClaim } from "../lib/supabase";
import { POTLUCK_ITEMS, GUESTS } from "../lib/data";

interface ClaimsMap {
  [itemId: string]: { name: string; message: string }[];
}

function rowsToClaims(rows: PotluckClaim[]): ClaimsMap {
  const map: ClaimsMap = {};
  for (const row of rows) {
    if (!map[row.item_id]) map[row.item_id] = [];
    map[row.item_id].push({ name: row.claimed_by, message: row.message });
  }
  return map;
}

function getGuestPhoto(name: string): string | null {
  const g = GUESTS.find((g) => g.name === name || g.short === name);
  return g ? g.photo : null;
}

export default function PotluckMenu() {
  const [claims, setClaims] = useState<ClaimsMap>({});
  const [modalItem, setModalItem] = useState<string | null>(null);
  const [selectedName, setSelectedName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const fetchClaims = useCallback(async () => {
    const { data } = await supabase
      .from("potluck_claims")
      .select("*")
      .order("created_at", { ascending: true });
    if (data) setClaims(rowsToClaims(data as PotluckClaim[]));
  }, []);

  useEffect(() => {
    fetchClaims();

    const channel = supabase
      .channel("potluck_realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "potluck_claims" },
        () => fetchClaims()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchClaims]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleClaim = async () => {
    if (!selectedName || !modalItem) return;
    setSubmitting(true);

    const { error } = await supabase
      .from("potluck_claims")
      .insert({ item_id: modalItem, claimed_by: selectedName, message });

    setSubmitting(false);

    if (error) {
      showToast("Something went wrong. Try again!");
      return;
    }

    const itemName = POTLUCK_ITEMS.find((i) => i.id === modalItem)?.name;
    showToast(`${selectedName} claimed ${itemName}!`);
    setModalItem(null);
    setSelectedName("");
    setMessage("");
  };

  const item = POTLUCK_ITEMS.find((i) => i.id === modalItem);

  return (
    <>
      <div className="flex flex-col gap-3">
        {POTLUCK_ITEMS.map((item) => {
          const itemClaims = claims[item.id] || [];
          const isClaimed = itemClaims.length > 0;

          return (
            <div
              key={item.id}
              onClick={() => !isClaimed && setModalItem(item.id)}
              className={`relative overflow-hidden rounded-2xl border p-5 flex items-start gap-4 transition-all duration-300 ${
                isClaimed
                  ? "border-[var(--color-amber)]/25 bg-[var(--color-amber)]/[0.04] cursor-default"
                  : "border-white/[0.06] bg-white/[0.02] cursor-pointer hover:border-[var(--color-blue)]/30 hover:bg-[var(--color-blue)]/[0.04]"
              }`}
            >
              <div className="text-3xl flex-shrink-0 w-11 text-center pt-0.5">
                {item.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-[family-name:var(--font-display)] text-[0.95rem] font-bold">
                  {item.name}
                </div>
                <div
                  className={`text-sm mt-0.5 ${isClaimed ? "text-[var(--color-amber)]" : "text-[var(--color-gray)]"} font-light`}
                >
                  {isClaimed ? "Claimed!" : item.desc}
                </div>

                {itemClaims.map((c, ci) => {
                  const photo = getGuestPhoto(c.name);
                  return (
                    <div key={ci} className="flex items-center gap-2 mt-3">
                      {photo && (
                        <Image
                          src={photo}
                          alt={c.name}
                          width={28}
                          height={28}
                          className="rounded-full object-cover border border-[var(--color-blue)] w-7 h-7"
                        />
                      )}
                      <div>
                        <div className="text-xs text-[var(--color-amber-light)] font-medium">
                          {c.name}
                        </div>
                        {c.message && (
                          <div className="font-[family-name:var(--font-hand)] text-sm text-[var(--color-gray)]">
                            &ldquo;{c.message}&rdquo;
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {!isClaimed && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setModalItem(item.id);
                  }}
                  className="flex-shrink-0 bg-[var(--color-coral)] text-white border-none rounded-lg px-4 py-2 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-wider cursor-pointer transition-all duration-200 hover:bg-[var(--color-amber)] hover:text-black hover:scale-105 self-center"
                  style={{ animation: "wiggle 3s ease-in-out infinite" }}
                >
                  Dibs
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* ===== MODAL ===== */}
      {modalItem && (
        <div
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-[1000] flex items-center justify-center p-5"
          onClick={() => setModalItem(null)}
        >
          <div
            className="bg-[#0a0a0a] border border-[var(--color-blue)]/20 rounded-2xl p-8 w-full max-w-[380px] animate-[fadeSlideUp_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold">
              Claim: {item?.name}
            </h3>
            <p className="text-sm text-[var(--color-gray)] mt-1 mb-6 font-light">
              You&apos;re bringing {item?.name.toLowerCase()}? Legend.
            </p>

            <label className="block text-xs font-semibold uppercase tracking-widest text-[var(--color-gray)] mb-1.5">
              Who are you?
            </label>
            <select
              value={selectedName}
              onChange={(e) => setSelectedName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-3 text-white text-sm mb-4 outline-none focus:border-[var(--color-blue)] transition-colors appearance-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%239CA3AF' viewBox='0 0 16 16'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 12px center",
              }}
            >
              <option value="">Select your name...</option>
              {GUESTS.map((g) => (
                <option key={g.short} value={g.short}>
                  {g.name}
                </option>
              ))}
            </select>

            <label className="block text-xs font-semibold uppercase tracking-widest text-[var(--color-gray)] mb-1.5">
              Leave a note (optional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. 'Mine will be the best one there'"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-3 text-white text-sm mb-4 outline-none focus:border-[var(--color-blue)] transition-colors resize-none h-20"
            />

            <div className="flex gap-3 mt-2">
              <button
                onClick={() => {
                  setModalItem(null);
                  setSelectedName("");
                  setMessage("");
                }}
                className="flex-1 py-3 rounded-xl border border-white/10 bg-transparent text-[var(--color-gray)] font-[family-name:var(--font-display)] text-sm font-semibold cursor-pointer transition-all hover:border-white/30 hover:text-white"
              >
                Nah
              </button>
              <button
                onClick={handleClaim}
                disabled={!selectedName || submitting}
                className="flex-[2] py-3 rounded-xl border-none bg-[var(--color-coral)] text-white font-[family-name:var(--font-display)] text-sm font-bold cursor-pointer transition-all hover:bg-[var(--color-amber)] hover:text-black disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {submitting ? "Claiming..." : "Claim it!"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== TOAST ===== */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-[var(--color-amber)] text-black font-[family-name:var(--font-display)] text-sm font-semibold px-6 py-3 rounded-xl z-[2000] shadow-[0_8px_30px_rgba(245,158,11,0.3)] whitespace-nowrap transition-all duration-500 ${
          toast
            ? "translate-y-0 opacity-100"
            : "translate-y-24 opacity-0 pointer-events-none"
        }`}
      >
        {toast}
      </div>
    </>
  );
}
