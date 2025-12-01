
export type Branch = {
  id: string;
  name: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
  ceo: string;
  description: string;
  url: string;
  isMosque?: boolean;
  isSchool?: boolean;
};

export const branches: Branch[] = [
    {
    id: '1',
    name: 'MAS raleigh',
    city: 'Raleigh',
    state: 'NC',
    lat: 35.7796,
    lng: -78.6382,
    ceo: 'Hatem Tageldin',
    description: 'Main branch located in Raleigh.',
    url: 'https://masraleigh.org/'
    },
    {
    id: '2',
    name: 'MAS charlotte',
    city: 'Charlotte',
    state: 'NC',
    lat: 35.2271,
    lng: -80.8431,
    ceo: 'Ali Hida',
    description: 'Branch located in Charlotte.',
    url: 'https://www.mascharlotte.net/'
    }
];