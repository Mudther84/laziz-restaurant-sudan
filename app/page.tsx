'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Clock3, MapPin, Menu as MenuIcon, Minus, Plus, ShoppingBag, X } from 'lucide-react'

const categories = ['الكل', 'السوداني', 'المشاوي', 'الوجبات', 'السندوتشات', 'الفطور', 'المشروبات', 'الحلويات']
const dishes = [
  { name: 'وجبة دجاج مشوي', description: 'دجاجة متبّلة على الفحم، مع سلطة وعيش بلدي', price: 14500, category: 'المشاوي', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=85', tag: 'الأكثر طلباً' },
  { name: 'كباب لذيذ', description: 'كباب طري بتتبيلتنا الخاصة، بطاطس وسلطة', price: 18000, category: 'المشاوي', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85', tag: 'من الفحم' },
  { name: 'برغر لذيذ', description: 'لحم بقري، جبنة، خس وصوص لذيذ', price: 12000, category: 'السندوتشات', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85', tag: 'جديد' },
  { name: 'بيتزا الخضار', description: 'عجينة طازة، جبنة موزاريلا وخضار موسمية', price: 16000, category: 'الوجبات', image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85', tag: 'طازة يومياً' },
  { name: 'وجبة بروستد', description: 'قطع دجاج مقرمشة مع بطاطس وصوص', price: 13500, category: 'الوجبات', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'عصير مانجو', description: 'مانجو موسمية طازة، من غير إضافات', price: 4500, category: 'المشروبات', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=85', tag: 'طبيعي' },
  { name: 'شية غنم', description: 'قطع لحم غنم طرية مشوية على الفحم', price: 15500, category: 'المشاوي', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85', tag: 'من الفحم' },
  { name: 'شيش طاووق', description: 'دجاج متبّل ومشوي مع خضار طازة', price: 13000, category: 'المشاوي', image: 'https://images.unsplash.com/photo-1532634896-26909d0d4b09?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'ريش ضاني', description: 'ريش ضاني متبّلة، مشوية ومستوية مظبوط', price: 21000, category: 'المشاوي', image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=85', tag: 'اختيار الشيف' },
  { name: 'نصف دجاجة على الفحم', description: 'نصف دجاجة مع بطاطس وسلطة خضراء', price: 9000, category: 'المشاوي', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=75&sat=-20', tag: '' },
  { name: 'سمك دنيس مشوي', description: 'سمك دنيس بتتبيلة الليمون والكمون', price: 17500, category: 'الوجبات', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85', tag: 'طازة' },
  { name: 'كبدة على الفحم', description: 'كبدة متبّلة، بصل وفلفل مشوي', price: 8500, category: 'المشاوي', image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'ملاح بامية', description: 'بامية سودانية مطبوخة على نار هادية', price: 6500, category: 'السوداني', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', tag: 'بيتي' },
  { name: 'عصيدة وملاح تقلية', description: 'عصيدة بيضاء مع تقلية سودانية غنية', price: 7000, category: 'السوداني', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=75&sat=-10', tag: 'طعم البلد' },
  { name: 'كسرة وملاح روب', description: 'كسرة طازة مع ملاح روب بطعم البيت', price: 6000, category: 'السوداني', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80&h=700', tag: '' },
  { name: 'فول سوداني', description: 'فول مدمّس بالزيت والكمون والشطة', price: 5000, category: 'الفطور', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85&sat=-30', tag: 'فطور بلدي' },
  { name: 'طعمية بالسمسم', description: 'طعمية مقرمشة مع سلطة وطحينة', price: 4500, category: 'الفطور', image: 'https://images.unsplash.com/photo-1593001874117-c99c800e3eb8?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'شاورما دجاج', description: 'دجاج متبّل ملفوف مع ثوم ومخلل', price: 9000, category: 'السندوتشات', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=85', tag: 'جديد' },
  { name: 'شاورما لحم', description: 'شرائح لحم مع صوص طحينة وخضار', price: 12000, category: 'السندوتشات', image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'سندوتش كفتة', description: 'كفتة مشوية مع طماطم وبصل في عيش طازة', price: 10000, category: 'السندوتشات', image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'سندوتش فلافل', description: 'فلافل مقرمشة مع طحينة وخضار', price: 5000, category: 'السندوتشات', image: 'https://images.unsplash.com/photo-1593001874117-c99c800e3eb8?auto=format&fit=crop&w=900&q=80&sat=-15', tag: '' },
  { name: 'بطاطس كرنشي', description: 'بطاطس مقرمشة مع صوص البيت', price: 4500, category: 'الوجبات', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'مكرونة بالبشاميل', description: 'طبقات مكرونة وصوص بشاميل كريمي', price: 10500, category: 'الوجبات', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'أرز بخاري بالدجاج', description: 'أرز متبّل وجزر مع دجاج طري', price: 8000, category: 'الوجبات', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'كفتة بالطحينة', description: 'كفتة لحم بالصوص، مع أرز وسلطة', price: 11500, category: 'الوجبات', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80&sat=-10', tag: '' },
  { name: 'سلطة خضراء', description: 'خضار مقرمش مع ليمون وزيت زيتون', price: 4000, category: 'الوجبات', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85', tag: 'خفيفة' },
  { name: 'عصير قمر الدين', description: 'مشمش مركز بطعم رمضاني منعش', price: 4000, category: 'المشروبات', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=80&sat=10', tag: '' },
  { name: 'كركديه بارد', description: 'كركديه سوداني منعش ومثلّج', price: 3500, category: 'المشروبات', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85', tag: 'بارد' },
  { name: 'ليمون بالنعناع', description: 'ليمون طازة ونعناع، منعش وخفيف', price: 4000, category: 'المشروبات', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'موهيتو سوداني', description: 'ليمون ونعناع وصودا باردة', price: 5500, category: 'المشروبات', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=85', tag: 'منعش' },
  { name: 'شاي كرك', description: 'شاي بالحليب والهيل، على أصوله', price: 2500, category: 'المشروبات', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'كيكة شوكولاتة', description: 'كيكة غنية بالشوكولاتة وصوص كاكاو', price: 6500, category: 'الحلويات', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85', tag: 'حلوة' },
  { name: 'بقلاوة بالفستق', description: 'رقائق مقرمشة مع فستق وشيرة خفيفة', price: 5000, category: 'الحلويات', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=85', tag: '' },
  { name: 'بسبوسة بالقشطة', description: 'بسبوسة طرية بالقشطة والشيرة', price: 4500, category: 'الحلويات', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85', tag: '' },
]

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('الكل')
  const [cart, setCart] = useState<Record<string, number>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [orderConfirmed, setOrderConfirmed] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const cartTriggerRef = useRef<HTMLButtonElement>(null)
  const cartCloseButtonRef = useRef<HTMLButtonElement>(null)
  const cartDialogRef = useRef<HTMLElement>(null)
  const hasOpenedCart = useRef(false)
  const visibleDishes = useMemo(() => activeCategory === 'الكل' ? dishes : dishes.filter((dish) => dish.category === activeCategory), [activeCategory])
  const cartItems = dishes.filter((dish) => cart[dish.name] > 0)
  const cartCount = Object.values(cart).reduce((sum, count) => sum + count, 0)
  const cartTotal = cartItems.reduce((sum, dish) => sum + dish.price * cart[dish.name], 0)

  function addToCart(name: string) {
    setOrderConfirmed(false)
    setCart((current) => ({ ...current, [name]: (current[name] ?? 0) + 1 }))
  }

  function changeQuantity(name: string, amount: number) {
    setOrderConfirmed(false)
    setCart((current) => {
      const next = { ...current }
      const quantity = (next[name] ?? 0) + amount
      if (quantity <= 0) delete next[name]
      else next[name] = quantity
      return next
    })
  }

  useEffect(() => {
    if (!cartOpen) {
      if (hasOpenedCart.current) cartTriggerRef.current?.focus()
      hasOpenedCart.current = false
      return
    }

    hasOpenedCart.current = true
    cartCloseButtonRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCartOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const focusableElements = cartDialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
      if (!focusableElements?.length) return
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [cartOpen])

  return (
    <main dir="rtl">
      <div className="announcement"><span>الطعم البتشتاق ليهو.. قريب منك</span><span className="announcement-dot" /> توصيل سريع داخل الخرطوم</div>
      <header className="site-header">
        <Link href="/" className="brand" aria-label="لذيذ - الصفحة الرئيسية"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/618152616_122099736153231894_5981490687015624185_n-Dbu0AzQVvzdbexp3QEXws3mc1Mgvvf.jpg" alt="شعار مطعم لذيذ" /></Link>
        <button className="mobile-menu-button" aria-label={mobileMenu ? 'إغلاق القائمة' : 'فتح القائمة'} onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <MenuIcon />}</button>
        <nav className={mobileMenu ? 'main-nav open' : 'main-nav'} aria-label="القائمة الرئيسية">
          <a href="#home" onClick={() => setMobileMenu(false)}>الرئيسية</a><a href="#menu" onClick={() => setMobileMenu(false)}>المنيو</a><a href="#about" onClick={() => setMobileMenu(false)}>عن لذيذ</a><a href="#contact" onClick={() => setMobileMenu(false)}>اتصل بينا</a>
        </nav>
        <div className="header-actions"><Link href="/login" className="login-link">دخول الحساب</Link><button ref={cartTriggerRef} type="button" className="cart-button" aria-label={`السلة، ${cartCount} أصناف`} aria-expanded={cartOpen} aria-controls={cartOpen ? 'shopping-cart' : undefined} onClick={() => setCartOpen(true)}><ShoppingBag size={18} /><span>السلة</span>{cartCount > 0 && <b>{cartCount}</b>}</button></div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content"><span className="eyebrow"><span className="red-dot" /> من قلب السودان.. بطعم ما بننسى</span><h1>اللمة بتحلى<br />مع <em>لذيذ</em></h1><p>أكل طازة، نكهة بترد الروح، وخدمة تفرّحك. جهّز نفسك.. الطلب البجيك سخن ما بتأخر.</p><div className="hero-buttons"><a className="button-primary" href="#menu">شوف المنيو <ArrowLeft size={18} /></a><a className="button-ghost" href="#about">حكاية لذيذ</a></div><div className="hero-note"><span className="hero-note-icon"><Clock3 size={17} /></span><span><strong>طازة ومظبوط</strong><small>نحضّر طلبك وقت ما تطلب</small></span></div></div>
        <div className="hero-image-wrap"><div className="hero-image" role="img" aria-label="دجاج مشوي طازج على الفحم" /><div className="hero-stamp"><span>الطعم</span><strong>لذيذ!</strong><span>من زمان</span></div><div className="hero-caption"><span className="caption-line" /><span>نكهة بتجمعنا</span></div></div>
      </section>

      <section className="menu-section" id="menu"><div className="section-heading"><div><span className="section-kicker">اختار البعجبك</span><h2>منيو <em>لذيذ</em></h2></div><p>{dishes.length.toLocaleString('ar-SD')} صنف.. كل لقمة حكاية، والحاجات الطازة حاضرة الليلة.</p></div>
        <div className="category-row" role="tablist" aria-label="تصنيفات المنيو">{categories.map((category) => <button key={category} role="tab" aria-selected={activeCategory === category} className={activeCategory === category ? 'category-chip active' : 'category-chip'} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
        <div className="food-grid">{visibleDishes.map((dish) => <article className="food-card" key={dish.name}><div className="food-photo"><img src={dish.image} alt={dish.name} loading="lazy" />{dish.tag && <span className="food-tag">{dish.tag}</span>}<button className="quick-add" aria-label={`أضف ${dish.name} للسلة`} onClick={() => addToCart(dish.name)}><Plus size={19} /></button></div><div className="food-details"><div><h3>{dish.name}</h3><p>{dish.description}</p></div><div className="food-bottom"><strong>{dish.price.toLocaleString('ar-SD')} <small>ج.س</small></strong>{cart[dish.name] ? <span className="item-count">في السلة: {cart[dish.name]}</span> : <button onClick={() => addToCart(dish.name)} className="add-text">أضف <Plus size={15} /></button>}</div></div></article>)}</div>
      </section>

      <section className="story-section" id="about"><div className="story-photo" role="img" aria-label="أكل طازج ومجهز بعناية" /><div className="story-copy"><span className="section-kicker">حكايتنا في طبق</span><h2>من مطبخنا<br />لـ <em>قلبك</em></h2><p>في لذيذ، بنؤمن إن الأكل الحلو ما بس بشبع.. بيلم الناس وبيصنع ذكريات. عشان كدا بنختار مكوناتنا بعناية، ونجهّز كل طلب كأنو لمة أهلنا.</p><a href="#contact" className="story-link">تعال زورنا <ArrowLeft size={17} /></a></div></section>
      <section className="location-strip" id="contact"><div className="location-icon"><MapPin size={22} /></div><div><strong>مستنينك في الخرطوم</strong><span>تعال سلّم علينا أو اطلب وجبتك هسع</span></div><a href="https://www.facebook.com/laziz.Sd" target="_blank" rel="noreferrer">تابعنا على فيسبوك <ArrowLeft size={16} /></a></section>
      <footer className="site-footer"><Link href="/" className="footer-brand">لذيذ <span>LAZIZ</span></Link><p>اللمة بتحلى مع لذيذ</p><div className="footer-links"><Link href="/login">دخول الحساب</Link><Link href="/register">حساب جديد</Link><Link href="/forgot-password">نسيت كلمة السر؟</Link></div><small>© ٢٠٢٦ مطعم لذيذ. كل الحقوق محفوظة.</small></footer>
      {cartOpen && <div className="cart-overlay"><button type="button" className="cart-scrim" aria-label="إغلاق سلة المشتريات" onClick={() => setCartOpen(false)} /><aside ref={cartDialogRef} id="shopping-cart" className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title"><header className="cart-header"><div><span className="section-kicker">طلبك جاهز؟</span><h2 id="cart-title">سلة المشتريات</h2></div><button ref={cartCloseButtonRef} type="button" className="cart-close" onClick={() => setCartOpen(false)} aria-label="إغلاق السلة"><X size={20} /></button></header>{cartItems.length > 0 ? <><div className="cart-items">{cartItems.map((dish) => <article className="cart-item" key={dish.name}><img src={dish.image} alt={dish.name} /><div className="cart-item-info"><h3>{dish.name}</h3><strong>{(dish.price * cart[dish.name]).toLocaleString('ar-SD')} <small>ج.س</small></strong><div className="cart-quantity"><button type="button" onClick={() => changeQuantity(dish.name, -1)} aria-label={`تقليل ${dish.name}`}><Minus size={14} /></button><span>{cart[dish.name]}</span><button type="button" onClick={() => changeQuantity(dish.name, 1)} aria-label={`زيادة ${dish.name}`}><Plus size={14} /></button></div></div></article>)}</div><footer className="cart-summary"><div className="cart-total-row"><span>الإجمالي</span><strong>{cartTotal.toLocaleString('ar-SD')} <small>ج.س</small></strong></div><p>رسوم التوصيل بتتحدد عند تأكيد الطلب.</p><button type="button" className="button-primary cart-checkout" onClick={() => setOrderConfirmed(true)}>تأكيد الطلب <ArrowLeft size={17} /></button>{orderConfirmed && <p className="cart-demo-note" role="status">دي تجربة للواجهة بس؛ الطلب ما اتبعت للمطعم.</p>}</footer></> : <div className="cart-empty"><ShoppingBag size={28} /><h3>السلة فاضية هسع</h3><p>اختار وجبتك المفضلة ونجهزها ليك.</p><button type="button" className="button-primary" onClick={() => setCartOpen(false)}>تصفح المنيو <ArrowLeft size={17} /></button></div>}</aside></div>}
    </main>
  )
}
