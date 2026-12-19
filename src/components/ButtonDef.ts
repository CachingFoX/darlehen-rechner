export interface ButtonDef {
  icon: string;
  click: (index: number) => void;
  disabled: (index: number) => boolean;
}
