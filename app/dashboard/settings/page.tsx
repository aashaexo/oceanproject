"use client";

import { useState } from "react";
import GlowCard from "@/components/shared/GlowCard";
import { Copy, Check } from "lucide-react";

export default function SettingsPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("0x1234...5678");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-[var(--text-white)] mb-2">
        Settings
      </h1>
      <p className="text-[var(--text-gray)] mb-8">
        Manage your profile and preferences
      </p>

      {/* Profile Section */}
      <GlowCard className="p-6 mb-6">
        <h2 className="text-xl font-semibold text-[var(--text-white)] mb-4">
          Profile
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-white)] mb-2">
              Display Name
            </label>
            <input
              type="text"
              defaultValue="vibecoder.eth"
              className="w-full px-4 py-2 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)] text-[var(--text-white)] focus:outline-none focus:border-[var(--border-hover)]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-white)] mb-2">
              Bio
            </label>
            <textarea
              rows={4}
              defaultValue="Building awesome apps on Ocean"
              className="w-full px-4 py-2 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)] text-[var(--text-white)] focus:outline-none focus:border-[var(--border-hover)]"
            />
          </div>
          <button className="px-4 py-2 rounded-lg bg-[var(--primary)] text-[var(--text-white)] hover:bg-[var(--primary-light)] transition-colors">
            Save Changes
          </button>
        </div>
      </GlowCard>

      {/* Connected Wallet */}
      <GlowCard className="p-6 mb-6">
        <h2 className="text-xl font-semibold text-[var(--text-white)] mb-4">
          Connected Wallet
        </h2>
        <div className="flex items-center justify-between p-4 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)]">
          <div>
            <p className="text-sm text-[var(--text-muted)] mb-1">Address</p>
            <p className="text-sm mono text-[var(--text-white)]">0x1234...5678</p>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[var(--green)]" />
                <span className="text-sm text-[var(--green)]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[var(--text-muted)]" />
                <span className="text-sm text-[var(--text-white)]">Copy</span>
              </>
            )}
          </button>
        </div>
        <button 
          onClick={(e) => e.preventDefault()}
          className="mt-4 px-4 py-2 rounded-lg border border-[var(--border)] text-[var(--text-white)] hover:border-[var(--border-hover)] transition-colors cursor-default"
        >
          Disconnect Wallet
        </button>
      </GlowCard>

      {/* Notification Preferences */}
      <GlowCard className="p-6 mb-6">
        <h2 className="text-xl font-semibold text-[var(--text-white)] mb-4">
          Notification Preferences
        </h2>
        <div className="space-y-4">
          {[
            { label: "Email notifications", checked: true },
            { label: "Push notifications", checked: false },
            { label: "App updates", checked: true },
            { label: "Community activity", checked: true },
          ].map((pref) => (
            <label
              key={pref.label}
              className="flex items-center justify-between cursor-pointer"
            >
              <span className="text-[var(--text-white)]">{pref.label}</span>
              <input
                type="checkbox"
                defaultChecked={pref.checked}
                className="w-5 h-5 rounded border-[var(--border)] bg-[var(--bg-card-hover)] text-[var(--primary)] focus:ring-[var(--primary)]"
              />
            </label>
          ))}
        </div>
      </GlowCard>

      {/* Connected Platforms */}
      <GlowCard className="p-6">
        <h2 className="text-xl font-semibold text-[var(--text-white)] mb-4">
          Connected Platforms
        </h2>
        <div className="space-y-3">
          {["Lovable", "Bolt", "Replit", "Cursor"].map((platform) => (
            <div
              key={platform}
              className="flex items-center justify-between p-4 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)]"
            >
              <span className="text-[var(--text-white)]">{platform}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[var(--green)]">Connected</span>
                <button className="text-xs text-[var(--red)] hover:underline">
                  Disconnect
                </button>
              </div>
            </div>
          ))}
        </div>
      </GlowCard>
    </div>
  );
}
