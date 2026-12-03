import { ChangeEvent, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, RotateCcw, Upload, X } from 'lucide-react';
import { ACCENT_PRESETS, BrandConfig } from '../data/tours';

interface BrandCustomizerDrawerProps {
  open: boolean;
  brand: BrandConfig;
  onClose: () => void;
  onUpdate: (patch: Partial<BrandConfig>) => void;
  onReset: () => void;
}

export function BrandCustomizerDrawer({
  open,
  brand,
  onClose,
  onUpdate,
  onReset,
}: BrandCustomizerDrawerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(brand, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${brand.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-whitelabel.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && typeof parsed.name === 'string') {
          onUpdate({
            name: parsed.name,
            tagline: typeof parsed.tagline === 'string' ? parsed.tagline : brand.tagline,
            registrationNo:
              typeof parsed.registrationNo === 'string'
                ? parsed.registrationNo
                : brand.registrationNo,
            phone: typeof parsed.phone === 'string' ? parsed.phone : brand.phone,
            whatsapp: typeof parsed.whatsapp === 'string' ? parsed.whatsapp : brand.whatsapp,
            email: typeof parsed.email === 'string' ? parsed.email : brand.email,
            mumbaiAddress:
              typeof parsed.mumbaiAddress === 'string'
                ? parsed.mumbaiAddress
                : brand.mumbaiAddress,
            accentHex:
              typeof parsed.accentHex === 'string' && /^#[0-9A-Fa-f]{6}$/.test(parsed.accentHex)
                ? parsed.accentHex
                : brand.accentHex,
          });
          setImportStatus('Brand configuration applied.');
        } else {
          setImportStatus('Invalid JSON file.');
        }
      } catch {
        setImportStatus('Could not parse JSON file.');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="White-Label Brand Customizer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#FAF6EF] text-[#1C1917] border-l border-[#1C1917]/12 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#1C1917]/10">
              <div>
                <h2 className="font-display text-2xl font-semibold leading-none">
                  White-Label Brand Studio
                </h2>
                <p className="text-xs text-[#57534E] mt-1">
                  Changes apply live across the entire webpage and WhatsApp quotes
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close brand customizer"
                className="h-9 w-9 rounded-lg border border-[#1C1917]/12 flex items-center justify-center text-[#1C1917] hover:bg-[#ECE3D5] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              <Field
                id="wl-name"
                label="Agency Brand Name"
                value={brand.name}
                onChange={(v) => onUpdate({ name: v })}
              />
              <Field
                id="wl-tagline"
                label="Hero Tagline"
                value={brand.tagline}
                onChange={(v) => onUpdate({ tagline: v })}
              />
              <Field
                id="wl-reg"
                label="HGO / IATA Registration Line"
                value={brand.registrationNo}
                onChange={(v) => onUpdate({ registrationNo: v })}
              />

              <div className="grid grid-cols-2 gap-3">
                <Field
                  id="wl-phone"
                  label="Office Phone"
                  value={brand.phone}
                  onChange={(v) => onUpdate({ phone: v })}
                />
                <Field
                  id="wl-whatsapp"
                  label="WhatsApp (with 91)"
                  value={brand.whatsapp}
                  onChange={(v) => onUpdate({ whatsapp: v })}
                />
              </div>

              <Field
                id="wl-email"
                label="Desk Email"
                value={brand.email}
                onChange={(v) => onUpdate({ email: v })}
              />
              <Field
                id="wl-address"
                label="Mumbai Office Address"
                value={brand.mumbaiAddress}
                onChange={(v) => onUpdate({ mumbaiAddress: v })}
              />

              {/* Accent Palette Presets + Native Color Picker */}
              <div className="pt-2 border-t border-[#1C1917]/10">
                <p className="text-xs font-medium text-[#44403C] mb-2.5">
                  Brand Accent Color
                </p>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {ACCENT_PRESETS.map((preset) => {
                    const selected =
                      brand.accentHex.toLowerCase() === preset.hex.toLowerCase();
                    return (
                      <button
                        key={preset.hex}
                        type="button"
                        onClick={() => onUpdate({ accentHex: preset.hex })}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer"
                        style={{
                          backgroundColor: selected ? '#ECE3D5' : '#FFFFFF',
                          border: `1px solid ${selected ? preset.hex : 'rgba(28,25,23,0.12)'}`,
                        }}
                      >
                        <span
                          className="h-4 w-4 rounded-sm shrink-0"
                          style={{ backgroundColor: preset.hex }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{preset.label}</span>
                      </button>
                    );
                  })}
                </div>

                <label className="flex items-center justify-between px-3 py-2 rounded-lg bg-white border border-[#1C1917]/12 text-xs cursor-pointer">
                  <span className="text-[#44403C]">Custom Hex Color</span>
                  <span className="flex items-center gap-2 font-mono tabular-nums text-[#1C1917]">
                    <span>{brand.accentHex.toUpperCase()}</span>
                    <input
                      type="color"
                      value={brand.accentHex}
                      onChange={(e) => onUpdate({ accentHex: e.target.value })}
                      className="h-6 w-8 cursor-pointer border-0 bg-transparent p-0"
                      aria-label="Pick custom brand accent color"
                    />
                  </span>
                </label>
              </div>

              {importStatus && (
                <p className="text-xs text-[#57534E] font-medium">{importStatus}</p>
              )}
            </div>

            {/* Footer Controls: Export / Import / Reset */}
            <div className="px-6 py-4 border-t border-[#1C1917]/10 bg-[#F2EADE] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white border border-[#1C1917]/12 text-[#1C1917] hover:bg-[#ECE3D5] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Export JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white border border-[#1C1917]/12 text-[#1C1917] hover:bg-[#ECE3D5] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Import</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImport}
                  className="hidden"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  onReset();
                  setImportStatus('Reset to default template.');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#57534E] hover:text-[#1C1917] transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-[#44403C] mb-1.5">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg bg-white border border-[#1C1917]/15 px-3 py-2 text-sm text-[#1C1917] focus:outline-none focus:border-[var(--brand-accent)]"
      />
    </div>
  );
}
