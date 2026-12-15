
// import { Link } from 'react-router-dom';
// import { Offcanvas, Button } from 'react-bootstrap';

// import {
//   FiX,
//   FiPlus,
//   FiMinus,
//   FiTrash2,
//   FiShoppingBag,
// } from 'react-icons/fi';

// import { useCart } from '../../context/useCart.js';
// import { getProductImage } from '../../data/fiamaImages.js';

// import BrandLogoSection from '../Common/BrandLogoSection.jsx';


// export default function CartSidebar({ show, onHide }) {
//   const {
//     cartItems,
//     cartTotal,
//     updateQuantity,
//     removeFromCart,
//   } = useCart();

//   const shipping = cartItems.length > 0 ? 15 : 0;
//   const orderTotal = cartTotal + shipping;

//   const closeCart = () => {
//     onHide?.();
//   };

//   return (
//     <Offcanvas
//       show={show}
//       onHide={closeCart}
//       placement="end"
//       className="ltn__utilize ltn__utilize-cart-menu fiama-cart-sidebar"
//     >
//       {/* HEADER */}
//       <Offcanvas.Header className="fiama-cart-header">
//         <Offcanvas.Title>
//           Shopping Cart ({cartItems.length})
//         </Offcanvas.Title>

//         <button
//           type="button"
//           className="fiama-cart-close"
//           onClick={closeCart}
//           aria-label="Close cart"
//         >
//           <FiX />
//         </button>
//       </Offcanvas.Header>

//       {/* BODY */}
//       <Offcanvas.Body>
//         {cartItems.length === 0 ? (
//           <div className="fiama-empty-cart text-center py-5">
//             <FiShoppingBag size={48} />

//             <h5 className="mt-3">Your Cart is Empty</h5>

//             <p>
//               There are no products in your shopping cart.
//             </p>

//             <Link
//               to="/shop"
//               className="theme-btn-1 btn"
//               onClick={closeCart}
//             >
//               Continue Shopping
//             </Link>
//           </div>
//         ) : (
//           <>
//             {/* PRODUCT LIST */}
//             <div className="fiama-mini-cart-products">
//               {cartItems.map((item) => {
//                 const price =
//                   Number(
//                     String(item.price).replace(/[^0-9.]/g, '')
//                   ) || 0;

//                 const image =
//                   item.image || getProductImage(item.id);

//                 return (
//                   <div
//                     className="fiama-mini-cart-item"
//                     key={item.id}
//                   >
//                     {/* PRODUCT IMAGE */}
//                     <Link
//                       to="/product-details"
//                       className="fiama-mini-cart-image"
//                       onClick={closeCart}
//                     >
//                       <img
//                         src={image}
//                         alt={item.name}
//                         loading="lazy"
//                         onError={(event) => {
//                           event.currentTarget.onerror = null;
//                           event.currentTarget.src = getProductImage(1);
//                         }}
//                       />
//                     </Link>

//                     {/* PRODUCT DETAILS */}
//                     <div className="fiama-mini-cart-info">
//                       <Link
//                         to="/product-details"
//                         className="fiama-mini-cart-name"
//                         onClick={closeCart}
//                       >
//                         {item.name}
//                       </Link>

//                       <p className="fiama-mini-cart-price">
//                         ${price.toFixed(2)}
//                       </p>

//                       {/* QUANTITY */}
//                       <div className="fiama-mini-cart-quantity">
//                         <button
//                           type="button"
//                           disabled={item.quantity <= 1}
//                           onClick={() =>
//                             updateQuantity(
//                               item.id,
//                               item.quantity - 1
//                             )
//                           }
//                           aria-label="Decrease quantity"
//                         >
//                           <FiMinus />
//                         </button>

//                         <span>{item.quantity}</span>

//                         <button
//                           type="button"
//                           onClick={() =>
//                             updateQuantity(
//                               item.id,
//                               item.quantity + 1
//                             )
//                           }
//                           aria-label="Increase quantity"
//                         >
//                           <FiPlus />
//                         </button>
//                       </div>
//                     </div>

//                     {/* REMOVE PRODUCT */}
//                     <button
//                       type="button"
//                       className="fiama-mini-cart-remove"
//                       onClick={() => removeFromCart(item.id)}
//                       aria-label={`Remove ${item.name}`}
//                     >
//                       <FiTrash2 />
//                     </button>
//                   </div>
//                 );
//               })}
//             </div>

//             {/* TOTAL */}
//             <div className="fiama-mini-cart-total">
//               <div>
//                 <span>Subtotal</span>
//                 <strong>${cartTotal.toFixed(2)}</strong>
//               </div>

//               <div>
//                 <span>Shipping</span>
//                 <strong>${shipping.toFixed(2)}</strong>
//               </div>

//               <div className="fiama-mini-cart-grand-total">
//                 <span>Order Total</span>
//                 <strong>${orderTotal.toFixed(2)}</strong>
//               </div>
//             </div>

//             {/* BUTTONS */}
//             <div className="fiama-mini-cart-buttons">
//               <Button
//                 as={Link}
//                 to="/cart"
//                 className="theme-btn-1"
//                 onClick={closeCart}
//               >
//                 View Cart
//               </Button>

//               <Button
//                 as={Link}
//                 to="/checkout"
//                 className="theme-btn-2"
//                 onClick={closeCart}
//               >
//                 Checkout
//               </Button>
//             </div>
//           </>
//         )}

//         {/* FLORIST / NATURE LOGOS */}
//         <div className="fiama-mini-cart-brands">
//           <BrandLogoSection />
//         </div>
//       </Offcanvas.Body>
//     </Offcanvas>
//   );
// }



















import { Link } from 'react-router-dom';
import { Offcanvas } from 'react-bootstrap';

import {
  FiX,
  FiShoppingBag,
} from 'react-icons/fi';

import BrandLogoSection from '../Common/BrandLogoSection.jsx';


export default function CartSidebar({ show, onHide }) {
  return (
    <Offcanvas
      show={show}
      onHide={onHide}
      placement="end"
      className="ltn__utilize ltn__utilize-cart-menu fiama-cart-sidebar"
    >
      <Offcanvas.Header className="fiama-cart-header">
        <Offcanvas.Title>
          Shopping Cart (0)
        </Offcanvas.Title>

        <button
          type="button"
          className="fiama-cart-close"
          onClick={onHide}
          aria-label="Close cart"
        >
          <FiX />
        </button>
      </Offcanvas.Header>

      <Offcanvas.Body>
        <div className="fiama-empty-cart text-center py-5">
          <FiShoppingBag size={48} />

          <h5 className="mt-3">Your Cart is Empty</h5>

          <p>
            There are no products in your shopping cart.
          </p>

          <Link
            to="/shop"
            className="theme-btn-1 btn"
            onClick={onHide}
          >
            Continue Shopping
          </Link>
        </div>

        <div className="fiama-mini-cart-brands">
          <BrandLogoSection />
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  );
}

