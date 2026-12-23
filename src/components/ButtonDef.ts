export interface ButtonDef {
  icon: string;
  click: (monthId: string) => void;
  disabled: (monthId: string) => boolean;
}
