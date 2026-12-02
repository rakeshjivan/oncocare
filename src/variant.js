// Which app this copy is. This repository builds the breast cancer variant of Mouthkind:
// the same engine, Shop, tracker and clinician plan, with the welcome, treatments,
// What to expect and Learn written for people having breast cancer treatment.
// Shared code is brought across from Mouthkind (remote "mouthkind"); breast-only code
// sits behind this flag so those merges stay clean.
export const VARIANT = "breast";
export const BREAST = VARIANT === "breast";
export const APP_NAME = BREAST ? "Breast Cancer and Oral Care" : "Mouthkind";
export const APP_SHORT = BREAST ? "Oral Care" : "Mouthkind";
