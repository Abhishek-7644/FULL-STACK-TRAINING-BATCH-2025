






// import { getProductImage } from '../../data/fiamaImages';
// import { Link } from 'react-router-dom';
// import { FiSearch, FiShoppingBag, FiHeart } from 'react-icons/fi';
// import { useCart } from '../../context/useCart.js';
// import { useWishlist } from '../../context/useWishlist.js';
// import { toast } from 'react-toastify';

// export default function ProductCard({
//   product,
//   columnClass = 'col-lg-3 col-md-4 col-sm-6 col-6 mb-4',
// }) {
//   const { addToCart } = useCart();
//   const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
//   const { addToWishlist, isInWishlist } = useWishlist();

//   const handleAddToCart = () => {
//     addToCart(product);
//     toast.success(`${product.name} added to cart`);
//   };

//   const handleWishlist = () => {
//     if (isInWishlist(product.id)) {
//       toast.info(`${product.name} is already in wishlist`);
//       return;
//     }

//     addToWishlist(product);
//     toast.success(`${product.name} added to wishlist`);
//   };

//   const image =
//     product.image ||
//     getProductImage(product.id || product.name?.length || 1);

//   return (
//     <div className={columnClass}>
//       <div className="ltn__product-item text-center h-100">
//         <div className="product-img fiama-product-image-wrap">
//           <Link
//             to={`/product-details/${product.id}`}
//             className="text-decoration-none fiama-product-image-link"
//           >
//             <div className="ratio ratio-1x1 bg-white overflow-hidden">
//               <img
//                 src={image}
//                 alt={product.name}
//                 className="fiama-product-image"
//                 loading="lazy"
//                 onError={(event) => {
//                   event.currentTarget.onerror = null;
//                   event.currentTarget.src = getProductImage(1);
//                 }}
//               />
//             </div>
//           </Link>

//           {product.badge && (
//             <div className="product-badge">
//               <ul>
//                 <li className={product.badgeType || 'badge-1'}>
//                   {product.badge}
//                 </li>
//               </ul>
//             </div>
//           )}

//           <div className="product-hover-action product-hover-action-2 fiama-product-hover">
//             <ul className="fiama-product-actions">
//               <li className="fiama-action-search">
//                 <Link
//                   to={`/product-details/${product.id}`}
//                   title="View Product"
//                   aria-label="View Product"
//                 >
//                   <FiSearch aria-hidden="true" />
//                 </Link>
//               </li>

//               <li className="add-to-cart fiama-action-cart">
//                 <button
//                   type="button"
//                   onClick={handleAddToCart}
//                   title="Add to Cart"
//                   aria-label={`Add ${product.name} to cart`}
//                   className="product-action-button"
//                 >
//                   <span className="cart-text">Add to Cart</span>
//                   <span className="cart-icon">
//                     <FiShoppingBag aria-hidden="true" />
//                   </span>
//                 </button>
//               </li>

//               <li className="fiama-action-wishlist">
//                 <button
//                   type="button"
//                   onClick={handleWishlist}
//                   title="Add to Wishlist"
//                   aria-label={`Add ${product.name} to wishlist`}
//                   className="product-action-button"
//                 >
//                   <FiHeart aria-hidden="true" />
//                 </button>
//               </li>
//             </ul>
//           </div>
//         </div>

//         <div className="product-info">
//           <h2 className="product-title">
//             <Link to={`/product-details/${product.id}`}>
//               {product.name}
//             </Link>
//           </h2>

//           <div className="product-price">
//             <span>{product.price}</span>
//             {product.oldPrice && <del>{product.oldPrice}</del>}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }








// import { getProductImage } from '../../data/fiamaImages';
// import { Link } from 'react-router-dom';
// import { FiSearch, FiShoppingBag, FiHeart } from 'react-icons/fi';

// export default function ProductCard({
//   product,
//   columnClass = 'col-lg-3 col-md-4 col-sm-6 col-6 mb-4',
// }) {
//   const image =
//     product.image ||
//     getProductImage(product.id || product.name?.length || 1);

//   return (
//     <div className={columnClass}>
//       <div className="ltn__product-item text-center h-100">
//         <div className="product-img fiama-product-image-wrap">

//           <Link
//             to={`/product-details/${product.id}`}
//             className="text-decoration-none fiama-product-image-link"
//           >
//             <div className="ratio ratio-1x1 bg-white overflow-hidden">
//               <img
//                 src={image}
//                 alt={product.name}
//                 className="fiama-product-image"
//                 loading="lazy"
//                 onError={(event) => {
//                   event.currentTarget.onerror = null;
//                   event.currentTarget.src = getProductImage(1);
//                 }}
//               />
//             </div>
//           </Link>

//           {product.badge && (
//             <div className="product-badge">
//               <ul>
//                 <li className={product.badgeType || 'badge-1'}>
//                   {product.badge}
//                 </li>
//               </ul>
//             </div>
//           )}

//           <div className="product-hover-action product-hover-action-2 fiama-product-hover">
//             <ul className="fiama-product-actions">

//               {/* SEARCH ICON - STATIC */}
//               <li className="fiama-action-search">
//                 <button
//                   type="button"
//                   className="product-action-button"
//                   title="View Product"
//                   aria-label="View Product"
//                 >
//                   <FiSearch aria-hidden="true" />
//                 </button>
//               </li>

//               {/* CART ICON - STATIC */}
//               <li className="add-to-cart fiama-action-cart">
//                 <button
//                   type="button"
//                   title="Add to Cart"
//                   aria-label={`Add ${product.name} to cart`}
//                   className="product-action-button"
//                 >
//                   <span className="cart-text">Add to Cart</span>
//                   <span className="cart-icon">
//                     <FiShoppingBag aria-hidden="true" />
//                   </span>
//                 </button>
//               </li>

//               {/* WISHLIST ICON - STATIC */}
//               <li className="fiama-action-wishlist">
//                 <button
//                   type="button"
//                   title="Add to Wishlist"
//                   aria-label={`Add ${product.name} to wishlist`}
//                   className="product-action-button"
//                 >
//                   <FiHeart aria-hidden="true" />
//                 </button>
//               </li>

//             </ul>
//           </div>
//         </div>

//         <div className="product-info">
//           <h2 className="product-title">
//             <Link to={`/product-details/${product.id}`}>
//               {product.name}
//             </Link>
//           </h2>

//           <div className="product-price">
//             <span>{product.price}</span>
//             {product.oldPrice && <del>{product.oldPrice}</del>}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }










// import { useState } from 'react';
// import { useCart } from '../../context/useCart.js';
// import { getProductImage } from '../../data/fiamaImages';
// import { Link } from 'react-router-dom';
// import { Modal } from 'react-bootstrap';
// import {
//   FiSearch,
//   FiShoppingBag,
//   FiShuffle,
// } from 'react-icons/fi';

// export default function ProductCard({
//   product,
//   columnClass = 'col-lg-3 col-md-4 col-sm-6 col-6 mb-4',
// }) {
//   const { addToCart } = useCart();
//   const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
//   const [showCartModal, setShowCartModal] = useState(false);
//   const [showQuickView, setShowQuickView] = useState(false);

//   const image =
//     product.image ||
//     getProductImage(product.id || product.name?.length || 1);

//   const handleAddToCart = () => {
//     setShowCartModal(true);
//   };

//   return (
//     <>
//       <div className={columnClass}>
//         <div className="ltn__product-item text-center h-100">
//           <div className="product-img fiama-product-image-wrap">

//             <Link
//               to={`/product-details/${product.id}`}
//               className="text-decoration-none fiama-product-image-link"
//             >
//               <div className="ratio ratio-1x1 bg-white overflow-hidden">
//                 <img
//                   src={image}
//                   alt={product.name}
//                   className="fiama-product-image"
//                   loading="lazy"
//                   onError={(event) => {
//                     event.currentTarget.onerror = null;
//                     event.currentTarget.src = getProductImage(1);
//                   }}
//                 />
//               </div>
//             </Link>

//             {product.badge && (
//               <div className="product-badge">
//                 <ul>
//                   <li className={product.badgeType || 'badge-1'}>
//                     {product.badge}
//                   </li>
//                 </ul>
//               </div>
//             )}

//             {/* PRODUCT HOVER ACTIONS */}
//             <div className="product-hover-action product-hover-action-2 fiama-product-hover">
//               <ul className="fiama-product-actions">

//                 {/* QUICK VIEW */}
//                 <li className="fiama-action-search">
//                   <button
//                     type="button"
//                     className="product-action-button"
//                     title="Quick View"
//                     aria-label="Quick View"
//                     onClick={() => setShowQuickView(true)}
//                   >
//                     <FiSearch aria-hidden="true" />
//                   </button>
//                 </li>

//                 {/* ADD TO CART */}
//                 <li className="add-to-cart fiama-action-cart">
//                   <button
//                     type="button"
//                     className="product-action-button"
//                     title="Add to Cart"
//                     aria-label={`Add ${product.name} to cart`}
//                     onClick={handleAddToCart}
//                   >
//                     <span className="cart-text">Add to Cart</span>
//                     <span className="cart-icon">
//                       <FiShoppingBag aria-hidden="true" />
//                     </span>
//                   </button>
//                 </li>

//                 {/* SHUFFLE / COMPARE */}
//                 <li className="fiama-action-wishlist">
//                   <button
//                     type="button"
//                     className="product-action-button"
//                     title="Compare"
//                     aria-label="Compare Product"
//                   >
//                     <FiShuffle aria-hidden="true" />
//                   </button>
//                 </li>

//               </ul>
//             </div>
//           </div>

//           {/* PRODUCT INFORMATION */}
//           <div className="product-info">
//             <h2 className="product-title">
//               <Link to={`/product-details/${product.id}`}>
//                 {product.name}
//               </Link>
//             </h2>

//             <div className="product-price">
//               <span>{product.price}</span>
//               {product.oldPrice && <del>{product.oldPrice}</del>}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ADD TO CART SUCCESS POPUP */}
//       <Modal
//         show={showCartModal}
//         onHide={() => setShowCartModal(false)}
//         centered
//         className="fiama-cart-success-modal"
//       >
//         <Modal.Header closeButton>
//           <Modal.Title>{product.name}</Modal.Title>
//         </Modal.Header>

//         <Modal.Body>
//           <div className="fiama-cart-success-content">
//             <img src={image} alt={product.name} />

//             <div>
//               <p className="fiama-cart-success-message">
//                 <span>âœ“</span> Successfully added to your Cart.
//               </p>

//               <div className="fiama-modal-actions">
//                 <Link
//                   to="/cart"
//                   className="fiama-modal-view-cart"
//                   onClick={() => setShowCartModal(false)}
//                 >
//                   View Cart
//                 </Link>

//                 <Link
//                   to="/checkout"
//                   className="fiama-modal-checkout"
//                   onClick={() => setShowCartModal(false)}
//                 >
//                   Checkout
//                 </Link>
//               </div>
//             </div>
//           </div>

//           <div className="fiama-modal-discount">
//             We want to give you 10% discount for your first order.
//             <br />
//             Use <strong>(fiama10)</strong> discount code at checkout.
//           </div>
//         </Modal.Body>
//       </Modal>

//       {/* QUICK VIEW POPUP */}
//       <Modal
//         show={showQuickView}
//         onHide={() => setShowQuickView(false)}
//         centered
//         size="lg"
//         className="fiama-quick-view-modal"
//       >
//         <Modal.Header closeButton>
//           <Modal.Title>Quick View</Modal.Title>
//         </Modal.Header>

//         <Modal.Body>
//           <div className="row align-items-center">
//             <div className="col-md-6">
//               <img
//                 src={image}
//                 alt={product.name}
//                 className="fiama-quick-view-image"
//               />
//             </div>

//             <div className="col-md-6">
//               <h4>{product.name}</h4>

//               <div className="product-price mb-3">
//                 <span>{product.price}</span>
//                 {product.oldPrice && <del>{product.oldPrice}</del>}
//               </div>

//               <p>
//                 {product.description || 'Beautiful fresh flowers for your special moments.'}
//               </p>

//               <Link
//                 to={`/product-details/${product.id}`}
//                 className="fiama-quick-view-details"
//                 onClick={() => setShowQuickView(false)}
//               >
//                 View Details
//               </Link>
//             </div>
//           </div>
//         </Modal.Body>
//       </Modal>
//     </>
//   );
// }


















import { useState } from 'react';
import { useCart } from '../../context/useCart.js';
import { useWishlist } from '../../context/useWishlist.js';
import { getProductImage } from '../../data/fiamaImages';
import { Link } from 'react-router-dom';
import { Modal } from 'react-bootstrap';

import {
  FiSearch,
  FiShoppingBag,
  FiShuffle,
  FiHeart,
  FiMinus,
  FiPlus,
  FiFacebook,
  FiTwitter,
  FiInstagram,
} from 'react-icons/fi';


export default function ProductCard({
  product,
  columnClass = 'col-lg-3 col-md-4 col-sm-6 col-6 mb-4',
}) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [showCartModal, setShowCartModal] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('#e55472');
  const [selectedSize, setSelectedSize] = useState('M');

  const image =
    product.image ||
    getProductImage(product.id || product.name?.length || 1);

  // SEARCH AND SHUFFLE: OPEN QUICK VIEW
  const openQuickView = (event) => {
    event?.preventDefault();
    event?.stopPropagation();

    setQuantity(1);
    setSelectedColor('#e55472');
    setSelectedSize('M');

    setShowCartModal(false);
    setShowQuickView(true);
  };

  // ADD TO CART: OPEN SUCCESS POPUP
  const handleAddToCart = (event) => {
    event?.preventDefault();
    event?.stopPropagation();

    addToCart({ ...product, image }, quantity);

    setShowQuickView(false);
    setShowCartModal(true);
  };

  // WISHLIST TOGGLE
  const handleWishlist = (event) => {
    event?.preventDefault();
    event?.stopPropagation();

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({ ...product, image });
    }
  };

  // CLOSE QUICK VIEW
  const closeQuickView = () => {
    setShowQuickView(false);
  };

  // CLOSE CART SUCCESS POPUP
  const closeCartModal = () => {
    setShowCartModal(false);
  };

  // QUANTITY
  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  return (
    <>
      {/* =====================================
          PRODUCT CARD
      ===================================== */}

      <div className={columnClass}>
        <div className="ltn__product-item text-center h-100">

          <div className="product-img fiama-product-image-wrap">

            {/* PRODUCT IMAGE */}
            <Link
              to={`/product-details/${product.id}`}
              className="text-decoration-none fiama-product-image-link"
            >
              <div className="ratio ratio-1x1 bg-white overflow-hidden">
                <img
                  src={image}
                  alt={product.name}
                  className="fiama-product-image"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = getProductImage(1);
                  }}
                />
              </div>
            </Link>

            {/* PRODUCT BADGE */}
            {product.badge && (
              <div className="product-badge">
                <ul>
                  <li className={product.badgeType || 'badge-1'}>
                    {product.badge}
                  </li>
                </ul>
              </div>
            )}

            {/* PRODUCT HOVER ACTIONS */}
            <div className="product-hover-action product-hover-action-2 fiama-product-hover">
              <ul className="fiama-product-actions">

                {/* SEARCH - QUICK VIEW */}
                <li className="fiama-action-search">
                  <button
                    type="button"
                    className="product-action-button"
                    title="Quick View"
                    aria-label={`Quick View ${product.name}`}
                    onClick={openQuickView}
                  >
                    <FiSearch aria-hidden="true" />
                  </button>
                </li>

                {/* ADD TO CART */}
                <li className="add-to-cart fiama-action-cart">
                  <button
                    type="button"
                    className="product-action-button"
                    title="Add to Cart"
                    aria-label={`Add ${product.name} to cart`}
                    onClick={handleAddToCart}
                  >
                    <span className="cart-text">
                      ADD TO CART
                    </span>

                    <span className="cart-icon">
                      <FiShoppingBag aria-hidden="true" />
                    </span>
                  </button>
                </li>

                {/* SHUFFLE - QUICK VIEW */}
                <li className="fiama-action-shuffle">
                  <button
                    type="button"
                    className="product-action-button"
                    title="View Quick"
                    aria-label={`View Quick ${product.name}`}
                    onClick={openQuickView}
                  >
                    <FiShuffle aria-hidden="true" />
                  </button>
                </li>

              </ul>
            </div>
          </div>

          {/* PRODUCT INFORMATION */}
          <div className="product-info">

            <h2 className="product-title">
              <Link to={`/product-details/${product.id}`}>
                {product.name}
              </Link>
            </h2>

            <div className="product-price">
              <span>{product.price}</span>

              {product.oldPrice && (
                <del>{product.oldPrice}</del>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* =====================================
          ADD TO CART SUCCESS MODAL
      ===================================== */}

      <Modal
        show={showCartModal}
        onHide={closeCartModal}
        centered
        className="fiama-cart-success-modal"
        aria-labelledby="fiama-cart-success-title"
      >
        <Modal.Header closeButton>
          <Modal.Title id="fiama-cart-success-title">
            {product.name}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>

          <div className="fiama-cart-success-content">

            <img
              src={image}
              alt={product.name}
              className="fiama-cart-success-image"
            />

            <div className="fiama-cart-success-info">

              <p className="fiama-cart-success-message">
                <span>âœ“</span>
                Successfully added to your Cart.
              </p>

              <div className="fiama-modal-actions">

                <Link
                  to="/cart"
                  className="fiama-modal-view-cart"
                  onClick={closeCartModal}
                >
                  View Cart
                </Link>

                <Link
                  to="/checkout"
                  className="fiama-modal-checkout"
                  onClick={closeCartModal}
                >
                  Checkout
                </Link>

              </div>
            </div>
          </div>

          <div className="fiama-modal-discount">
            We want to give you 10% discount for your first order.
            <br />
            Use <strong>(fiama10)</strong> discount code at checkout.
          </div>

        </Modal.Body>
      </Modal>

      {/* =====================================
          QUICK VIEW MODAL
      ===================================== */}

      <Modal
        show={showQuickView}
        onHide={closeQuickView}
        centered
        size="lg"
        className="fiama-quick-view-modal"
        aria-labelledby="fiama-quick-view-title"
      >

        <Modal.Header closeButton>
          <Modal.Title id="fiama-quick-view-title">
            {product.name}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>

          <div className="row align-items-center">

            {/* QUICK VIEW IMAGE */}
            <div className="col-md-6">

              <div className="fiama-quick-view-image-wrap">

                <img
                  src={image}
                  alt={product.name}
                  className="fiama-quick-view-image"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = getProductImage(1);
                  }}
                />

              </div>

            </div>

            {/* QUICK VIEW PRODUCT DETAILS */}
            <div className="col-md-6 fiama-quick-view-details">

              <h4>{product.name}</h4>

              <div className="product-price mb-3">

                <span>{product.price}</span>

                {product.oldPrice && (
                  <del>{product.oldPrice}</del>
                )}

              </div>

              <p className="fiama-quick-view-description">
                {product.description ||
                  'Beautiful fresh flowers for your special moments.'}
              </p>

              {/* COLOR OPTIONS */}
              <div className="fiama-quick-view-option">

                <h6>Color</h6>

                <div className="fiama-color-options">

                  {[
                    '#e55472',
                    '#80b14b',
                    '#5577b9',
                    '#e34435',
                    '#e6c62e',
                  ].map((color) => (

                    <button
                      key={color}
                      type="button"
                      className={
                        selectedColor === color ? 'active' : ''
                      }
                      style={{ backgroundColor: color }}
                      aria-label={`Select color ${color}`}
                      aria-pressed={selectedColor === color}
                      onClick={() => setSelectedColor(color)}
                    />

                  ))}

                </div>
              </div>

              {/* SIZE OPTIONS */}
              <div className="fiama-quick-view-option">

                <h6>Size</h6>

                <div className="fiama-size-options">

                  {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (

                    <button
                      key={size}
                      type="button"
                      className={
                        selectedSize === size ? 'active' : ''
                      }
                      aria-pressed={selectedSize === size}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>

                  ))}

                </div>
              </div>

              {/* QUANTITY AND PURCHASE BUTTONS */}
              <div className="fiama-quick-view-purchase">

                {/* QUANTITY */}
                <div className="fiama-quick-view-quantity">

                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    aria-label="Decrease quantity"
                  >
                    <FiMinus />
                  </button>

                  <span>{quantity}</span>

                  <button
                    type="button"
                    onClick={increaseQuantity}
                    aria-label="Increase quantity"
                  >
                    <FiPlus />
                  </button>

                </div>

                {/* ADD TO CART - KEEP */}
                <button
                  type="button"
                  className="fiama-quick-view-add-cart"
                  onClick={handleAddToCart}
                >
                  ADD TO CART
                </button>

                {/* WISHLIST - KEEP */}
                <button
                  type="button"
                  className="fiama-quick-view-wishlist"
                  aria-label="Wishlist"
                  title="Wishlist"
                >
                  <FiHeart />
                </button>

                {/* CANCEL - ADDED */}
                <button
                  type="button"
                  className="fiama-quick-view-cancel"
                  onClick={closeQuickView}
                >
                  CANCEL
                </button>

              </div>

              {/* SHARE OPTIONS */}
              <div className="fiama-quick-view-share">

                <span>Share:</span>

                <FiFacebook />
                <FiTwitter />
                <FiInstagram />

              </div>

            </div>

          </div>

        </Modal.Body>

      </Modal>
    </>
  );
}




