






// import { Link } from 'react-router-dom';
// import { Button, Form, Table } from 'react-bootstrap';
// import { FiTrash2, FiShoppingBag } from 'react-icons/fi';

// import { getProductImage } from '../../data/fiamaImages';
// import BrandLogoSection from '../../components/Common/BrandLogoSection.jsx';
// const cartItems = [
//   {
//     id: 1,
//     name: 'Pink Flower Tree',
//     price: 18,
//     quantity: 2,
//     image: getProductImage(1),
//   },
//   {
//     id: 2,
//     name: 'Premium Joyful',
//     price: 25,
//     quantity: 1,
//     image: getProductImage(2),
//   },
//   {
//     id: 3,
//     name: 'The White Rose',
//     price: 32,
//     quantity: 1,
//     image: getProductImage(3),
//   },
// ];

// const subtotal = cartItems.reduce(
//   (total, item) => total + item.price * item.quantity,
//   0
// );

// const shipping = 15;
// const orderTotal = subtotal + shipping;

// export default function Cart() {
//   return (
//     <main>
//       {/* BREADCRUMB */}
//       <section className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white---">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="ltn__breadcrumb-inner text-center">
//                 <h1 className="ltn__page-title">Cart</h1>
//                 <div className="ltn__breadcrumb-list">
//                   <ul>
//                     <li><Link to="/">Home</Link></li>
//                     <li>Cart</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CART AREA */}
//       <section className="ltn__cart-area mb-100">
//         <div className="container">
//           <div className="table-responsive">
//             <Table className="table">
//               <thead>
//                 <tr>
//                   <th>Product</th>
//                   <th>Product Name</th>
//                   <th>Price</th>
//                   <th>Quantity</th>
//                   <th>Total</th>
//                   <th>Remove</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {cartItems.map((item) => (
//                   <tr key={item.id}>
//                     <td>
//                       <Link to="/shop" className="d-inline-block">
//                         <img
//                           src={item.image}
//                           alt={item.name}
//                           width="80"
//                           height="80"
//                           className="fiama-cart-product-image"
//                         />
//                       </Link>
//                     </td>

//                     <td>
//                       <Link to="/shop">{item.name}</Link>
//                     </td>

//                     <td>${item.price.toFixed(2)}</td>

//                     <td>
//                       <Form.Control
//                         type="text"
//                         value={item.quantity}
//                         readOnly
//                         aria-label="Quantity"
//                         className="fiama-cart-quantity"
//                       />
//                     </td>

//                     <td>
//                       ${(item.price * item.quantity).toFixed(2)}
//                     </td>

//                     <td>
//                       <Button
//                         type="button"
//                         variant="light"
//                         disabled
//                         aria-label={`Remove ${item.name}`}
//                         className="fiama-static-button"
//                       >
//                         <FiTrash2 />
//                       </Button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           </div>

//           {/* COUPON AND UPDATE BUTTONS */}
//           <div className="row mt-4">
//             <div className="col-lg-6">
//               <div className="d-flex flex-wrap gap-2">
//                 <Form.Control
//                   type="text"
//                   placeholder="Coupon code"
//                   disabled
//                   className="fiama-coupon-input"
//                 />

//                 <Button
//                   type="button"
//                   className="theme-btn-1"
//                   disabled
//                 >
//                   Apply Coupon
//                 </Button>
//               </div>
//             </div>

//             <div className="col-lg-6 text-lg-end mt-3 mt-lg-0">
//               <Button
//                 type="button"
//                 className="theme-btn-2"
//                 disabled
//               >
//                 Update Cart
//               </Button>
//             </div>
//           </div>

//           {/* CART TOTAL */}
//           <div className="row mt-5">
//             <div className="col-lg-6 ms-auto">
//               <div className="shoping-cart-total">
//                 <h4 className="title-2">Cart Totals</h4>

//                 <Table>
//                   <tbody>
//                     <tr>
//                       <td>Cart Subtotal</td>
//                       <td>${subtotal.toFixed(2)}</td>
//                     </tr>

//                     <tr>
//                       <td>Shipping and Handling</td>
//                       <td>${shipping.toFixed(2)}</td>
//                     </tr>

//                     <tr>
//                       <td><strong>Order Total</strong></td>
//                       <td><strong>${orderTotal.toFixed(2)}</strong></td>
//                     </tr>
//                   </tbody>
//                 </Table>

//                 <Link
//                   to="/checkout"
//                   className="theme-btn-1 btn btn-block w-100 text-center"
//                 >
//                   Proceed to Checkout
//                 </Link>
//               </div>
//             </div>
//           </div>

//           {/* CONTINUE SHOPPING */}
//           <div className="text-center mt-5">
//             <Link to="/shop" className="theme-btn-2 btn">
//               <FiShoppingBag className="me-2" />
//               Continue Shopping
//             </Link>
//           </div>

//           {/* BRAND LOGOS */}
//           <div className="mt-5">
//             <BrandLogoSection />
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }
























import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Form, Table } from 'react-bootstrap';
import { FiX, FiShoppingBag } from 'react-icons/fi';

import { useCart } from '../../context/useCart.js';
import { getProductImage } from '../../data/fiamaImages';
import BrandLogoSection from '../../components/Common/BrandLogoSection.jsx';


export default function Cart() {
  const {
    cartItems,
    cartTotal,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const [coupon, setCoupon] = useState('');
  const [couponMessage, setCouponMessage] = useState('');
  const [updateMessage, setUpdateMessage] = useState('');

  const subtotal = cartTotal;
  const shipping = cartItems.length > 0 ? 15 : 0;
  const orderTotal = subtotal + shipping;

  const handleCoupon = () => {
    if (!coupon.trim()) {
      setCouponMessage('Please enter a coupon code.');
      return;
    }

    setCouponMessage('This coupon code is not available.');
  };

  const handleUpdateCart = () => {
    setUpdateMessage('Your cart is up to date.');
  };

  return (
    <main>
      {/* BREADCRUMB */}
      <section className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white---">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__breadcrumb-inner text-center">
                <h1 className="ltn__page-title">Cart</h1>

                <div className="ltn__breadcrumb-list">
                  <ul>
                    <li>
                      <Link to="/">Home</Link>
                    </li>
                    <li>Cart</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CART AREA */}
      <section className="ltn__cart-area mb-100">
        <div className="container">

          {cartItems.length === 0 ? (
            <div className="fiama-empty-cart text-center">
              <FiShoppingBag size={50} />

              <h3 className="mt-3">Your Cart is Empty</h3>

              <p>Add some products to your shopping cart.</p>

              <Link to="/shop" className="theme-btn-1 btn mt-3">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <>
              {/* CART PRODUCTS */}
              <div className="table-responsive fiama-cart-table-wrapper">
                <Table className="fiama-cart-table">
                  <colgroup>
                    <col style={{ width: '7%' }} />
                    <col style={{ width: '16%' }} />
                    <col style={{ width: '25%' }} />
                    <col style={{ width: '13%' }} />
                    <col style={{ width: '19%' }} />
                    <col style={{ width: '20%' }} />
                  </colgroup>

                  <tbody>
                    {cartItems.map((item) => {
                      const price =
                        Number(
                          String(item.price).replace(/[^0-9.]/g, '')
                        ) || 0;

                      const quantity = Number(item.quantity) || 1;

                      return (
                        <tr key={item.id}>

                          {/* REMOVE */}
                          <td className="fiama-cart-remove-cell">
                            <button
                              type="button"
                              className="fiama-cart-remove"
                              onClick={() => removeFromCart(item.id)}
                              aria-label={`Remove ${item.name}`}
                            >
                              <FiX />
                            </button>
                          </td>

                          {/* PRODUCT IMAGE */}
                          <td className="fiama-cart-image-cell">
                            <Link to="/shop">
                              <img
                                src={item.image || getProductImage(item.id)}
                                alt={item.name || 'Product'}
                                className="fiama-cart-product-image"
                                onError={(event) => {
                                  event.currentTarget.onerror = null;
                                  event.currentTarget.src =
                                    getProductImage(item.id);
                                }}
                              />
                            </Link>
                          </td>

                          {/* PRODUCT NAME */}
                          <td className="fiama-cart-name-cell">
                            <Link
                              to="/shop"
                              className="fiama-cart-product-name"
                            >
                              {item.name}
                            </Link>
                          </td>

                          {/* PRICE */}
                          <td className="fiama-cart-price-cell">
                            ${price.toFixed(2)}
                          </td>

                          {/* QUANTITY */}
                          <td className="fiama-cart-quantity-cell">
                            <div className="fiama-cart-quantity">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.id,
                                    Math.max(1, quantity - 1)
                                  )
                                }
                                aria-label="Decrease quantity"
                              >
                                âˆ’
                              </button>

                              <span>
                                {String(quantity).padStart(2, '0')}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.id, quantity + 1)
                                }
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>
                          </td>

                          {/* PRODUCT TOTAL */}
                          <td className="fiama-cart-subtotal-cell">
                            <strong>
                              ${(price * quantity).toFixed(2)}
                            </strong>
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              </div>

              {/* COUPON AND UPDATE CART */}
              <div className="fiama-cart-actions">

                <div className="fiama-cart-coupon">
                  <Form.Control
                    type="text"
                    placeholder="Coupon code"
                    value={coupon}
                    onChange={(event) => {
                      setCoupon(event.target.value);
                      setCouponMessage('');
                    }}
                    className="fiama-coupon-input"
                  />

                  <Button
                    type="button"
                    className="fiama-apply-coupon"
                    onClick={handleCoupon}
                  >
                    Apply Coupon
                  </Button>
                </div>

                <Button
                  type="button"
                  className="fiama-update-cart"
                  onClick={handleUpdateCart}
                >
                  Update Cart
                </Button>

              </div>

              {couponMessage && (
                <p className="fiama-cart-message">
                  {couponMessage}
                </p>
              )}

              {updateMessage && (
                <p className="fiama-cart-message">
                  {updateMessage}
                </p>
              )}

              {/* CART TOTALS */}
              <div className="row mt-5">
                <div className="col-lg-6 ms-auto">
                  <div className="shoping-cart-total">

                    <h4 className="title-2">Cart Totals</h4>

                    <Table>
                      <tbody>
                        <tr>
                          <td>Cart Subtotal</td>
                          <td>${subtotal.toFixed(2)}</td>
                        </tr>

                        <tr>
                          <td>Shipping and Handling</td>
                          <td>${shipping.toFixed(2)}</td>
                        </tr>

                        <tr>
                          <td>
                            <strong>Order Total</strong>
                          </td>

                          <td>
                            <strong>${orderTotal.toFixed(2)}</strong>
                          </td>
                        </tr>
                      </tbody>
                    </Table>

                    <Link
                      to="/checkout"
                      className="theme-btn-1 btn btn-block w-100 text-center"
                    >
                      Proceed to Checkout
                    </Link>

                  </div>
                </div>
              </div>

              {/* CONTINUE SHOPPING */}
              <div className="text-center mt-5">
                <Link to="/shop" className="theme-btn-2 btn">
                  <FiShoppingBag className="me-2" />
                  Continue Shopping
                </Link>
              </div>

            </>
          )}

          {/* BRAND LOGOS */}
          <div className="mt-5">
            <BrandLogoSection />
          </div>

        </div>
      </section>
    </main>
  );
}


