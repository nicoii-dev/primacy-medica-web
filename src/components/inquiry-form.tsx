"use client";

import { useMemo, useState } from "react";
import { Check, Copy, ExternalLink, Mail, MessageSquareText } from "lucide-react";

import { branches, clinic, treatments } from "@/data/clinic";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const treatmentOptions = treatments.map((treatment) => ({
  value: treatment.id,
  label: treatment.shortName,
}));

export function InquiryForm() {
  const [branchSlug, setBranchSlug] = useState<string>(branches[0]?.slug ?? "");
  const [treatment, setTreatment] = useState<string>("hemodialysis");
  const [scheduleNote, setScheduleNote] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const selectedBranch = useMemo(
    () => branches.find((branch) => branch.slug === branchSlug) ?? branches[0],
    [branchSlug]
  );

  const selectedTreatment = useMemo(
    () => treatmentOptions.find((option) => option.value === treatment)?.label ?? "Hemodialysis",
    [treatment]
  );

  const message = useMemo(() => {
    const schedule = scheduleNote.trim() || "Please let me know available schedules.";
    return [
      `Hello ${clinic.name} ${selectedBranch.name} Branch,`,
      "",
      "I would like to inquire about a dialysis slot.",
      `Preferred branch: ${selectedBranch.name}`,
      `Treatment type: ${selectedTreatment}`,
      `Preferred schedule note: ${schedule}`,
      "",
      "Please let me know the available slots and what I should prepare before visiting. Thank you.",
    ].join("\n");
  }, [scheduleNote, selectedBranch.name, selectedTreatment]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`Dialysis slot inquiry - ${selectedBranch.name} Branch`);
    const body = encodeURIComponent(message);
    return `mailto:${selectedBranch.email}?subject=${subject}&body=${body}`;
  }, [message, selectedBranch.email, selectedBranch.name]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = message;
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquareText className="h-5 w-5 text-primary" aria-hidden="true" />
          Prepare your message
        </CardTitle>
        <CardDescription>
          Select a branch and treatment, add a preferred schedule note, then send your inquiry.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="branch">Preferred branch</Label>
            <Select value={branchSlug} onValueChange={setBranchSlug}>
              <SelectTrigger id="branch" aria-label="Select a branch">
                <SelectValue placeholder="Select a branch" />
              </SelectTrigger>
              <SelectContent>
                {branches.map((branch) => (
                  <SelectItem key={branch.slug} value={branch.slug}>
                    {branch.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-base text-muted-foreground">
              Email will go to: <span className="font-medium text-foreground break-all">{selectedBranch.email}</span>
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="treatment">Treatment type</Label>
            <Select value={treatment} onValueChange={setTreatment}>
              <SelectTrigger id="treatment" aria-label="Select a treatment type">
                <SelectValue placeholder="Select treatment type" />
              </SelectTrigger>
              <SelectContent>
                {treatmentOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-base text-muted-foreground">
              HDF dialysis is available for a low additional fee.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="schedule-note">Preferred schedule note</Label>
          <Textarea
            id="schedule-note"
            value={scheduleNote}
            onChange={(event) => setScheduleNote(event.target.value)}
            placeholder="Example: Weekday mornings, or Monday/Wednesday/Friday afternoon. Please keep this general."
            maxLength={280}
          />
          <div className="flex items-center justify-between gap-4 text-base text-muted-foreground">
            <p>Keep it general. Do not include lab results or PhilHealth ID numbers.</p>
            <span>{scheduleNote.length}/280</span>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message-preview">Ready-to-send message</Label>
          <Textarea
            id="message-preview"
            value={message}
            readOnly
            className="min-h-[220px] bg-slate-50"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button type="button" onClick={handleCopy} className="sm:min-w-36">
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? "Copied" : "Copy message"}
          </Button>
          <Button asChild variant="outline">
            <a href={mailtoHref}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              Open Email
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={clinic.facebookUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Open Facebook
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
