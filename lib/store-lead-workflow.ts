import type {StoreStatus} from "./store-model";

export type LeadSnapshot={updated_at:string;status:StoreStatus;notes:string};
export type LeadDraft={saved:LeadSnapshot;status:StoreStatus;notes:string};
export function createLeadDraft(saved:LeadSnapshot):LeadDraft {
 return {saved:{updated_at:saved.updated_at,status:saved.status,notes:saved.notes},status:saved.status,notes:saved.notes};
}
export function hasLeadDraftChanges(draft:LeadDraft) {
 return draft.status!==draft.saved.status||draft.notes!==draft.saved.notes;
}
// Polling adopts new saved values only while the editor has no unsaved work.
export function reconcileLeadDraft(draft:LeadDraft,latest:LeadSnapshot) {
 return latest.updated_at!==draft.saved.updated_at&&!hasLeadDraftChanges(draft)?createLeadDraft(latest):draft;
}
