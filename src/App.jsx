import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight,
  Leaf, MapPin, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, X,
} from 'lucide-react'

const instagram = 'https://www.instagram.com/re_love.studio/'
const photo = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`
const initialProducts = [
  { id: 'coat', name: 'Пальто «Тиха осінь»', category: 'Верхній одяг', price: 4200, size: 'M', stock: 1, image: photo('photo-1539109136881-3be0616acf4b'), label: 'Єдина річ', note: 'Вінтажне вовняне пальто, дбайливо відновлене вручну. Нове життя - без втрати характеру.', history: 'Знайдене на блошиному ринку в Чернівцях. Ми оновили підкладку, зміцнили шви й зберегли оригінальні ґудзики.' },
  { id: 'denim', name: 'Джинсова куртка «Своє»', category: 'Денім', price: 2850, size: 'S–M', stock: 1, image: photo('photo-1543076447-215ad9ba6923'), label: 'Апсайклінг', note: 'Денім із власною історією, ручна вишивка та жодної схожої.', history: 'Врятована від забуття джинсова куртка з аплікацією, створеною з залишків тканини.' },
  { id: 'linen', name: 'Лляна сорочка «Світанок»', category: 'Льон', price: 1950, size: 'M', stock: 2, image: photo('photo-1598554747436-c9293d6a588f'), label: 'Натуральне', note: 'М’який льон і вільний крій - річ, що проживе ще не одну історію.', history: 'Перешита з вінтажного домашнього текстилю. Склад: 100% льон.' },
  { id: 'bag', name: 'Сумка «Мандрівка»', category: 'Аксесуари', price: 1450, size: 'Універсальний', stock: 3, image: photo('photo-1548036328-c9fa89d128fa'), label: 'Зроблено вручну', note: 'Містка сумка з клаптиків щільної тканини та міцною бавовняною підкладкою.', history: 'Кожен фрагмент тканини має минуле, а разом вони стали практичним аксесуаром для щодня.' },
]

const cyberHeritageProducts = [
  { id: 'star-denim', collection: 'Cyber Heritage', name: 'Джинси «Зоряний пил»', category: 'Денім', price: 1850, size: 'M · one of one', stock: 1, image: '/star-dust-jeans.png', label: 'Єдина річ', note: 'Варені джинси з ручним зоряним орнаментом і світлими візерунками на темному денімі. Виразна пара, якій достатньо простої футболки та улюбленої куртки.', history: 'Це одна конкретна пара з майстерні Re-Love Studio. Фотографія показує саме цю річ; фактура, потертості та малюнок належать її власній історії. Напишіть нам, щоб уточнити заміри й посадку.' },
  { id: 'cyber-tribal-shirt', collection: 'Cyber Heritage', name: 'Оверсайз сорочка «Cyber Tribal»', category: 'Верхній одяг', price: 3200, size: 'Oversize · M–L', stock: 1, image: '/cyber-heritage/cyber-tribal-shirt.jpg', label: 'Єдина річ', note: 'Чорно-біла сорочка вільного крою з виразною графікою та зірковими деталями. Носити навипуск, застібнутою або поверх улюбленої футболки.', history: 'Річ із дропу Cyber Heritage. Контрастний принт і деталі зберігають характер вінтажної основи. Кожен екземпляр має власний малюнок і посадку.' },
  { id: 'star-snake-jacket', collection: 'Cyber Heritage', name: 'Куртка «Star Snake»', category: 'Верхній одяг', price: 4800, size: 'Oversize · M–L', stock: 1, image: '/cyber-heritage/star-snake-jacket.jpg', label: 'Обмежений дроп', note: 'Чорна куртка з контрастним орнаментом-змією та зірками. Графічна річ, яка працює і з денімом, і з найпростішою чорною футболкою.', history: 'Оновлена у майстерні куртка з ручним оздобленням. Принт розташовано так, щоб деталі було видно в русі. У повторному дропі точнісінько такої вже не буде.' },
  { id: 'midnight-logo-jeans', collection: 'Cyber Heritage', name: 'Джинси «Midnight Logo»', category: 'Денім', price: 3600, size: 'Вільна посадка · M', stock: 1, image: '/cyber-heritage/midnight-logo-jeans.jpg', label: 'One of one', note: 'Варений денім із вільною посадкою та виразними готичними написами. Та сама пара, що збирає образ без зайвих зусиль.', history: 'Знайдена денімова річ, вручну переосмислена графічним принтом. Перед замовленням напишіть нам, щоб уточнити заміри та посадку.' },
  { id: 'gothic-star-tee', collection: 'Cyber Heritage', name: 'Футболка «Gothic Star»', category: 'Денім', price: 2100, size: 'Oversize · M–L', stock: 1, image: '/cyber-heritage/gothic-star-tee.jpg', label: 'Ручна графіка', note: 'Базова чорна футболка з великою контрастною емблемою. Вільно сидить, легко комбінується, не губиться в образі.', history: 'Графічний принт нанесено на вінтажну основу. Відтінок тканини й характер посадки можуть трохи відрізнятися від наступних речей у колекції.' },
  { id: 'alt-patch-skirt', collection: 'Cyber Heritage', name: 'Спідниця «Alt Patch»', category: 'Денім', price: 2900, size: 'Вільна посадка · S–M', stock: 1, image: '/cyber-heritage/alt-patch-skirt.jpg', label: 'Перешито вручну', note: 'Чорна джинсова спідниця з нашивками, зірками й легким гранжевим настроєм. Виразна деталь для простого повсякденного образу.', history: 'Переосмислена джинсова річ із графічними аплікаціями. Дбайливо оброблені шви й фактура деніму залишаються частиною її історії.' },
  { id: 'tribal-grid-bag', collection: 'Cyber Heritage', name: 'Сумка «Tribal Grid»', category: 'Аксесуари', price: 1900, size: 'Універсальний', stock: 1, image: '/cyber-heritage/tribal-grid-bag.jpg', label: 'Апсайклінг', note: 'Містка чорно-біла сумка з графічними фрагментами. Візьми її на навчання, у місто або як акцент до спокійного образу.', history: 'Зроблена з текстильних залишків у стилі Cyber Heritage. Малюнок на кожній сумці складається по-своєму, тому повністю однакових не буває.' },
]

const categories = ['Усі речі', 'Верхній одяг', 'Денім', 'Льон', 'Аксесуари']
const InstagramMark = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" /><circle cx="17.5" cy="6.8" r="1.1" fill="currentColor" /></svg>
const pageNames = ['home', 'shop', 'story', 'services', 'bring', 'account', 'admin']
const pageFromHash = () => {
  const hash = window.location.hash.slice(1)
  return pageNames.includes(hash) ? hash : 'home'
}
const services = [
  { title: 'Дбайливий ремонт', price: 'від 100 ₴', time: '2–5 робочих днів', text: 'Заміна блискавки, ремонт шва, латки та відновлення улюблених речей.' },
  { title: 'Посадка та підгонка', price: 'від 300 ₴', time: '3–7 робочих днів', text: 'Підшивання, зміна силуету й точне припасування речі саме до вас.' },
  { title: 'Творча трансформація', price: 'від 400 ₴', time: '7–14 робочих днів', text: 'Апсайклінг, ручна вишивка, видимий ремонт і новий дизайн. Вартість залежить від речі та обсягу роботи.' },
  { title: 'Реставрація текстилю', price: 'від 350 ₴', time: '5–10 робочих днів', text: 'Делікатне відновлення одягу й домашнього текстилю. Вартість залежить від пошкодження та типу тканини.' },
]
const goals = [
  ['12', 'Відповідальне споживання', 'Продовжуємо життя речей, зменшуючи кількість текстилю, що стає відходами.'],
  ['13', 'Кліматична дія', 'Свідомий ремонт і повторне використання допомагають зменшити екологічний слід.'],
  ['11', 'Сталі міста та спільноти', 'Підтримуємо локальне ремесло й культуру турботи у Чернівцях.'],
  ['9', 'Інновації та інфраструктура', 'Поєднуємо традиційні техніки з сучасним поглядом на дизайн.'],
  ['8', 'Гідна праця та зростання', 'Цінуємо працю майстрів і створюємо простір для розвитку локальних талантів.'],
  ['17', 'Партнерство заради цілей', 'Віримо, що зміни народжуються у співпраці майстерні, людей і спільнот.'],
]

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
  })
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)) }, [key, value])
  return [value, setValue]
}

function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error(`Не вдалося прочитати файл «${file.name}».`))
    reader.onload = () => {
      const image = new Image()
      image.onerror = () => reject(new Error(`Файл «${file.name}» не вдалося відкрити як зображення.`))
      image.onload = () => {
        const scale = Math.min(1, 720 / Math.max(image.width, image.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(image.width * scale)
        canvas.height = Math.round(image.height * scale)
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
        canvas.toBlob(blob => {
          if (!blob) {
            reject(new Error(`Не вдалося підготувати файл «${file.name}».`))
            return
          }
          const compressed = new FileReader()
          compressed.onerror = () => reject(new Error(`Не вдалося зберегти файл «${file.name}».`))
          compressed.onload = () => resolve({ name: file.name, data: compressed.result })
          compressed.readAsDataURL(blob)
        }, 'image/jpeg', 0.65)
      }
      image.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

function App() {
  const [page, setPage] = useState(pageFromHash)
  const [products, setProducts] = useStoredState('relove-products', initialProducts)
  const [servicePrices, setServicePrices] = useStoredState('relove-service-prices-v2', [100, 300, 400, 350])
  const [cart, setCart] = useStoredState('relove-cart', [])
  const [requests, setRequests] = useStoredState('relove-requests', [])
  const [orders, setOrders] = useStoredState('relove-orders', [])
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Усі речі')
  const [sort, setSort] = useState('featured')
  const [tracking, setTracking] = useState('')
  useEffect(() => {
    if (localStorage.getItem('relove-star-denim-photo-v2')) return
    setProducts(current => {
      const currentIds = new Set(current.map(product => product.id))
      const newProducts = cyberHeritageProducts.filter(product => !currentIds.has(product.id))
      const withNewCollection = newProducts.length ? [...newProducts, ...current] : current
      return withNewCollection.map(product => product.id === 'star-denim' || product.name === 'Джинси «Зоряний пил»'
        ? { ...product, image: '/star-dust-jeans.png', collection: 'Cyber Heritage' }
        : product)
    })
    localStorage.setItem('relove-star-denim-photo-v2', 'true')
  }, [setProducts])
  useEffect(() => {
    const syncPage = () => setPage(pageFromHash())
    window.addEventListener('popstate', syncPage)
    window.addEventListener('hashchange', syncPage)
    return () => {
      window.removeEventListener('popstate', syncPage)
      window.removeEventListener('hashchange', syncPage)
    }
  }, [])
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const filteredProducts = useMemo(() => products.filter(item =>
    (category === 'Усі речі' || item.category === category) &&
    `${item.name} ${item.note}`.toLowerCase().includes(search.toLowerCase())
  ).sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : 0), [products, category, search, sort])

  const navigate = (next) => {
    if (page !== next) window.history.pushState({ page: next }, '', `#${next}`)
    setPage(next)
    setMobileMenu(false)
    setSelected(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const addToCart = (product) => {
    setCart(current => {
      const found = current.find(item => item.id === product.id)
      return found ? current.map(item => item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item) : [...current, { ...product, quantity: 1 }]
    })
    setNotice('Річ додано до кошика')
    setTimeout(() => setNotice(''), 2600)
  }
  const changeQuantity = (id, delta) => setCart(current => current.map(item => item.id === id ? { ...item, quantity: Math.max(1, Math.min(item.stock, item.quantity + delta)) } : item))
  const submitRequest = async (event) => {
    event.preventDefault()
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    const files = [...(formElement.querySelector('input[type=file]')?.files ?? [])]
    if (files.length > 3) {
      setNotice('Додайте не більше трьох фото')
      setTimeout(() => setNotice(''), 3500)
      return
    }
    if (files.some(file => file.size > 12 * 1024 * 1024)) {
      setNotice('Кожне фото має бути меншим за 12 МБ')
      setTimeout(() => setNotice(''), 3500)
      return
    }
    let photos
    try {
      photos = await Promise.all(files.map(compressPhoto))
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Не вдалося обробити фото')
      setTimeout(() => setNotice(''), 4500)
      return
    }
    const request = { id: `RL-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`, name: form.get('name'), contact: form.get('contact'), item: form.get('item'), service: form.get('service'), details: form.get('details'), photos, estimate: '', status: 'НОВА', created: new Date().toLocaleDateString('uk-UA') }
    setRequests(current => [request, ...current])
    formElement.reset()
    setNotice(`Заявку ${request.id} створено`)
    setTracking(request.id)
    setTimeout(() => setNotice(''), 4500)
  }
  const placeOrder = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const order = { id: `RL-${Date.now().toString().slice(-6)}`, name: form.get('name'), email: form.get('email'), total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0), items: cart, status: 'ОБРОБЛЯЄТЬСЯ', created: new Date().toLocaleDateString('uk-UA') }
    setOrders(current => [order, ...current])
    setCart([])
    setCartOpen(false)
    setNotice(`Замовлення ${order.id} оформлено`)
    navigate('account')
    setTimeout(() => setNotice(''), 4000)
  }

  return <div className="app-shell">
    <div className="topline"><span>Чернівці · вул. Героїв Майдану, 13</span><span>Дбайливо до речей. З повагою до історій.</span><a href={instagram} target="_blank" rel="noreferrer"><InstagramMark size={13} /> Instagram</a></div>
    <header className="site-header">
      <button className="brand-mark" onClick={() => navigate('home')} aria-label="Re-Love Studio - на головну"><img src="/re-love-logo.png" alt="" /><span className="brand-wordmark">Re-Love Studio</span></button>
      <nav className={`main-nav ${mobileMenu ? 'is-open' : ''}`} aria-label="Головна навігація">
        <button onClick={() => navigate('shop')}>Колекція</button><button onClick={() => navigate('services')}>Послуги</button><button onClick={() => navigate('bring')}>Принести річ</button><button onClick={() => navigate('story')}>Про майстерню</button>
      </nav>
      <div className="header-actions">
        <a className="instagram-icon" href={instagram} aria-label="Instagram Re-Love Studio" target="_blank" rel="noreferrer"><InstagramMark size={18} /></a>
        <button className="account-link" onClick={() => navigate('account')}>Кабінет</button>
        <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Кошик, ${cartCount} товарів`}><ShoppingBag size={19} /><span>Кошик</span><b>{cartCount}</b></button>
        <button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label={mobileMenu ? 'Закрити меню' : 'Відкрити меню'}>{mobileMenu ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </header>

    <AnimatePresence mode="wait">
      <motion.main key={page} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .3 }}>
        {page === 'home' && <Home navigate={navigate} products={products} onSelect={setSelected} />}
        {page === 'shop' && <Shop products={filteredProducts} search={search} setSearch={setSearch} category={category} setCategory={setCategory} sort={sort} setSort={setSort} onSelect={setSelected} />}
        {page === 'story' && <Story />}
        {page === 'services' && <Services navigate={navigate} servicePrices={servicePrices} />}
        {page === 'bring' && <Bring onSubmit={submitRequest} />}
        {page === 'account' && <Account requests={requests} orders={orders} tracking={tracking} setTracking={setTracking} />}
        {page === 'admin' && <Admin products={products} setProducts={setProducts} requests={requests} setRequests={setRequests} servicePrices={servicePrices} setServicePrices={setServicePrices} />}
      </motion.main>
    </AnimatePresence>

    <Footer navigate={navigate} />
    <AnimatePresence>{cartOpen && <CartDrawer cart={cart} onClose={() => setCartOpen(false)} navigate={navigate} changeQuantity={changeQuantity} onRemove={(id) => setCart(items => items.filter(item => item.id !== id))} onCheckout={placeOrder} />}</AnimatePresence>
    <AnimatePresence>{selected && <ProductModal product={selected} onClose={() => setSelected(null)} onAdd={() => { addToCart(selected); setSelected(null); setCartOpen(true) }} />}</AnimatePresence>
    <AnimatePresence>{notice && <motion.div className="toast" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}><Check size={17} />{notice}</motion.div>}</AnimatePresence>
  </div>
}

function HeaderLine({ eyebrow, title, copy, light = false }) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={`section-heading ${light ? 'light' : ''}`} initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.45, ease: 'easeOut' }}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</motion.div>
}

function Home({ navigate, products, onSelect }) {
  const reduceMotion = useReducedMotion()
  return <>
    <section className="hero">
      <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: 'easeOut' }}><span className="eyebrow">Майстерня відповідального дизайну · Чернівці</span><h1>Старі історії.<br /><em>Новий сенс.</em></h1><p>Не все старе має залишатися в минулому. Улюблені речі можуть жити далі - змінені, відновлені й знову важливі.</p><div className="hero-actions"><motion.button className="button button-ivory" whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} onClick={() => navigate('bring')}>Дати речі нове життя <ArrowRight size={16} /></motion.button><motion.button className="button button-ivory hero-shop-cta" whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} onClick={() => navigate('shop')}>Знайти щось особливе <ArrowUpRight size={16} /></motion.button></div><div className="hero-note"><span className="hero-line"></span><span>RE-LOVE IT. RE-LIVE IT.</span></div></motion.div>
      <motion.div className="hero-image-wrap" initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}><img className="hero-image" src={photo('photo-1529139574466-a303027c1d8b', 1400)} alt="Модель з квіткою у відновленому образі, м’яко тоноване редакційне фото" /><div className="image-caption"><span>ОДНА РІЧ - БАГАТО ІСТОРІЙ</span><span>01 / 04</span></div><div className="hero-stamp"><span>речам -<br />друге життя</span><Leaf size={17} /></div></motion.div>
      <a href="#manifesto" className="scroll-cue"><ArrowDown size={14} /> ПРОСТІР ДЛЯ НОВОГО СЕНСУ</a>
    </section>
    <section className="manifesto section-wrap" id="manifesto"><div className="manifesto-mark">“</div><div className="manifesto-text"><span className="eyebrow">Наше переконання</span><h2>Re-Love Studio - це простір <em>переосмислення</em> речей, турботи про людей і любові до Землі.</h2><p>Ми ремонтуємо, відновлюємо й трансформуємо одяг та текстиль. Бережемо родинну пам’ять, підтримуємо місцеву майстерність і допомагаємо обирати свідомо.</p><button className="text-button" onClick={() => navigate('story')}>Наша філософія <ArrowRight size={16} /></button></div><div className="manifesto-side"><span>01 - 03</span><span className="vertical-note">ЛЮБОВ ДО ТРАДИЦІЙ, ЛЮБОВ ДО ЗЕМЛІ</span></div></section>
    <section className="pathways"><HeaderLine eyebrow="Три способи бути поруч" title={<>Що привело <em>вас</em> до нас?</>} /><div className="path-grid">
      {[['01', 'Принести свою річ', 'Ремонтуємо з турботою або створюємо щось зовсім нове - разом із вами.', 'bring', 'photo-1551488831-00ddcb6c6bd3'], ['02', 'Знайти особливе', 'Унікальні речі з історією - відновлені, переосмислені та готові до нових пригод.', 'shop', 'photo-1483985988355-763728e1935b'], ['03', 'Зберегти спадок', 'Делікатно відновлюємо текстиль і речі, які хочеться передати далі.', 'services', 'photo-1604176354204-9268737828e4']].map(([number, title, text, target, image], index) => <motion.button className="path-card" key={number} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.08 }} whileHover={reduceMotion ? undefined : { y: -4 }} onClick={() => navigate(target)}><img src={photo(image, 700)} alt="" loading="lazy" /><span className="path-number">{number} / 03</span><span className="path-info"><strong>{title}</strong><span>{text}</span><ArrowUpRight size={18} /></span></motion.button>)}
    </div></section>
    <section className="featured section-wrap"><div className="featured-top"><HeaderLine eyebrow="Нова колекція · Cyber Heritage" title={<>Речі з <em>характером</em></>} copy="Графічні принти, вільний денім і ручні деталі. Кожна річ існує в одному екземплярі, а в її основі - одяг, якому ми дали ще одну історію." /><button className="text-button" onClick={() => navigate('shop')}>Уся колекція <ArrowRight size={16} /></button></div><ProductGrid products={products.filter(product => product.collection === 'Cyber Heritage').slice(0, 3)} onSelect={onSelect} /></section>
    <section className="quote-band"><div className="quote-image" style={{ backgroundImage: `url("${photo('photo-1515886657613-9f3515b0c78f', 1200)}")` }}></div><div className="quote-content"><span className="eyebrow">Ремонт - це теж любов</span><h2>«Не нове.<br /><em>А знову твоє.</em>»</h2><p>Ми віримо, що найвідповідальніша річ - та, яка вже є у вашій шафі.</p><button className="button button-ivory" onClick={() => navigate('bring')}>Розповісти про свою річ <ArrowRight size={16} /></button></div></section>
    <section className="impact section-wrap"><div className="impact-title"><span className="eyebrow">Турбота, що має значення</span><h2>Маленькі рішення.<br /><em>Велика зміна.</em></h2><p>Свідомо обираємо повторне використання, локальне ремесло та речі, які служать довше.</p><button className="text-button" onClick={() => navigate('story')}>Наш вплив <ArrowRight size={16} /></button></div><div className="impact-data"><div className="impact-numbers"><div><strong>12</strong><span>цілей сталого розвитку<br />ООН у нашому фокусі</span></div><div><strong>∞</strong><span>можливостей для<br />нового життя речей</span></div></div><div className="impact-tags"><span>Менше відходів</span><span>Місцеве ремесло</span><span>Усвідомлений вибір</span></div><div className="impact-signature">re-love - любов до традицій, любов до Землі.</div></div></section>
    <section className="newsletter"><span className="eyebrow">Листи з майстерні</span><h2>Речі, люди й нові історії.</h2><p>Слідкуйте за тим, що народжується у нашій майстерні.</p><a className="button button-outline" href={instagram} target="_blank" rel="noreferrer">Знайти нас в Instagram <InstagramMark size={16} /></a></section>
  </>
}

function ProductGrid({ products, onSelect }) {
  const reduceMotion = useReducedMotion()
  return <div className="product-grid">{products.map((product, index) => <motion.article className="product-card" key={product.id} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : (index % 3) * 0.07, ease: 'easeOut' }} whileHover={reduceMotion ? undefined : { y: -4 }}><button className={`product-image ${product.id === 'star-denim' || product.name === 'Джинси «Зоряний пил»' ? 'product-image-portrait' : ''}`} onClick={() => onSelect(product)}><img src={product.image} alt={product.name} loading="lazy" /><span className="product-label">{product.label}</span><span className="product-quick">Переглянути <ArrowUpRight size={15} /></span></button><div className="product-meta"><div><span className="product-category">{product.category} · {product.size}</span><button className="product-name" onClick={() => onSelect(product)}>{product.name}</button></div><span className="product-price">{product.price.toLocaleString('uk-UA')} ₴</span></div><span className="product-index">0{index + 1} - УНІКАЛЬНА РІЧ</span></motion.article>)}</div>
}

function Shop({ products, search, setSearch, category, setCategory, sort, setSort, onSelect }) {
  return <div className="page-shell"><div className="page-hero compact"><span className="eyebrow">Кураторська добірка · Cyber Heritage</span><h1>Речі з <em>новим сенсом.</em></h1><p>Вільні силуети, чорно-біла графіка й речі з минулим. У новій колекції - оверсайз сорочка, куртка зі зміїним орнаментом, варені джинси, футболка, спідниця та сумка. Усе перешито й оздоблено вручну в Чернівцях; кожна позиція обмежена одним екземпляром.</p><div className="breadcrumb">Головна <ChevronRight size={13} /> Колекція</div></div><div className="shop-tools"><label className="search-field"><Search size={17} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Знайти річ..." /></label><div className="category-list">{categories.map(item => <button className={category === item ? 'active' : ''} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="sort-field">Сортувати <select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Спочатку обране</option><option value="price-low">Від дешевших</option><option value="price-high">Від дорожчих</option></select><ChevronDown size={14} /></label></div>{products.length ? <ProductGrid products={products} onSelect={onSelect} /> : <div className="empty-state"><Sparkles size={24} /><h3>Поки не знайшли такої речі</h3><p>Спробуйте змінити фільтр або пошуковий запит.</p></div>}<div className="shop-footnote">Побачені тут речі - це не масовий випуск, а знайдений одяг, який ми відремонтували, перешили та доповнили графічними деталями. Обери свою річ або напиши нам, якщо хочеш переосмислити власну.</div></div>
}

function ProductModal({ product, onClose, onAdd }) {
  return <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => event.target === event.currentTarget && onClose()}><motion.div className="product-modal" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 18, opacity: 0 }}><button className="close-button" onClick={onClose} aria-label="Закрити"><X size={19} /></button><div className={`modal-photo ${product.id === 'star-denim' || product.name === 'Джинси «Зоряний пил»' ? 'modal-photo-portrait' : ''}`}><img src={product.image} alt={product.name} /></div><div className="modal-info"><span className="eyebrow">{product.category} · {product.label}</span><h2>{product.name}</h2><p className="modal-price">{product.price.toLocaleString('uk-UA')} ₴</p><p>{product.note}</p><div className="detail-row"><span>Розмір</span><strong>{product.size}</strong></div><div className="detail-row"><span>Наявність</span><strong>{product.stock > 0 ? `Є в майстерні · ${product.stock} шт.` : 'Продано'}</strong></div><div className="history-box"><span className="eyebrow">Історія речі</span><p>{product.history}</p></div><button className="button button-dark full-button" disabled={!product.stock} onClick={onAdd}>{product.stock ? 'Додати до кошика' : 'Річ знайшла дім'} <ShoppingBag size={16} /></button><span className="shipping-note">Самовивіз у Чернівцях або доставка по Україні</span></div></motion.div></motion.div>
}

function Bring({ onSubmit }) {
  return <div className="page-shell"><div className="page-hero"><span className="eyebrow">Ваша історія - наш початок</span><h1>Дайте речі<br /><em>нове життя.</em></h1><p>Розкажіть нам про річ, яку хочете відновити чи змінити. Ми уважно розглянемо запит і повернемося з ідеєю та попередньою оцінкою.</p><div className="breadcrumb">Головна <ChevronRight size={13} /> Принести річ</div></div><div className="form-layout"><div className="form-intro"><span className="eyebrow">Як це працює</span><div className="steps"><div><b>01</b><span><strong>Розкажіть</strong>Про річ і бажаний результат</span></div><div><b>02</b><span><strong>Обговоримо</strong>Уточнимо деталі та надішлемо оцінку</span></div><div><b>03</b><span><strong>Створимо</strong>Погодимо термін і подаруємо речі нову історію</span></div></div><div className="estimate-note"><Sparkles size={18} /><p>Фінальна вартість залежить від стану речі, матеріалу та складності роботи. Остаточну ціну погодимо з вами до початку.</p></div></div><form className="form-card" onSubmit={onSubmit}><span className="eyebrow">Запит до майстерні</span><h2>Ваша річ</h2><div className="field-pair"><label>Як до вас звертатися<input name="name" required placeholder="Ваше ім’я" /></label><label>Телефон або email<input name="contact" required placeholder="+380 або email" /></label></div><label>Що саме хочете відновити?<input name="item" required placeholder="Наприклад, пальто бабусі" /></label><label>Тип роботи<select name="service" required defaultValue=""><option value="" disabled>Оберіть напрям</option><option>Ремонт і відновлення</option><option>Підгонка за фігурою</option><option>Творча трансформація / апсайклінг</option><option>Реставрація домашнього текстилю</option><option>Поки не знаю - потрібна порада</option></select></label><label>Розкажіть більше<textarea name="details" rows="4" placeholder="Стан речі, що для вас важливо, бажаний результат..." /></label><label className="upload-field"><span className="upload-icon"><Plus size={18} /></span><span><strong>Додати фото</strong><small>Можна прикріпити кілька зображень · JPG, PNG</small></span><input type="file" multiple accept="image/*" /></label><button className="button button-dark full-button">Надіслати запит <ArrowRight size={16} /></button><small className="form-legal">Натискаючи кнопку, ви погоджуєтесь на обробку контактних даних для відповіді на запит.</small></form></div></div>
}

function Services({ navigate, servicePrices }) {
  const priceNotes = [
    'Ціна залежить від виду та складності ремонту.',
    'Підсумок узгодимо після примірки й оцінки речі.',
    'Вартість залежить від самої речі та обсягу трансформації.',
    'Ціна залежить від ступеня пошкодження й типу тканини.',
  ]
  return <div className="page-shell"><div className="page-hero"><span className="eyebrow">Робота з турботою · 02</span><h1>Речі заслуговують<br /><em>на продовження.</em></h1><p>Від маленької латки до сміливої трансформації - робимо так, щоб вам хотілося носити свою річ іще довго. Остаточну вартість погодимо до початку роботи.</p><div className="breadcrumb">Головна <ChevronRight size={13} /> Послуги</div></div><div className="service-list">{services.map((service, index) => <article key={service.title} className="service-row"><span className="service-num">0{index + 1}</span><div className="service-copy"><h2>{service.title}</h2><p>{service.text} {priceNotes[index]}</p></div><span className="service-time">{service.time}</span><strong className="service-price">від {servicePrices[index]} ₴</strong><button className="round-arrow" aria-label="Замовити послугу" onClick={() => navigate('bring')}><ArrowUpRight size={19} /></button></article>)}</div><section className="pricing-note"><div><span className="eyebrow">Потрібна точна оцінка?</span><h2>Почнемо з <em>вашої історії.</em></h2><p>Надішліть фото й кілька слів про річ - зорієнтуємо щодо можливостей, терміну та вартості.</p></div><button className="button button-dark" onClick={() => navigate('bring')}>Запитати оцінку <ArrowRight size={16} /></button></section><div className="faq-strip"><span>вул. Героїв Майдану, 13 · Чернівці</span><span>ВІДПОВІДАЄМО ПРОТЯГОМ 2 РОБОЧИХ ДНІВ</span><span>ЗАВЖДИ ПОГОДЖУЄМО ВАРТІСТЬ ЗАЗДАЛЕГІДЬ</span></div></div>
}

function Story() {
  return <div className="page-shell story-page"><div className="page-hero"><span className="eyebrow">Наша філософія · 03</span><h1>Любов до речей.<br /><em>Повага до історій.</em></h1><p>Майстерня, де ремесло зустрічається з відповідальним дизайном.</p><div className="breadcrumb">Головна <ChevronRight size={13} /> Про майстерню</div></div><section className="story-lead"><div className="story-image"><img src={photo('photo-1452860606245-08befc0ff44b', 1200)} alt="Ручна робота у майстерні" /><span>РУЧНА РОБОТА. ЛОКАЛЬНИЙ КОНТЕКСТ.</span></div><div className="story-copy"><span className="eyebrow">Чому re-love</span><h2>Не все старе має залишатися <em>в минулому.</em></h2><p>Re-Love Studio - це простір переосмислення: тут речі знову знаходять своє місце у житті, а турбота стає щоденною практикою.</p><p>Ми віримо у красу недосконалого, силу локального ремесла і можливість створити нове, не забуваючи про те, що вже маємо.</p><p>Кожен ремонт - це не лише про тканину й нитку. Це про пам’ять, стосунки та вибір залишатися уважними до світу навколо.</p><div className="story-sign">З любов’ю до того, що має значення <span>Re-Love Studio</span></div></div></section><section className="goals-section"><HeaderLine eyebrow="Наш орієнтир" title={<>Діємо з думкою <em>про завтра.</em></>} copy="Ми пов’язуємо щоденну роботу майстерні з цілями сталого розвитку ООН." /><div className="goal-grid">{goals.map(([number, title, text]) => <article className="goal-card" key={number}><span className="goal-number">ЦСР {number}</span><h3>{title}</h3><p>{text}</p><span className="goal-leaf"><Leaf size={16} /></span></article>)}</div></section><div className="story-bottom"><span>re-love - любов до традицій, любов до Землі.</span><a href={instagram} target="_blank" rel="noreferrer">Долучайтеся до нашої історії <ArrowUpRight size={15} /></a></div></div>
}

function Account({ requests, orders, tracking, setTracking }) {
  const currentRequest = requests.find(item => item.id.toLowerCase() === tracking.trim().toLowerCase())
  return <div className="page-shell account-page"><div className="page-hero compact"><span className="eyebrow">Ваш простір</span><h1>Історії <em>тривають.</em></h1><p>Перевірте статус заявки чи перегляньте замовлення, оформлені на цьому пристрої.</p><div className="breadcrumb">Головна <ChevronRight size={13} /> Кабінет</div></div><div className="account-grid"><section className="account-panel tracker"><span className="eyebrow">Трекер заявок</span><h2>Де зараз ваша річ?</h2><p>Введіть номер заявки, який з’явився після її відправлення.</p><div className="tracking-input"><input value={tracking} onChange={event => setTracking(event.target.value)} placeholder="Наприклад, RL-2026-ABCDE" /><button aria-label="Знайти заявку"><Search size={16} /></button></div>{tracking && <div className={`tracking-result ${currentRequest ? '' : 'not-found'}`}>{currentRequest ? <><div className="status-pill">{currentRequest.status}</div><h3>{currentRequest.item}</h3><p>Заявка {currentRequest.id} · надіслана {currentRequest.created}</p><span>{currentRequest.service}</span>{Number(currentRequest.estimate) > 0 && <strong className="estimate-amount">Попередня оцінка: {Number(currentRequest.estimate).toLocaleString('uk-UA')} ₴</strong>}</> : <p>Заявку не знайдено на цьому пристрої. Перевірте номер або скористайтеся тим самим браузером, з якого надсилали форму.</p>}</div>}</section><section className="account-panel"><span className="eyebrow">Ваші замовлення</span><h2>Колекція, що прямує до вас</h2>{orders.length ? orders.map(order => <div className="order-card" key={order.id}><div><strong>{order.id}</strong><span>{order.created} · {order.items.length} позицій</span></div><span className="status-pill">{order.status}</span><strong>{order.total.toLocaleString('uk-UA')} ₴</strong></div>) : <div className="empty-inline"><ShoppingBag size={21} /><p>Поки що замовлень немає.</p></div>}</section></div><section className="account-panel request-history"><span className="eyebrow">Мої звернення на цьому пристрої</span>{requests.length ? requests.map(request => <div className="order-card" key={request.id}><div><strong>{request.item}</strong><span>{request.id} · {request.created}</span></div><span className="status-pill">{request.status}</span><span>{request.service}</span></div>) : <p>Заявки з’являться тут після відправлення форми.</p>}</section></div>
}

function Admin({ products, setProducts, requests, setRequests, servicePrices, setServicePrices }) {
  const [unlocked, setUnlocked] = useState(sessionStorage.getItem('relove-admin-session') === 'open')
  const [setup, setSetup] = useState(!localStorage.getItem('relove-admin-key'))
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [newProduct, setNewProduct] = useState({ name: '', category: 'Аксесуари', price: '', size: 'Універсальний', stock: '1', image: '' })
  const login = async (event) => {
    event.preventDefault()
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password))
    const hash = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('')
    if (setup) { localStorage.setItem('relove-admin-key', hash); setSetup(false); setUnlocked(true); sessionStorage.setItem('relove-admin-session', 'open'); setError('') }
    else if (hash === localStorage.getItem('relove-admin-key')) { setUnlocked(true); sessionStorage.setItem('relove-admin-session', 'open'); setError('') }
    else setError('Пароль не збігається. Спробуйте ще раз.')
    setPassword('')
  }
  const addProduct = (event) => {
    event.preventDefault()
    setProducts(current => [{ ...newProduct, id: `item-${Date.now()}`, price: Number(newProduct.price), stock: Number(newProduct.stock), image: newProduct.image || photo('photo-1490481651871-ab68de25d43d'), label: 'Нова річ', note: 'Унікальна річ, підготовлена у майстерні Re-Love Studio.', history: 'Додано до колекції майстерні.' }, ...current])
    setNewProduct({ name: '', category: 'Аксесуари', price: '', size: 'Універсальний', stock: '1', image: '' })
  }
  if (!unlocked) return <div className="page-shell admin-login"><span className="eyebrow">Внутрішній доступ</span><h1>Майстерня <em>за лаштунками.</em></h1><p>{setup ? 'Створіть локальний пароль адміністратора для цього браузера.' : 'Увійдіть, щоб керувати товарами та заявками.'}</p><form onSubmit={login}><label>{setup ? 'Новий пароль' : 'Пароль'}<input type="password" minLength="8" required value={password} onChange={event => setPassword(event.target.value)} placeholder="Не менше 8 символів" /></label>{error && <span className="error-message">{error}</span>}<button className="button button-dark">{setup ? 'Створити доступ' : 'Увійти'} <ArrowRight size={16} /></button><small>Цей режим зберігає дані лише у браузері й не замінює серверну автентифікацію для публічного розгортання.</small></form></div>
  return <div className="page-shell admin-page"><div className="admin-head"><div><span className="eyebrow">Локальний режим керування</span><h1>Майстерня <em>зсередини.</em></h1></div><button className="text-button" onClick={() => { sessionStorage.removeItem('relove-admin-session'); setUnlocked(false) }}>Вийти <ArrowRight size={15} /></button></div><div className="admin-counters"><div><strong>{products.length}</strong><span>позицій у каталозі</span></div><div><strong>{requests.length}</strong><span>заявок у майстерні</span></div><div><strong>{requests.filter(item => item.status === 'НОВА').length}</strong><span>нових звернень</span></div></div><section className="admin-panel"><span className="eyebrow">Каталог</span><form className="admin-product-form" onSubmit={addProduct}><input required placeholder="Назва речі" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} /><select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}>{categories.slice(1).map(item => <option key={item}>{item}</option>)}</select><input required type="number" min="1" placeholder="Ціна, ₴" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} /><input placeholder="URL зображення" value={newProduct.image} onChange={e => setNewProduct({ ...newProduct, image: e.target.value })} /><button className="button button-dark">Додати річ <Plus size={15} /></button></form>{products.map(item => <div className="admin-row" key={item.id}><span>{item.name}</span><input aria-label={`Ціна ${item.name}`} type="number" min="1" value={item.price} onChange={e => setProducts(current => current.map(product => product.id === item.id ? { ...product, price: Number(e.target.value) } : product))} /><button className="text-button" onClick={() => setProducts(current => current.filter(product => product.id !== item.id))}>Вилучити</button></div>)}</section><section className="admin-panel"><span className="eyebrow">Ціни на послуги · від, ₴</span>{services.map((service, index) => <div className="admin-row service-admin" key={service.title}><span>{service.title}</span><input aria-label={`Стартова ціна: ${service.title}`} type="number" min="1" value={servicePrices[index]} onChange={e => setServicePrices(current => current.map((price, currentIndex) => currentIndex === index ? Number(e.target.value) : price))} /><span>від ₴</span></div>)}</section><section className="admin-panel"><span className="eyebrow">Звернення клієнтів</span>{requests.length ? requests.map(item => <div className="admin-row request-admin" key={item.id}><div><strong>{item.item}</strong><span>{item.name} · {item.contact} · {item.id}</span>{item.photos?.length > 0 && <div className="request-photos">{item.photos.map(photo => <a href={photo.data} target="_blank" rel="noreferrer" key={photo.name}><img src={photo.data} alt={photo.name} title={photo.name} /></a>)}</div>}</div><input aria-label={`Оцінка для ${item.item}, ₴`} type="number" min="0" placeholder="Оцінка, ₴" value={item.estimate ?? ''} onChange={e => setRequests(current => current.map(request => request.id === item.id ? { ...request, estimate: e.target.value } : request))} /><select value={item.status} onChange={e => setRequests(current => current.map(request => request.id === item.id ? { ...request, status: e.target.value } : request))}>{['НОВА', 'НА РОЗГЛЯДІ', 'ОЦІНКУ НАДІСЛАНО', 'У РОБОТІ', 'ЗАВЕРШЕНА'].map(status => <option key={status}>{status}</option>)}</select></div>) : <p>Заявок поки немає.</p>}</section><p className="admin-disclaimer">Дані цього демонстраційного кабінету зберігаються у localStorage браузера. Для реальної роботи з клієнтськими даними під’єднайте сервер, автентифікацію та захищене сховище.</p></div>
}

function CartDrawer({ cart, onClose, navigate, changeQuantity, onRemove, onCheckout }) {
  const [checkout, setCheckout] = useState(false)
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return <motion.div className="overlay cart-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => event.target === event.currentTarget && onClose()}><motion.aside className="cart-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: .28 }}><div className="drawer-head"><div><span className="eyebrow">{checkout ? 'Останній крок' : 'Ваш вибір'}</span><h2>{checkout ? 'Доставка' : 'Кошик'} <span>({cart.reduce((sum, item) => sum + item.quantity, 0)})</span></h2></div><button className="close-button" onClick={onClose} aria-label="Закрити кошик"><X size={19} /></button></div>{checkout ? <>{cart.length ? <form className="checkout-form" onSubmit={onCheckout}><button type="button" className="back-link" onClick={() => setCheckout(false)}><ArrowLeft size={14} /> До кошика</button><p>Залиште контакти - ми підтвердимо замовлення та узгодимо зручну доставку.</p><label>Ім’я та прізвище<input name="name" required placeholder="Ваше ім’я" /></label><label>Email<input name="email" type="email" required placeholder="name@email.com" /></label><label>Телефон<input name="phone" type="tel" required placeholder="+380" /></label><label>Спосіб отримання<select name="delivery"><option>Самовивіз у Чернівцях</option><option>Доставка Новою поштою</option></select></label><div className="drawer-total"><span>Разом</span><strong>{total.toLocaleString('uk-UA')} ₴</strong></div><button className="button button-dark full-button">Підтвердити замовлення <ArrowRight size={15} /></button></form> : <EmptyCart onCollection={() => { onClose(); navigate('shop') }} />}</> : <>{cart.length ? <><div className="cart-items">{cart.map(item => <article className="cart-item" key={item.id}><img src={item.image} alt="" /><div className="cart-item-info"><span>{item.category}</span><h3>{item.name}</h3><strong>{(item.price * item.quantity).toLocaleString('uk-UA')} ₴</strong><div className="quantity"><button aria-label="Зменшити кількість" onClick={() => changeQuantity(item.id, -1)}><Minus size={13} /></button><span>{item.quantity}</span><button aria-label="Збільшити кількість" onClick={() => changeQuantity(item.id, 1)}><Plus size={13} /></button></div></div><button className="remove-item" onClick={() => onRemove(item.id)}>Вилучити</button></article>)}</div><div className="cart-summary"><div className="drawer-total"><span>Сума товарів</span><strong>{total.toLocaleString('uk-UA')} ₴</strong></div><p>Вартість доставки узгодимо окремо.</p><button className="button button-dark full-button" onClick={() => setCheckout(true)}>Перейти до оформлення <ArrowRight size={15} /></button><button className="continue-shopping" onClick={onClose}>Продовжити покупки</button></div></> : <EmptyCart onCollection={() => { onClose(); navigate('shop') }} />}</>}</motion.aside></motion.div>
}

function EmptyCart({ onCollection }) {
  return <div className="empty-cart"><span><ShoppingBag size={23} /></span><h3>Тут поки вільно.</h3><p>Кожна річ чекає на того, хто продовжить її історію.</p><button className="button button-dark" onClick={onCollection}>До колекції <ArrowRight size={15} /></button></div>
}

function Footer({ navigate }) {
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><img src="/re-love-logo.png" alt="Re-Love Studio" /><p>Любов до традицій,<br />любов до Землі.</p><a href={instagram} target="_blank" rel="noreferrer"><InstagramMark size={16} /> @re_love.studio <ArrowUpRight size={13} /></a></div><div className="footer-col"><span>ДОСЛІДИТИ</span><button onClick={() => navigate('shop')}>Колекція</button><button onClick={() => navigate('services')}>Послуги та ціни</button><button onClick={() => navigate('story')}>Наша історія</button></div><div className="footer-col"><span>ПОТРІБНА ДОПОМОГА?</span><button onClick={() => navigate('bring')}>Принести річ</button><button onClick={() => navigate('account')}>Статус заявки</button><button onClick={() => navigate('account')}>Мої замовлення</button></div><div className="footer-address"><span>ЗАВІТАЙТЕ ДО НАС</span><a href="https://maps.google.com/?q=Heroes+of+Maidan+13+Chernivtsi" target="_blank" rel="noreferrer"><strong>вул. Героїв Майдану, 13</strong><MapPin size={14} /></a><p>Чернівці, Україна<br />Майстерня ремонту речей</p><a href={instagram} target="_blank" rel="noreferrer"><InstagramMark size={14} /> Написати в Instagram <ArrowUpRight size={13} /></a></div></div><div className="footer-bottom"><span>© Re-Love Studio · 2026</span><span>COME IN. BRING YOUR STORY. FIND SOMETHING SPECIAL.</span><button onClick={() => navigate('admin')}>Майстерня <ArrowUpRight size={12} /></button></div></footer>
}

export default App
