export interface StatItem {
  id: string;
  label: string;
  target: number;
  suffix: string;
  displayValue: string;
}

export const stats: StatItem[] = [
  {
    id: 'projects-delivered',
    label: 'Projects Delivered',
    target: 200,
    suffix: '+',
    displayValue: '200+',
  },
  {
    id: 'clients-worldwide',
    label: 'Clients Worldwide',
    target: 30,
    suffix: '+',
    displayValue: '30+',
  },
  {
    id: 'years-experience',
    label: 'Years Experience',
    target: 3,
    suffix: '+',
    displayValue: '3+',
  },
  {
    id: 'satisfaction-rate',
    label: 'Satisfaction Rate',
    target: 98,
    suffix: '%',
    displayValue: '98%',
  },
];
