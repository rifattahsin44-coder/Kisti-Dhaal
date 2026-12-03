import { useState } from "react";
import {
  Copy,
  Check,
  MessageSquare,
  ChevronLeft,
  Phone,
  MoreVertical,
  Plus,
  Mic,
  Wifi,
  BatteryFull,
  Signal,
  CheckCheck,
  Info,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { alerts, phoneData } from "@/data/mock";
import { usePrototype } from "@/components/kistidhal/state";
import { Bilingual, RiskChip, PageHeading, SectionTitle } from "@/components/kistidhal/common";
export function AlertPage() {
  const { cohortId } = usePrototype();
  const defaultArea =
    cohortId === "c3" ? "kanaighat" : cohortId === "c6" ? "mymensingh" : "sunamganj";
  const [areaId, setAreaId] = useState(defaultArea);
  const [channel, setChannel] = useState("SMS");
  const [copyState, setCopyState] = useState("idle");
  const alert = alerts.find((a) => a.areaId === areaId) ?? alerts[0];
  if (!alert) return null;
  async function copyMessage() {
    if (!alert) return;
    try {
      await navigator.clipboard.writeText(alert.message);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }
  return (
    <main className="container-page page-main enter-page">
      <PageHeading
        bn="কৃষকের জন্য বার্তা"
        en="Farmer Alert Preview"
        description="Preview simple, area-specific climate-risk communications."
        badge="PREVIEW ONLY · NOT SENT"
      />
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <section className="flex flex-col items-center rounded-2xl border bg-secondary/25 px-5 py-8 lg:col-span-5">
          <div className="segmented mb-7" aria-label="Message channel">
            {["SMS", "WhatsApp"].map((c) => (
              <Button
                key={c}
                variant="ghost"
                aria-pressed={channel === c}
                onClick={() => setChannel(c)}
                className="min-w-28 text-xs"
              >
                {c === "SMS" ? <MessageSquare size={14} /> : <Phone size={14} />} {c}
              </Button>
            ))}
          </div>
          <div className={`phone ${channel === "WhatsApp" ? "whatsapp" : ""}`}>
            <div className="phone-notch" />
            <div className="flex justify-between px-5 pb-3 pt-4 text-[10px] font-semibold">
              <span>{phoneData.time} · LTE</span>
              <span className="flex items-center gap-1">
                <Signal size={12} />
                <Wifi size={12} />
                <BatteryFull size={14} />
              </span>
            </div>
            <div className="chat-header flex items-center gap-2 border-y bg-background/50 px-3 py-3">
              <ChevronLeft size={18} className="text-primary" />
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <ShieldCheck size={18} />
              </span>
              <div className="flex-1">
                <p className="bn text-xs font-semibold">{phoneData.sender}</p>
                <p className="text-[8px] text-muted-foreground">{phoneData.senderNumber}</p>
              </div>
              <MoreVertical size={15} className="text-muted-foreground" />
            </div>
            <p className="mb-5 mt-7 text-center text-[10px] text-muted-foreground">
              {phoneData.date}
            </p>
            <div className="px-4">
              <div className="phone-bubble">
                <p>{alert.message}</p>
                <p className="mt-3 flex items-center justify-end gap-1 text-[9px] text-muted-foreground">
                  {phoneData.timestamp}
                  {channel === "WhatsApp" && <CheckCheck size={13} className="text-primary" />}
                </p>
              </div>
            </div>
            <p className="mt-5 mb-4 px-4 text-center text-[11px] text-muted-foreground">
              Preview only · No message is sent
            </p>
            <div className="compose-preview" aria-hidden="true">
              <Plus size={16} />
              <span>{channel === "SMS" ? "Text message · SMS" : "Message"}</span>
              <Mic size={16} />
            </div>
            <div className="absolute bottom-3 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-foreground/60" />
          </div>
          <p className="mt-6 flex items-center gap-2 text-[11px] text-muted-foreground">
            <ShieldCheck size={14} className="text-primary" />
            সহজ ভাষা। স্পষ্ট করণীয়। কোনো অননুমোদিত প্রতিশ্রুতি নয়।
          </p>
        </section>
        <div className="space-y-6 lg:col-span-7">
          <section className="panel">
            <SectionTitle
              bn="বার্তার এলাকা নির্বাচন"
              en="Message settings"
              icon={<MessageSquare size={18} />}
            />
            <label htmlFor="alert-area" className="mb-2 block">
              <Bilingual bn="ঋণগ্রহীতা গোষ্ঠী" en="Farmer cohort" />
            </label>
            <select
              id="alert-area"
              aria-label="Farmer cohort"
              value={areaId}
              onChange={(e) => {
                setAreaId(e.target.value);
                setCopyState("idle");
              }}
            >
              {alerts.map((a) => (
                <option key={a.areaId} value={a.areaId}>
                  {a.bn} · {a.en}
                </option>
              ))}
            </select>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Predefined area-level risk</span>
              <RiskChip tier={alert.tier} />
            </div>
          </section>
          <section className="panel">
            <SectionTitle bn="বার্তার কাঠামো" en="Message template" />
            <div className="template-parts bn rounded-xl border bg-background p-5 text-sm leading-9">
              আপনার এলাকায় (
              <span className="rounded-md bg-secondary px-2 py-1 font-medium text-primary">
                {alert.bn}
              </span>
              ) জলবায়ু ঝুঁকি{" "}
              <span
                className={`rounded-md px-2 py-1 ${alert.tier === "High" ? "bg-high-tint text-high" : "bg-low-tint text-low"}`}
              >
                {alert.tier === "High" ? "উচ্চ" : "কম"}
              </span>
              ।{" "}
              <span className="rounded-md bg-moderate-tint px-2 py-1 text-banner-foreground">
                {alert.action}
              </span>
              । পরবর্তী কিস্তির তারিখ:{" "}
              <span className="rounded-md border bg-card px-2 py-1">{alert.due}</span>।
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-muted-foreground">
              {[
                ["Area", "bg-secondary"],
                ["Risk level", alert.tier === "High" ? "bg-high-tint" : "bg-low-tint"],
                ["Recommended action", "bg-moderate-tint"],
                ["Due-date guidance", "bg-background border"],
              ].map(([text, bg]) => (
                <span key={text} className="flex items-center gap-1.5">
                  <span className={`h-2.5 w-2.5 rounded-sm ${bg}`} />
                  {text}
                </span>
              ))}
            </div>
          </section>
          <section className="panel">
            <div className="mb-4 flex items-center justify-between">
              <Bilingual bn="সম্পূর্ণ বার্তা" en="Predefined Bangla alert" />
              <span className="pill bg-background text-muted-foreground">Synthetic</span>
            </div>
            <p
              className="bn rounded-xl border-l-4 border-primary bg-secondary/35 p-4 text-base leading-8"
              data-testid="alert-message"
            >
              {alert.message}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 border-t pt-4">
              <Button
                variant={copyState === "copied" ? "outline" : "default"}
                onClick={copyMessage}
              >
                {copyState === "copied" ? <Check /> : <Copy />}
                <Bilingual
                  bn={copyState === "copied" ? "বার্তা কপি হয়েছে" : "বার্তা কপি করুন"}
                  en={copyState === "copied" ? "Message copied" : "Copy message"}
                  className={copyState === "copied" ? "" : "[&_.en]:text-primary-foreground/75"}
                />
              </Button>
              <span
                role="status"
                className={
                  copyState === "failed" ? "text-xs text-critical" : "text-xs text-primary"
                }
              >
                {copyState === "copied"
                  ? "Copied to clipboard."
                  : copyState === "failed"
                    ? "Clipboard unavailable. Select and copy the message above."
                    : ""}
              </span>
            </div>
          </section>
          <div className="flex items-start gap-3 text-[11px] leading-6 text-muted-foreground">
            <Info size={17} className="mt-1 shrink-0" />
            <p>
              In the full product, an LLM only drafts the short Bangla message. All risk scoring and
              repayment-planning logic remain deterministic and rule-based.{" "}
              <span className="font-medium text-primary">
                No AI or message-sending service is implemented in this prototype.
              </span>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
