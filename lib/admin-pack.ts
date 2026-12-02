// jgnext:admin-pack — gerado do schema. Não edite à mão.
export type AgendaCfg = { model: string; dateField: string; timeField: string | null; clientNameField: string | null; statusField: string | null; statusOptions: string[]; relations: { field: string; model: string; label: string; person?: boolean }[] };
export const PACK: { agenda: AgendaCfg | null } = {
  "agenda": null
};
