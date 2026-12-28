# Rodnoy Avtomoyka

Next.js + TypeScript + Tailwind CSS asosidagi statik katalog va narx kalkulyatori.

## Ishga tushirish

Node.js 20.9 yoki yangiroq versiya kerak.

```bash
npm install
npm run dev
```

Brauzerda http://localhost:3000 manzilini oching.

## Statik sayt yaratish

```bash
npm run build
```

Natija `out/` papkasiga yoziladi. Uni statik hostingga joylashtirish mumkin. Backend talab qilinmaydi.

## Narxlar va rasmlar

`app/services.ts` faylida nomlar, kategoriyalar va narxlar joylashgan. Narxlar foydalanuvchi bergan qiymatlar asosida UZS birligida kiritilgan. Masalan, 30 qiymati 30 UZS sifatida ko‘rsatiladi. Rasmlar `public/images/` ichida.

Tanlov brauzer xotirasida sahifa ochiq turgan paytda saqlanadi. Sahifa yangilanganda tozalanadi. Telefon tugmasi bannerda ko‘rsatilgan raqamga qo‘ng‘iroq qiladi.

Alohida rodnoy-static papkasi Next.js yig‘ilishini talab qilmaydigan brauzer ko‘rinishidir. Next.js ning rasmiy statik natijasini olish uchun npm run build buyrug‘ini ishlating.
