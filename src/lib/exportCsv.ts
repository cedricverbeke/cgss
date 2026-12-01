import type { Demande } from "@/lib/supabase";

const COLUMNS: { header: string; value: (d: Demande) => string }[] = [
  { header: "ID", value: (d) => d.short_id },
  { header: "Demandeur", value: (d) => d.demandeur },
  { header: "Date demande", value: (d) => d.date_demande ?? "" },
  { header: "Destinataires", value: (d) => d.destinataires ?? "" },
  { header: "Objet", value: (d) => d.objet ?? "" },
  { header: "Contenu", value: (d) => d.contenu ?? "" },
  { header: "Type de demande", value: (d) => d.type_demande ?? "" },
  { header: "Précisions", value: (d) => d.type_precision ?? "" },
  { header: "Pilote", value: (d) => d.pilote ?? "" },
  { header: "Sous-pilote", value: (d) => d.sous_pilote ?? "" },
  { header: "Priorité", value: (d) => (d.priorite ? "oui" : "non") },
  { header: "Niveau priorité", value: (d) => d.niveau_priorite ?? "" },
  { header: "Échéance", value: (d) => d.echeance ?? "" },
  { header: "Statut", value: (d) => d.statut ?? "" },
  { header: "Relance", value: (d) => (d.relance ? "oui" : "non") },
  { header: "Date relance", value: (d) => d.relance_date ?? "" },
  { header: "Pièce jointe", value: (d) => d.pj_name ?? "" },
  { header: "Observations", value: (d) => d.observations ?? "" },
];

const escapeCell = (v: string) => `"${(v ?? "").replace(/"/g, '""')}"`;

export function demandesToCsv(demandes: Demande[]): string {
  const header = COLUMNS.map((c) => escapeCell(c.header)).join(";");
  const rows = demandes.map((d) => COLUMNS.map((c) => escapeCell(c.value(d))).join(";"));
  return [header, ...rows].join("\r\n");
}
