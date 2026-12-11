'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

type AuthMode = 'login' | 'register' | 'recovery'

const copy = {
  login: { eyebrow: 'أهلاً بيك تاني', title: 'نورت لذيذ', description: 'سجّل دخولك عشان تتابع طلباتك وتستمتع بلمة لذيذ.', button: 'دخول', prompt: 'ما عندك حساب؟', link: 'اعمل حساب جديد' },
  register: { eyebrow: 'حساب جديد', title: 'يلا نبدأ', description: 'سجّل بياناتك وخليك قريب من كل الحاجات الحلوة.', button: 'إنشاء حساب', prompt: 'عندك حساب؟', link: 'سجّل دخول' },
  recovery: { eyebrow: 'ما مشكلة', title: 'نرجّعك لحسابك', description: 'اكتب بريدك الإلكتروني وحنرسل ليك تعليمات استعادة كلمة السر.', button: 'أرسل رابط الاستعادة', prompt: 'افتكرت كلمة السر؟', link: 'الرجوع للدخول' },
}

export function AuthScreen({ mode }: { mode: AuthMode }) {
  const [submitted, setSubmitted] = useState(false)
  const content = copy[mode]
  return <main className="auth-page" dir="rtl"><Link href="/" className="auth-back"><ArrowRight size={18} /> الرجوع للموقع</Link><section className="auth-shell"><div className="auth-brand-panel"><Link href="/" className="auth-logo"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/618152616_122099736153231894_5981490687015624185_n-Dbu0AzQVvzdbexp3QEXws3mc1Mgvvf.jpg" alt="شعار مطعم لذيذ" /></Link><div className="auth-panel-copy"><span>أكل بيلمنا</span><h2>لمة الأهل<br />وطعم <em>لذيذ</em></h2><p>يا مرحب بيك في بيتك التاني.</p></div><div className="auth-panel-bottom">الطعم البتشتاق ليهو.. قريب منك</div></div><div className="auth-form-side"><div className="auth-form-wrap"><span className="auth-eyebrow">{content.eyebrow}</span><h1>{content.title}</h1><p className="auth-description">{content.description}</p>{submitted ? <div className="success-message" role="status"><CheckCircle2 size={24} /><div><strong>{mode === 'recovery' ? 'راجع بريدك يا زول' : 'تمام يا زول!'}</strong><span>{mode === 'recovery' ? 'لو البريد مسجل، حتوصلك رسالة فيها خطوات الاستعادة.' : 'دي واجهة تجريبية؛ تسجيل الحساب غير مربوط بخادم.'}</span></div></div> : <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>{mode === 'register' && <label>الاسم الكامل<input name="name" placeholder="مثلاً: آمنة محمد" autoComplete="name" required /></label>}<label>البريد الإلكتروني<input name="email" type="email" placeholder="name@example.com" autoComplete="email" required /></label>{mode !== 'recovery' && <label>كلمة السر<input name="password" type="password" placeholder="٨ أحرف على الأقل" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={8} required /></label>}{mode === 'login' && <div className="form-options"><label className="remember-option"><input type="checkbox" /> خليني متذكر</label><Link href="/forgot-password">نسيت كلمة السر؟</Link></div>}<button type="submit" className="auth-submit">{content.button}<ArrowRight size={17} /></button><p className="demo-note">واجهة تجريبية فقط — ما بنحفظ بياناتك ولا بنرسلها لأي مكان.</p></form>}<div className="auth-switch">{content.prompt} <Link href={mode === 'login' ? '/register' : '/login'}>{content.link}</Link></div>{mode === 'register' && <p className="auth-terms">بإنشاء حسابك، إنت موافق على شروط الاستخدام وسياسة الخصوصية.</p>}</div></div></section></main>
}
