export type Service = {
  id: string;
  name: string;
  description: string;
  category: 'Tashqi' | 'Salon' | 'Aromat';
  price: number;
  image: string;
};

// Narxlar UZS da. Narxlarni shu ro‘yxatda o‘zgartirish mumkin.
export const services: Service[] = [
  { id: 'matte', name: 'Polyrole Matte', description: 'Salon uchun mat parvarish vositasi.', category: 'Salon', price: 30, image: '/images/matte.jpg' },
  { id: 'lv', name: 'Quruq tuman "Louis Vuitton"', description: 'Salon uchun xushbo‘y hid.', category: 'Aromat', price: 30, image: '/images/lv.jpg' },
  { id: 'newcar', name: 'Quruq tuman "New Car"', description: 'Yangi avtomobil ifori.', category: 'Aromat', price: 35, image: '/images/new-car.jpg' },
  { id: 'nano', name: 'Nano Shampoo', description: 'Avtomobil kuzovi uchun nano-shampun.', category: 'Tashqi', price: 40, image: '/images/nano.jpg' },
  { id: 'carwell', name: 'Carwell Active ximiya', description: 'Kontaktsiz yuvish vositasi.', category: 'Tashqi', price: 25, image: '/images/carwell.jpg' },
  { id: 'leather', name: 'Charm tozaluvchi "Leather Cleaner"', description: 'Charm yuzalarni tozalash vositasi.', category: 'Salon', price: 30, image: '/images/extra.jpg' },
  { id: 'gely', name: 'Chernitel "Gely"', description: 'Shinalarni qoraytirish vositasi.', category: 'Tashqi', price: 20, image: '/images/gely.jpg' },
];
