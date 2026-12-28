'use client';

import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, Check, ChevronRight, ClipboardList, Phone, RotateCcw, Sparkles, Plus, Minus } from 'lucide-react';
import CarArt from './car-art';
import { services } from './services';

const categories = ['Barchasi', 'Tashqi', 'Salon', 'Aromat'] as const;
type Category = typeof categories[number];
const money = (value: number) => new Intl.NumberFormat('uz-UZ').format(value) + ' UZS';

export default function Home() {
  const [category, setCategory] = useState<Category>('Barchasi');
  const [selected, setSelected] = useState<string[]>([]);
  const chosen = useMemo(() => services.filter(s => selected.includes(s.id)), [selected]);
  const total = chosen.reduce((sum, s) => sum + (s.price), 0);
  const visible = services.filter(s => category === 'Barchasi' || s.category === category);
  function toggle(id: string) {
    setSelected(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  }
  return (
    <main>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="Rodnoy Avtomoyka bosh sahifa">
            <span className="brand-mark">R</span>
            <span className="brand-text">RODNOY<small>AVTOMOYKA</small></span>
          </a>
          <nav className="desktop-nav" aria-label="Asosiy navigatsiya">
            <a href="#catalog">Vositalar</a>
            <a href="#calculator">Hisoblagich</a>
          </nav>
          <a className="phone-link" href="tel:+998936529393"><Phone size={17}/><span>+998 93 652 93 93</span></a>
        </div>
      </header>
      <div className="shell page-content" id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="gold-dot"/> RODNOY AVTOMOYKA</div>
            <h1>Avtomobilingizga<br/><span>puxta parvarish.</span></h1>
            <p>Kerakli vositalarni tanlang va xarajatni bir zumda hisoblang.</p>
            <a className="primary-btn" href="#catalog">Tanlashni boshlash <ArrowDown size={17}/></a>
          </div>
          <div className="hero-visual"><div className="visual-grid"/><CarArt/><div className="visual-caption"><span/> AUTO CARE STUDIO</div></div>
        </section>
        <section className="workspace" id="catalog">
          <div className="catalog">
            <div className="section-heading">
              <div><div className="overline">KATALOG</div><h2>Parvarish vositalari</h2></div>
              <span className="count-badge">{services.length} ta vosita</span>
            </div>
            <div className="filters" aria-label="Kategoriyalar">
              {categories.map(c => <button key={c} type="button" className={category === c ? 'filter active' : 'filter'} onClick={() => setCategory(c)} aria-pressed={category === c}>{c}</button>)}
            </div>
            <div className="cards">
              {visible.map(s => {
                const active = selected.includes(s.id);
                return <article key={s.id} className={'product-card' + (active ? ' selected' : '')}>
                  <div className="product-image"><img src={s.image} alt={s.name} loading="lazy"/></div>
                  <div className="product-info">
                    <span className="category-label">{s.category}</span>
                    <h3>{s.name}</h3>
                    <p>{s.description}</p>
                    <div className="card-bottom">
                      <strong >{money(s.price)}</strong>
                      <button type="button" className="add-btn" onClick={() => toggle(s.id)} aria-label={(active ? 'Tanlovdan chiqarish: ' : 'Tanlash: ') + s.name} aria-pressed={active}>
                        {active ? <Check size={18}/> : <Plus size={18}/>}
                      </button>
                    </div>
                  </div>
                </article>;
              })}
            </div>
          </div>
          <aside className="summary" id="calculator">
            <div className="summary-title"><span className="summary-icon"><ClipboardList size={20}/></span><div><div className="overline">KALKULYATOR</div><h2>Tanlovingiz</h2></div></div>
            <div className="summary-items">
              {chosen.length === 0 ? <div className="empty"><Sparkles size={23}/><p>Hali hech narsa tanlanmagan.</p><small>Katalogdan vosita qo‘shing.</small></div> :
                chosen.map(s => <div className="chosen-row" key={s.id}><div><span>{s.name}</span><strong>{money(s.price)}</strong></div><button type="button" onClick={() => toggle(s.id)} aria-label={s.name + ' ni olib tashlash'}><Minus size={16}/></button></div>)}
            </div>
            <div className="total" aria-live="polite"><span>Jami narx</span><strong>{money(total)}</strong></div>
            <button className="reset-btn" type="button" disabled={!selected.length} onClick={() => setSelected([])}><RotateCcw size={16}/> Tanlovni tozalash</button>
            <a className="contact-btn" href="tel:+998936529393"><Phone size={16}/> Bog‘lanish <ChevronRight size={16}/></a>
          </aside>
        </section>
        <footer className="footer"><span>RODNOY <b>AVTOMOYKA</b></span><a href="tel:+998936529393">+998 93 652 93 93 <ArrowRight size={14}/></a></footer>
      </div>
      <a className="mobile-total" href="#calculator"><span><ClipboardList size={18}/> Tanlov ({chosen.length})</span><strong>{money(total)} <ChevronRight size={17}/></strong></a>
    </main>
  );
}
