import React, { useState, useMemo } from 'react';
import { useAuthStore } from '../store/authStore';
import { useTranslation } from '../i18n';
import { allProducts, productCategories, ecommerceStores } from '../data/products';

export default function AgriStore() {
  const { language, addToCart, cart, isCartOpen, toggleCart, updateQuantity, removeFromCart, clearCart } = useAuthStore();
  const t = useTranslation(language);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [selectedProductModal, setSelectedProductModal] = useState(null);

  // Checkout & Order State
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');
  const [checkoutData, setCheckoutData] = useState({
    fullName: '',
    phone: '',
    address: '',
    pincode: '',
    paymentMethod: 'cod'
  });
  const [orderConfirmed, setOrderConfirmed] = useState(null);
  const [addedToast, setAddedToast] = useState('');

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return allProducts
      .filter((p) => {
        const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
        const matchesSearch =
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.diseaseMatch.some((d) => d.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return 0;
      });
  }, [selectedCategory, searchQuery, sortBy]);

  // Cart calculations
  const cartSubtotal = useMemo(() => {
    if (!Array.isArray(cart)) return 0;
    return cart.reduce((sum, item) => sum + (item?.product?.price || 0) * (item?.quantity || 1), 0);
  }, [cart]);

  const discountAmount = Math.round((cartSubtotal * discountApplied) / 100);
  const finalTotal = Math.max(0, cartSubtotal - discountAmount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'KISAN10' || couponCode.trim().toUpperCase() === 'AGRI10') {
      setDiscountApplied(10);
      setCouponMessage('✓ 10% Farmer Subsidy Discount Applied!');
    } else {
      setCouponMessage('Invalid code. Try "KISAN10"');
    }
  };

  const handleAddToCart = (product, e) => {
    if (e) e.stopPropagation();
    addToCart(product, 1);
    setAddedToast(`Added "${product.name.slice(0, 24)}..." to cart!`);
    setTimeout(() => setAddedToast(''), 2600);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!checkoutData.fullName || !checkoutData.phone || !checkoutData.address) {
      alert('Please fill in your delivery details');
      return;
    }
    const orderDetails = {
      orderId: 'AGRI-' + Math.floor(100000 + Math.random() * 900000),
      items: [...cart],
      totalAmount: finalTotal,
      discount: discountAmount,
      shippingDetails: { ...checkoutData },
      deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      }),
      createdAt: new Date().toLocaleDateString()
    };
    setOrderConfirmed(orderDetails);
    clearCart();
    setIsCheckingOut(false);
    toggleCart(false);
  };

  return (
    <main className="store-page">
      {/* Toast Notification */}
      {addedToast && <div className="toast-notification">{addedToast}</div>}

      {/* Hero Banner */}
      <section className="store-hero">
        <div className="store-hero-content">
          <span className="section-kicker">DIRECT AGRICULTURAL E-COMMERCE</span>
          <h1>{t.storeTitle}</h1>
          <p>{t.storeSubtitle}</p>

          <div className="store-hero-badges">
            <span>🛡️ 100% Certified Quality</span>
            <span>🚚 Express Farm Delivery</span>
            <span>🌿 Organic & Conventional Inputs</span>
            <span>💰 Farmer Fair Pricing</span>
          </div>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="store-controls-section">
        <div className="store-search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
          />
          {searchQuery && (
            <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
              ✕
            </button>
          )}
        </div>

        <div className="store-sort-select">
          <label htmlFor="sort-dropdown">Sort by:</label>
          <select id="sort-dropdown" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="rating">★ {t.sortRating}</option>
            <option value="price-asc">{t.sortPriceLow}</option>
            <option value="price-desc">{t.sortPriceHigh}</option>
          </select>
        </div>
      </section>

      {/* Category Pills */}
      <div className="category-pills">
        {productCategories.map((cat) => (
          <button
            key={cat.id}
            className={`cat-pill ${selectedCategory === cat.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            <span className="cat-icon">{cat.icon}</span>
            <span>{cat.name}</span>
            <span className="cat-count">({cat.count})</span>
          </button>
        ))}
      </div>

      {/* Product Catalog Grid */}
      <section className="store-products-grid">
        {filteredProducts.length === 0 ? (
          <div className="no-products-found">
            <div className="empty-icon">📦</div>
            <h3>No agricultural materials found</h3>
            <p>Try adjusting your search terms or category filter.</p>
            <button className="btn btn-secondary" onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}>
              Reset Filters
            </button>
          </div>
        ) : (
          filteredProducts.map((product) => (
            <article className="store-product-card" key={product.id}>
              {product.badge && <span className="product-badge">{product.badge}</span>}

              <div className="product-card-top" onClick={() => setSelectedProductModal(product)}>
                <div className="product-emoji-container">
                  <span className="product-emoji">{product.image}</span>
                </div>
                <div className="product-meta">
                  <span className="product-pack">{product.packSize}</span>
                  <span className="product-stock-tag in">✓ In Stock</span>
                </div>
              </div>

              <div className="product-card-body" onClick={() => setSelectedProductModal(product)}>
                <p className="product-vendor">By {product.store}</p>
                <h3 className="product-title">{product.name}</h3>

                <div className="product-rating-row">
                  <span className="stars">★ {product.rating}</span>
                  <span className="reviews">({product.reviews} reviews)</span>
                </div>

                <div className="product-dosage-snippet">
                  <strong>Dosage:</strong> {product.dosage}
                </div>

                <div className="disease-match-chips">
                  {product.diseaseMatch.slice(0, 3).map((d) => (
                    <span key={d} className="disease-tag">
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <div className="product-card-footer">
                <div className="price-stack">
                  <div className="main-price">₹{product.price}</div>
                  {product.originalPrice && (
                    <div className="original-price">
                      <del>₹{product.originalPrice}</del>
                      <span className="discount-pct">
                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
                      </span>
                    </div>
                  )}
                </div>

                <div className="product-actions-group">
                  <button
                    className="btn btn-primary add-cart-btn"
                    onClick={(e) => handleAddToCart(product, e)}
                    title="Add item to your farm cart"
                  >
                    🛒 Add to Cart
                  </button>
                  <a
                    className="btn btn-outline buy-online-link"
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Buy on ${product.store} / Amazon`}
                  >
                    ↗ Buy Online
                  </a>
                </div>
              </div>
            </article>
          ))
        )}
      </section>

      {/* Online Agricultural Portals Strip */}
      <section className="trusted-marketplaces-section">
        <div className="section-header-compact">
          <span className="section-kicker">PAN-INDIA AGRICULTURAL SUPPLIERS</span>
          <h2>{t.trustedStoresTitle}</h2>
          <p>{t.trustedStoresSubtitle}</p>
        </div>

        <div className="marketplaces-grid">
          {ecommerceStores.map((store) => (
            <a
              key={store.name}
              href={store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="marketplace-card"
            >
              <div className="store-logo-box">{store.logo}</div>
              <div className="store-details">
                <h4>{store.name}</h4>
                <p>{store.tagline}</p>
                <span className="store-badge">{store.badge}</span>
              </div>
              <span className="arrow-icon">↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProductModal && (
        <div className="modal-backdrop" onClick={() => setSelectedProductModal(null)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProductModal(null)}>
              ✕
            </button>

            <div className="product-modal-grid">
              <div className="modal-image-side">
                <div className="modal-emoji-banner">{selectedProductModal.image}</div>
                <div className="modal-badge-pill">{selectedProductModal.badge}</div>
                <div className="modal-price-box">
                  <div className="price-big">₹{selectedProductModal.price}</div>
                  {selectedProductModal.originalPrice && (
                    <del className="price-strike">₹{selectedProductModal.originalPrice}</del>
                  )}
                  <p className="delivery-note">🚚 {selectedProductModal.deliveryDays}</p>
                </div>
              </div>

              <div className="modal-info-side">
                <span className="modal-vendor-tag">Vendor: {selectedProductModal.store}</span>
                <h2>{selectedProductModal.name}</h2>

                <div className="rating-row-modal">
                  <span className="stars">★ {selectedProductModal.rating}</span>
                  <span>({selectedProductModal.reviews} verified farmer reviews)</span>
                  <span className="pack-pill">{selectedProductModal.packSize}</span>
                </div>

                <div className="modal-desc">
                  <h4>Product Description</h4>
                  <p>{selectedProductModal.description}</p>
                </div>

                <div className="modal-dosage-box">
                  <h4>🧪 Recommended Dosage & Application</h4>
                  <p>{selectedProductModal.dosage}</p>
                </div>

                <div className="modal-diseases-box">
                  <h4>Target Crop Diseases</h4>
                  <div className="disease-chips-list">
                    {selectedProductModal.diseaseMatch.map((d) => (
                      <span key={d} className="disease-pill-large">
                        🌿 {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="modal-action-buttons">
                  <button
                    className="btn btn-primary btn-large"
                    onClick={() => {
                      handleAddToCart(selectedProductModal);
                      setSelectedProductModal(null);
                    }}
                  >
                    🛒 Add to Farm Cart
                  </button>
                  <a
                    className="btn btn-secondary btn-large"
                    href={selectedProductModal.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ↗ Buy on Amazon / Store
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shopping Cart Drawer */}
      {isCartOpen && (
        <div className="cart-backdrop" onClick={() => toggleCart(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <div className="cart-title-row">
                <span className="cart-icon">🛒</span>
                <h3>{t.cart}</h3>
                <span className="cart-items-count">({cart.length} {t.items})</span>
              </div>
              <button className="cart-close-btn" onClick={() => toggleCart(false)}>
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart-state">
                <div className="empty-cart-icon">🌾</div>
                <h4>{t.emptyCart}</h4>
                <p>Add fungicides, organic inputs, or spraying equipment from our store.</p>
                <button className="btn btn-primary" onClick={() => toggleCart(false)}>
                  Browse Materials
                </button>
              </div>
            ) : !isCheckingOut ? (
              <>
                <div className="cart-items-list">
                  {cart.map(({ product, quantity }) => (
                    <div className="cart-item-row" key={product.id}>
                      <div className="cart-item-emoji">{product.image}</div>
                      <div className="cart-item-info">
                        <h4>{product.name}</h4>
                        <p className="cart-item-pack">{product.packSize} · ₹{product.price} each</p>
                        <div className="cart-item-controls">
                          <button onClick={() => updateQuantity(product.id, -1)}>-</button>
                          <span>{quantity}</span>
                          <button onClick={() => updateQuantity(product.id, 1)}>+</button>
                        </div>
                      </div>
                      <div className="cart-item-total">
                        <strong>₹{product.price * quantity}</strong>
                        <button
                          className="cart-remove-btn"
                          onClick={() => removeFromCart(product.id)}
                          title="Remove item"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-footer">
                  <form className="coupon-form" onSubmit={handleApplyCoupon}>
                    <input
                      type="text"
                      placeholder='Try coupon "KISAN10"'
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <button type="submit">{t.applyCoupon}</button>
                  </form>
                  {couponMessage && <p className="coupon-feedback">{couponMessage}</p>}

                  <div className="cart-price-breakdown">
                    <div className="breakdown-row">
                      <span>Subtotal:</span>
                      <span>₹{cartSubtotal}</span>
                    </div>
                    {discountApplied > 0 && (
                      <div className="breakdown-row discount">
                        <span>Farmer Subsidy ({discountApplied}%):</span>
                        <span>-₹{discountAmount}</span>
                      </div>
                    )}
                    <div className="breakdown-row">
                      <span>Farm Delivery:</span>
                      <span className="free-tag">FREE</span>
                    </div>
                    <div className="breakdown-row total">
                      <strong>{t.orderTotal}:</strong>
                      <strong>₹{finalTotal}</strong>
                    </div>
                  </div>

                  <button className="btn btn-primary btn-block" onClick={() => setIsCheckingOut(true)}>
                    {t.checkout} →
                  </button>
                </div>
              </>
            ) : (
              /* Checkout Form View */
              <div className="checkout-form-container">
                <button className="back-to-cart-btn" onClick={() => setIsCheckingOut(false)}>
                  ← Back to cart
                </button>
                <h4>Farm Delivery & Payment</h4>

                <form onSubmit={handlePlaceOrder} className="checkout-form">
                  <div className="form-group">
                    <label>Farmer Name *</label>
                    <input
                      type="text"
                      required
                      value={checkoutData.fullName}
                      onChange={(e) => setCheckoutData({ ...checkoutData, fullName: e.target.value })}
                      placeholder="e.g. Ramesh Patil"
                    />
                  </div>

                  <div className="form-group">
                    <label>Mobile Number (For SMS Tracking) *</label>
                    <input
                      type="tel"
                      required
                      value={checkoutData.phone}
                      onChange={(e) => setCheckoutData({ ...checkoutData, phone: e.target.value })}
                      placeholder="e.g. 9876543210"
                    />
                  </div>

                  <div className="form-group">
                    <label>Village / Farm Address *</label>
                    <textarea
                      required
                      rows="2"
                      value={checkoutData.address}
                      onChange={(e) => setCheckoutData({ ...checkoutData, address: e.target.value })}
                      placeholder="Plot No, Near Panchayat, Village Name, Taluk"
                    />
                  </div>

                  <div className="form-group">
                    <label>PIN Code *</label>
                    <input
                      type="text"
                      required
                      value={checkoutData.pincode}
                      onChange={(e) => setCheckoutData({ ...checkoutData, pincode: e.target.value })}
                      placeholder="e.g. 560001"
                    />
                  </div>

                  <div className="form-group">
                    <label>Payment Mode</label>
                    <div className="payment-options">
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="payment"
                          value="cod"
                          checked={checkoutData.paymentMethod === 'cod'}
                          onChange={() => setCheckoutData({ ...checkoutData, paymentMethod: 'cod' })}
                        />
                        <span>💵 Cash on Delivery (Pay at Farm)</span>
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="payment"
                          value="upi"
                          checked={checkoutData.paymentMethod === 'upi'}
                          onChange={() => setCheckoutData({ ...checkoutData, paymentMethod: 'upi' })}
                        />
                        <span>📱 UPI / GooglePay / PhonePe</span>
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="payment"
                          value="kisan"
                          checked={checkoutData.paymentMethod === 'kisan'}
                          onChange={() => setCheckoutData({ ...checkoutData, paymentMethod: 'kisan' })}
                        />
                        <span>💳 Kisan Credit Card / Net Banking</span>
                      </label>
                    </div>
                  </div>

                  <div className="checkout-summary-box">
                    <span>Payable on Delivery:</span>
                    <strong>₹{finalTotal}</strong>
                  </div>

                  <button type="submit" className="btn btn-primary btn-block">
                    {t.placeOrder} ✓
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Order Confirmation Receipt Modal */}
      {orderConfirmed && (
        <div className="modal-backdrop" onClick={() => setOrderConfirmed(null)}>
          <div className="receipt-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="receipt-header">
              <div className="success-icon-badge">✓</div>
              <h2>{t.orderSuccessTitle}</h2>
              <p>{t.orderSuccessSubtitle}</p>
            </div>

            <div className="receipt-details-box">
              <div className="receipt-row">
                <span>Order Reference:</span>
                <strong>#{orderConfirmed.orderId}</strong>
              </div>
              <div className="receipt-row">
                <span>Estimated Farm Delivery:</span>
                <strong className="text-green">{orderConfirmed.deliveryDate}</strong>
              </div>
              <div className="receipt-row">
                <span>Recipient:</span>
                <span>{orderConfirmed.shippingDetails.fullName} ({orderConfirmed.shippingDetails.phone})</span>
              </div>
              <div className="receipt-row">
                <span>Delivery Address:</span>
                <span>{orderConfirmed.shippingDetails.address}, PIN {orderConfirmed.shippingDetails.pincode}</span>
              </div>
              <div className="receipt-row">
                <span>Payment Mode:</span>
                <span>{orderConfirmed.shippingDetails.paymentMethod.toUpperCase()} (₹{orderConfirmed.totalAmount})</span>
              </div>
            </div>

            <div className="receipt-items-list">
              <h4>Ordered Supplies:</h4>
              {orderConfirmed.items.map(({ product, quantity }) => (
                <div key={product.id} className="receipt-item-line">
                  <span>{product.image} {product.name} x {quantity}</span>
                  <strong>₹{product.price * quantity}</strong>
                </div>
              ))}
            </div>

            <div className="receipt-actions">
              <button className="btn btn-primary btn-block" onClick={() => setOrderConfirmed(null)}>
                {t.continueShopping}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

