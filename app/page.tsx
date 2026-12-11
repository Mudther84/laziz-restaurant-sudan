'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Clock3, MapPin, Menu as MenuIcon, Minus, Plus, ShoppingBag, X } from 'lucide-react'

const categories = ['الكل', 'المشاوي', 'الوجبات', 'السندوتشات', 'المشروبات']
const dishes = [
  { name: 'وجبة دجاج مشوي', description: 'دجاجة متبّلة على الفحم، مع سلطة وعيش بلدي', price: 14500, category: 'المشاوي', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=85', tag: 'الأكثر طلباً' },
  { name: 'كباب لذيذ', description: 'كباب طري بتتبيلتنا الخاصة، بطاطس وسلطة', price: 18000, category: 'المشاوي', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85', tag: 'من الفحم' },
  { name: 'برغر لذيذ', description: 'لحم بقري، جبنة، خس وصوص لذيذ', price: 12000, category: 'السندوتشات', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85', tag: 'جديد' },
  { name: 'بيتزا الخضار', description: 'عجينة طازة، جبنة موزاريلا وخضار موسمية', price: 16000, category: 'الوجبات', image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85', tag: 'طازة يومياً' },
  { name: 'وجبة بروستد', description: 'قطع دجاج مقرمشة مع بطاطس وصوص', price: 13500, category: 'الوجبات', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'عصير مانجو', description: 'مانجو موسمية طازة، من غير إضافات', price: 4500, category: 'المشروبات', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=85', tag: 'طبيعي' },
]

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('الكل')
  const [cart, setCart] = useState<Record<string, number>>({})
  const [mobileMenu, setMobileMenu] = useState(false)
  const visibleDishes = useMemo(() => activeCategory === 'الكل' ? dishes : dishes.filter((dish) => dish.category === activeCategory), [activeCategory])
  const cartCount = Object.values(cart).reduce((sum, count) => sum + count, 0)

  function addToCart(name: string) {
    setCart((current) => ({ ...current, [name]: (current[name] ?? 0) + 1 }))
  }

  return (
    <main dir="rtl">
      <div className="announcement"><span>الطعم البتشتاق ليهو.. قريب منك</span><span className="announcement-dot" /> توصيل سريع داخل الخرطوم</div>
      <header className="site-header">
        <Link href="/" className="brand" aria-label="لذيذ - الصفحة الرئيسية"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/618152616_122099736153231894_5981490687015624185_n-Dbu0AzQVvzdbexp3QEXws3mc1Mgvvf.jpg" alt="شعار مطعم لذيذ" /></Link>
        <button className="mobile-menu-button" aria-label={mobileMenu ? 'إغلاق القائمة' : 'فتح القائمة'} onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <MenuIcon />}</button>
        <nav className={mobileMenu ? 'main-nav open' : 'main-nav'} aria-label="القائمة الرئيسية">
          <a href="#home" onClick={() => setMobileMenu(false)}>الرئيسية</a><a href="#menu" onClick={() => setMobileMenu(false)}>المنيو</a><a href="#about" onClick={() => setMobileMenu(false)}>عن لذيذ</a><a href="#contact" onClick={() => setMobileMenu(false)}>اتصل بينا</a>
        </nav>
        <div className="header-actions"><Link href="/login" className="login-link">دخول الحساب</Link><a className="cart-button" href="#menu" aria-label={`السلة، ${cartCount} أصناف`}><ShoppingBag size={18} /><span>السلة</span>{cartCount > 0 && <b>{cartCount}</b>}</a></div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content"><span className="eyebrow"><span className="red-dot" /> من قلب السودان.. بطعم ما بننسى</span><h1>اللمة بتحلى<br />مع <em>لذيذ</em></h1><p>أكل طازة، نكهة بترد الروح، وخدمة تفرّحك. جهّز نفسك.. الطلب البجيك سخن ما بتأخر.</p><div className="hero-buttons"><a className="button-primary" href="#menu">شوف المنيو <ArrowLeft size={18} /></a><a className="button-ghost" href="#about">حكاية لذيذ</a></div><div className="hero-note"><span className="hero-note-icon"><Clock3 size={17} /></span><span><strong>طازة ومظبوط</strong><small>نحضّر طلبك وقت ما تطلب</small></span></div></div>
        <div className="hero-image-wrap"><div className="hero-image" role="img" aria-label="دجاج مشوي طازج على الفحم" /><div className="hero-stamp"><span>الطعم</span><strong>لذيذ!</strong><span>من زمان</span></div><div className="hero-caption"><span className="caption-line" /><span>نكهة بتجمعنا</span></div></div>
      </section>

      <section className="menu-section" id="menu"><div className="section-heading"><div><span className="section-kicker">اختار البعجبك</span><h2>منيو <em>لذيذ</em></h2></div><p>كل لقمة حكاية.. اتفضل شوف الحاجات الطازة الليلة.</p></div>
        <div className="category-row" role="tablist" aria-label="تصنيفات المنيو">{categories.map((category) => <button key={category} role="tab" aria-selected={activeCategory === category} className={activeCategory === category ? 'category-chip active' : 'category-chip'} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
        <div className="food-grid">{visibleDishes.map((dish) => <article className="food-card" key={dish.name}><div className="food-photo"><img src={dish.image} alt={dish.name} loading="lazy" />{dish.tag && <span className="food-tag">{dish.tag}</span>}<button className="quick-add" aria-label={`أضف ${dish.name} للسلة`} onClick={() => addToCart(dish.name)}><Plus size={19} /></button></div><div className="food-details"><div><h3>{dish.name}</h3><p>{dish.description}</p></div><div className="food-bottom"><strong>{dish.price.toLocaleString('ar-SD')} <small>ج.س</small></strong>{cart[dish.name] ? <span className="item-count">في السلة: {cart[dish.name]}</span> : <button onClick={() => addToCart(dish.name)} className="add-text">أضف <Plus size={15} /></button>}</div></div></article>)}</div>
      </section>

      <section className="story-section" id="about"><div className="story-photo" role="img" aria-label="أكل طازج ومجهز بعناية" /><div className="story-copy"><span className="section-kicker">حكايتنا في طبق</span><h2>من مطبخنا<br />لـ <em>قلبك</em></h2><p>في لذيذ، بنؤمن إن الأكل الحلو ما بس بشبع.. بيلم الناس وبيصنع ذكريات. عشان كدا بنختار مكوناتنا بعناية، ونجهّز كل طلب كأنو لمة أهلنا.</p><a href="#contact" className="story-link">تعال زورنا <ArrowLeft size={17} /></a></div></section>
      <section className="location-strip" id="contact"><div className="location-icon"><MapPin size={22} /></div><div><strong>مستنينك في الخرطوم</strong><span>تعال سلّم علينا أو اطلب وجبتك هسع</span></div><a href="https://www.facebook.com/laziz.Sd" target="_blank" rel="noreferrer">تابعنا على فيسبوك <ArrowLeft size={16} /></a></section>
      <footer className="site-footer"><Link href="/" className="footer-brand">لذيذ <span>LAZIZ</span></Link><p>اللمة بتحلى مع لذيذ</p><div className="footer-links"><Link href="/login">دخول الحساب</Link><Link href="/register">حساب جديد</Link><Link href="/forgot-password">نسيت كلمة السر؟</Link></div><small>© ٢٠٢٦ مطعم لذيذ. كل الحقوق محفوظة.</small></footer>
      {cartCount > 0 && <div className="cart-toast" role="status"><ShoppingBag size={17} /> تمت إضافة طلبك للسلة <span>{cartCount}</span><button onClick={() => setCart({})} aria-label="إفراغ السلة"><Minus size={16} /></button></div>}
    </main>
  )
}
