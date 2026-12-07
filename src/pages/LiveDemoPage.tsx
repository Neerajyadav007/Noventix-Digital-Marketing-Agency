import {useEffect, useState, type FormEvent} from 'react';
import {QRCodeSVG} from 'qrcode.react';
import {CheckCircle2, ExternalLink, Minus, Plus, RefreshCw, ShoppingBag, Star} from 'lucide-react';
import {DEMO_RESTAURANT, type DemoDish} from '../data/content';
import LeadForm from '../components/LeadForm';

type DemoTab = 'menu' | 'rating' | 'counter';

interface CounterOrder {
  id: string;
  tableNumber: string;
  items: Array<{id: string; name: string; qty: number; price: number}>;
  total: number;
  status: string;
  createdAt: string;
}

interface CounterFeedback {
  id: string;
  rating: number;
  comment: string;
  guestPhone: string;
  routedTo: 'google_review' | 'private_owner_alert';
  createdAt: string;
}

export default function LiveDemoPage() {
  const [activeTab, setActiveTab] = useState<DemoTab>('menu');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [tableNumber, setTableNumber] = useState('Table 05');
  const [cart, setCart] = useState<Record<string, number>>({m1: 1, m5: 1});
  const [orderSentId, setOrderSentId] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);

  // Rating flow state
  const [selectedStars, setSelectedStars] = useState<number>(0);
  const [privateComment, setPrivateComment] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [feedbackSaved, setFeedbackSaved] = useState(false);

  // Counter dashboard state
  const [counterOrders, setCounterOrders] = useState<CounterOrder[]>([]);
  const [counterFeedback, setCounterFeedback] = useState<CounterFeedback[]>([]);
  const [loadingCounter, setLoadingCounter] = useState(false);

  const demoScanUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/demo?view=menu`
      : 'https://noventix.netlify.app/demo';

  const fetchCounterData = async () => {
    setLoadingCounter(true);
    try {
      const res = await fetch('/api/demo-orders');
      const data = (await res.json()) as {
        ok?: boolean;
        orders?: CounterOrder[];
        feedback?: CounterFeedback[];
      };
      if (data.ok) {
        setCounterOrders(data.orders ?? []);
        setCounterFeedback(data.feedback ?? []);
      }
    } catch {
      // Keep existing state if offline
    } finally {
      setLoadingCounter(false);
    }
  };

  useEffect(() => {
    fetchCounterData();
  }, []);

  const categories = ['All', 'Chai & Coffee', 'Small Plates', 'Mains', 'Desserts'];
  const filteredDishes = DEMO_RESTAURANT.dishes.filter((dish) => {
    if (vegOnly && !dish.isVeg) return false;
    if (categoryFilter !== 'All' && dish.category !== categoryFilter) return false;
    return true;
  });

  const adjustQty = (dishId: string, delta: number) => {
    setOrderSentId('');
    setCart((prev) => {
      const nextQty = (prev[dishId] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = {...prev};
        delete copy[dishId];
        return copy;
      }
      return {...prev, [dishId]: nextQty};
    });
  };

  const cartItems: Array<{dish: DemoDish; qty: number}> = Object.entries(cart)
    .map(([id, qty]) => {
      const dish = DEMO_RESTAURANT.dishes.find((d) => d.id === id);
      return dish ? {dish, qty} : null;
    })
    .filter((entry): entry is {dish: DemoDish; qty: number} => entry !== null);

  const cartTotal = cartItems.reduce((sum, item) => sum + item.dish.price * item.qty, 0);

  const handlePlaceDemoOrder = async () => {
    if (cartItems.length === 0) return;
    setPlacingOrder(true);
    try {
      const res = await fetch('/api/demo-orders', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          tableNumber,
          items: cartItems.map((c) => ({
            id: c.dish.id,
            name: c.dish.name,
            qty: c.qty,
            price: c.dish.price,
          })),
        }),
      });
      const data = (await res.json()) as {ok?: boolean; order?: CounterOrder};
      if (data.ok && data.order) {
        setOrderSentId(data.order.id);
        setCart({});
        fetchCounterData();
      }
    } finally {
      setPlacingOrder(false);
    }
  };

  const handleRatingSelect = async (stars: number) => {
    setSelectedStars(stars);
    setFeedbackSaved(false);
    if (stars >= 4) {
      await fetch('/api/demo-feedback', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({rating: stars, comment: 'Diner selected high rating — invited to Google.'}),
      });
      fetchCounterData();
    }
  };

  const handlePrivateFeedbackSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await fetch('/api/demo-feedback', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        rating: selectedStars || 2,
        comment: privateComment || 'Requested manager callback.',
        guestPhone: guestPhone || 'Demo Guest',
      }),
    });
    setFeedbackSaved(true);
    setPrivateComment('');
    fetchCounterData();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-12 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-medium text-blue-700">
          Interactive Sample Restaurant &middot; {DEMO_RESTAURANT.name}
        </p>
        <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight text-slate-900">
          Try the live QR menu, rating flow, and counter view
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Place a test order from the phone frame below, then switch to the Counter Dashboard tab to see it arrive live—or scan the QR code with your own phone camera.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 border border-slate-200 rounded-xl w-fit">
        {(
          [
            {id: 'menu', label: '1. Customer Menu'},
            {id: 'rating', label: '2. Rating & Google Review'},
            {id: 'counter', label: '3. View-Only Counter Dashboard'},
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.id === 'counter') fetchCounterData();
            }}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Phone-width Interactive Demo Frame */}
        <div className="lg:col-span-7">
          {activeTab === 'menu' && (
            <div className="max-w-md mx-auto lg:mx-0 bg-white border-2 border-slate-900 rounded-[2rem] p-4 sm:p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {DEMO_RESTAURANT.name}
                  </h2>
                  <p className="text-xs text-slate-500">{DEMO_RESTAURANT.location}</p>
                </div>
                <select
                  aria-label="Select table number"
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  className="px-2.5 py-1.5 text-xs font-semibold bg-slate-100 border border-slate-200 rounded-lg text-slate-800"
                >
                  <option value="Table 01">Table 01</option>
                  <option value="Table 04">Table 04</option>
                  <option value="Table 05">Table 05</option>
                  <option value="Table 08">Table 08</option>
                </select>
              </div>

              {/* Category + Veg Filters */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          categoryFilter === cat
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={vegOnly}
                    onChange={(e) => setVegOnly(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-700"
                  />
                  <span>Veg items only</span>
                </label>
              </div>

              {/* Dish List */}
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {filteredDishes.map((dish) => {
                  const qty = cart[dish.id] ?? 0;
                  return (
                    <div
                      key={dish.id}
                      className="border border-slate-200 rounded-xl p-3.5 flex items-start justify-between gap-3 bg-slate-50/40"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            aria-label={dish.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
                            className={`inline-flex items-center justify-center w-3.5 h-3.5 border rounded-xs shrink-0 ${
                              dish.isVeg ? 'border-emerald-700' : 'border-red-700'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                dish.isVeg ? 'bg-emerald-700' : 'bg-red-700'
                              }`}
                            />
                          </span>
                          <p className="text-sm font-semibold text-slate-900 truncate">{dish.name}</p>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{dish.description}</p>
                        <p className="font-mono tabular-nums text-xs font-semibold text-slate-900 pt-0.5">
                          ₹{dish.price}
                          {dish.bestseller ? ' · Bestseller' : ''}
                        </p>
                      </div>

                      <div className="shrink-0">
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => adjustQty(dish.id, 1)}
                            className="px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg cursor-pointer"
                          >
                            Add
                          </button>
                        ) : (
                          <div className="inline-flex items-center border border-blue-700 rounded-lg bg-white overflow-hidden">
                            <button
                              type="button"
                              aria-label={`Remove one ${dish.name}`}
                              onClick={() => adjustQty(dish.id, -1)}
                              className="p-1.5 text-blue-700 hover:bg-blue-50 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2 font-mono tabular-nums text-xs font-bold text-slate-900">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Add one ${dish.name}`}
                              onClick={() => adjustQty(dish.id, 1)}
                              className="p-1.5 text-blue-700 hover:bg-blue-50 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Confirmation or Cart Footer */}
              {orderSentId && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
                  <p className="font-semibold">
                    Order {orderSentId} sent to Counter Dashboard for {tableNumber}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('counter')}
                    className="font-semibold text-emerald-800 underline cursor-pointer"
                  >
                    Switch to Counter Dashboard to view it &rarr;
                  </button>
                </div>
              )}

              {cartItems.length > 0 && (
                <button
                  type="button"
                  disabled={placingOrder}
                  onClick={handlePlaceDemoOrder}
                  className="w-full py-3 px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {placingOrder ? 'Sending...' : `Send Test Order (${tableNumber})`}
                    </span>
                  </span>
                  <span className="font-mono tabular-nums">₹{cartTotal}</span>
                </button>
              )}
            </div>
          )}

          {activeTab === 'rating' && (
            <div className="max-w-md mx-auto lg:mx-0 bg-white border-2 border-slate-900 rounded-[2rem] p-6 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-4">
                <p className="text-xs text-slate-500">Post-meal Rating Demo</p>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  How was {DEMO_RESTAURANT.name} today?
                </h2>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-600">Tap a star rating to test both flows:</p>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      aria-label={`Rate ${star} stars`}
                      onClick={() => handleRatingSelect(star)}
                      className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                        selectedStars >= star
                          ? 'bg-amber-50 border-amber-300 text-amber-500'
                          : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-amber-500'
                      }`}
                    >
                      <Star className={`w-6 h-6 ${selectedStars >= star ? 'fill-current' : ''}`} />
                    </button>
                  ))}
                </div>
              </div>

              {selectedStars > 0 && selectedStars <= 3 && (
                <div className="space-y-4 pt-2">
                  {feedbackSaved ? (
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 space-y-2">
                      <div className="flex items-center gap-2 font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Private alert logged for Counter Dashboard</span>
                      </div>
                      <p className="text-xs">
                        Notice below: the public Google Review link remains visible for 100% policy compliance.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handlePrivateFeedbackSubmit} className="space-y-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
                      <p className="text-xs font-semibold text-slate-900">
                        Tell our manager privately so we can fix it before you leave:
                      </p>
                      <textarea
                        rows={2}
                        placeholder="What could we improve today?"
                        value={privateComment}
                        onChange={(e) => setPrivateComment(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                      />
                      <input
                        type="tel"
                        placeholder="Phone (optional, for manager callback)"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                      />
                      <button
                        type="submit"
                        className="w-full py-2 px-3 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
                      >
                        Send Private Feedback to Manager
                      </button>
                    </form>
                  )}

                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">Public review option (always visible):</span>
                    <a
                      href="#google-review-preview"
                      onClick={(e) => e.preventDefault()}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                    >
                      <span>Leave a Google Review</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}

              {selectedStars >= 4 && (
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-3">
                  <p className="text-sm font-semibold text-slate-900">
                    Glad you enjoyed your visit!
                  </p>
                  <p className="text-xs text-slate-600">
                    In a live restaurant setup, this button opens your Google Business Profile review composer directly in one tap.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('counter')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
                  >
                    <span>See Event Logged in Counter View</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'counter' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    View-Only Counter Dashboard
                  </h2>
                  <p className="text-xs text-slate-500">
                    Live preview of app.noventix.in &middot; Updates when you submit orders or ratings
                  </p>
                </div>
                <button
                  type="button"
                  onClick={fetchCounterData}
                  disabled={loadingCounter}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingCounter ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">Recent Table Orders</h3>
                <div className="space-y-2.5">
                  {counterOrders.slice(0, 4).map((ord) => (
                    <div
                      key={ord.id}
                      className="border border-slate-200 rounded-xl p-3.5 bg-slate-50/50 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-sm font-semibold text-slate-900">
                        <span>
                          {ord.tableNumber} &middot; <span className="font-mono text-xs">{ord.id}</span>
                        </span>
                        <span className="font-mono tabular-nums">₹{ord.total}</span>
                      </div>
                      <p className="text-xs text-slate-600">
                        {ord.items.map((item) => `${item.qty}x ${item.name}`).join(', ')}
                      </p>
                      <p className="text-xs font-medium text-blue-700">Status: {ord.status}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200">
                <h3 className="text-sm font-semibold text-slate-900">Recent Guest Feedback</h3>
                <div className="space-y-2.5">
                  {counterFeedback.slice(0, 3).map((fb) => (
                    <div
                      key={fb.id}
                      className="border border-slate-200 rounded-xl p-3.5 bg-white space-y-1"
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-slate-900">{fb.rating} / 5 Stars</span>
                        <span
                          className={
                            fb.routedTo === 'private_owner_alert'
                              ? 'text-amber-700'
                              : 'text-emerald-700'
                          }
                        >
                          {fb.routedTo === 'private_owner_alert'
                            ? 'Private Owner Alert'
                            : 'Google Review Invite'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{fb.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Scannable QR Code + Lead Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex items-center gap-5">
            <div className="p-3 bg-white border border-slate-200 rounded-xl shrink-0">
              <QRCodeSVG value={demoScanUrl} size={108} level="M" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-display text-base font-bold text-slate-900">
                Scan on your own phone
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Point your phone camera at this QR code to open the Chai &amp; Spice Bistro mobile demo right on your handset.
              </p>
              <p className="text-xs font-mono text-slate-500 break-all">
                menu.noventix.in/demo-cafe
              </p>
            </div>
          </div>

          <LeadForm
            sourcePage="/demo"
            heading="Want this for your restaurant?"
            subheading="Send us your outlet details. We will build a free preview menu for your restaurant within 48 hours."
            submitLabel="Request My Restaurant Demo"
          />
        </div>
      </div>
    </div>
  );
}
