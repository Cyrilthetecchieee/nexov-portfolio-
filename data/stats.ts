export interface StatItem {
  id: string;
  label: string;
  target: number;
  suffix: string;
  displayValue: string;
  confirmNote: string;
}

export const stats: StatItem[] = [
  {
    id: 'projects-delivered',
    label: 'Projects Delivered',
    target: 200,
    suffix: '+',
    displayValue: '200+',
    confirmNote: '[CONFIRM: all stats]',
  },
  {
    id: 'clients-worldwide',
    label: 'Clients Worldwide',
    target: 30,
    suffix: '+',
    displayValue: '30+',
    confirmNote: '[CONFIRM: all stats]',
  },
  {
    id: 'years-experience',
    label: 'Years Experience',
    target: 3,
    suffix: '+',
    displayValue: '3+',
    confirmNote: '[CONFIRM: all stats]',
  },
  {
    id: 'satisfaction-rate',
    label: 'Satisfaction Rate',
    target: 98,
    suffix: '%',
    displayValue: '98%',
    confirmNote: '[CONFIRM: all stats]',
  },
];
