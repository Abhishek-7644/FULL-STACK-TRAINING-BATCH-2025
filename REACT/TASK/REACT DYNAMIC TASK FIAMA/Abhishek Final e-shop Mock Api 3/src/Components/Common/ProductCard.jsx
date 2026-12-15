



import { useState } from "react";
import { formatCurrency } from "../../utils/formatters";
import { Card, Button, Modal } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaHeart,
  FaShoppingBag,
  FaSearch,
  FaExchangeAlt,
  FaTimes,
  FaMinus,
  FaPlus,
  FaCheckCircle,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcAmex,
  FaCcDiscover,
  FaCcApplePay,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../Redux/Features/CartSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../Redux/Features/WishlistSlice";
import {
  addToCompare,
} from "../../Redux/Features/CompareSlice";
import { toast } from "react-toastify";

export default function ProductCard({ product, showRating = false }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((state) => state.auth.user);
  const requireLogin = () => {
    if (user) return true;
    toast.info("Please login to use this feature");
    navigate("/login", { state: { from: location } });
    return false;
  };

  const [showQuickView, setShowQuickView] = useState(false);
  const [showAdded, setShowAdded] = useState(false);

  const [compareSuccess, setCompareSuccess] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(3);
  const [selectedSize, setSelectedSize] = useState("M");

  const wished = useSelector((state) =>
    state.wishlist.items.some((item) => item.id === product.id)
  );

  const compared = useSelector((state) =>
    state.compare.items.some((item) => item.id === product.id)
  );

  const compareCount = useSelector(
    (state) => state.compare.items.length
  );

  const image = product.thumbnail || product.images?.[0] || "";
  const price = Number(product.price || 0);

  const oldPrice =
    product.discountPercentage > 0
      ? price / (1 - Number(product.discountPercentage) / 100)
      : null;

  const reviewCount = product.reviews?.length || 95;

  const colors = [
    "#df6688",
    "#a5c86c",
    "#7460bd",
    "#ffffff",
    "#ed1717",
    "#f1e900",
  ];

  const sizes = ["S", "M", "L", "XL", "XXL"];

  const openQuickView = () => {
    setQuantity(1);
    setSelectedColor(3);
    setSelectedSize("M");
    setCompareSuccess("");
    setShowQuickView(true);
  };

  const closeQuickView = () => {
    setShowQuickView(false);
    setCompareSuccess("");
  };

  // Add to Cart
  const add = (amount = 1) => {
        if (!requireLogin()) return;
if (Number(product.stock) === 0) {
      toast.warning("This product is currently out of stock");
      return;
    }

    const stock = Number(product.stock) || Infinity;

    const safeAmount = Math.min(
      stock,
      Math.max(1, Number(amount) || 1)
    );

    dispatch(
      addToCart({
        ...product,
        quantity: safeAmount,
        selectedColor: colors[selectedColor],
        selectedSize,
      })
    );

    setQuantity(safeAmount);
    setShowQuickView(false);
    setCompareSuccess("");
    setShowAdded(true);
  };

  // Wishlist
  const wish = () => {
        if (!requireLogin()) return;
if (wished) {
      dispatch(removeFromWishlist(product.id));
      toast.info("Removed from wishlist");
    } else {
      dispatch(addToWishlist(product));
      toast.success("Added to wishlist");
    }
  };

  // Compare
  const compare = () => {
        if (!requireLogin()) return;
setQuantity(1);
    setSelectedColor(3);
    setSelectedSize("M");

    if (compared) {
      setCompareSuccess("Already Added in Compare");
      setShowQuickView(true);
      return;
    }

    if (compareCount >= 4) {
      toast.warning("You can compare up to 4 products");
      return;
    }

    dispatch(addToCompare(product));

    setCompareSuccess("Added Successfully in Compare");
    setShowQuickView(true);
  };

  const changeProductColor = (color, index) => {
    setSelectedColor(index);
  };

  return (
    <>
      <Card className="product-card h-100">
        <div className="product-image-wrap">
          <Link to={`/product/${product.id}`}>
            <Card.Img
              src={image}
              alt={product.title}
              loading="lazy"
            />
          </Link>

          {product.discountPercentage > 0 && (
            <span className="sale-tag">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}

          <div className="product-actions">
            <button
              type="button"
              onClick={openQuickView}
              aria-label="Quick view"
              title="Quick View"
            >
              <FaSearch />
            </button>

            <button
              type="button"
              onClick={() => add(1)}
              disabled={Number(product.stock) === 0}
              aria-label="Add to cart"
              title="Add to Cart"
            >
              <FaShoppingBag />
            </button>

            <button
              type="button"
              onClick={compare}
              aria-label="Compare product"
              title="Quick-View / Compare"
              className={compared ? "is-compared" : ""}
            >
              <FaExchangeAlt />
            </button>

            <button
              type="button"
              onClick={wish}
              aria-label="Toggle wishlist"
              title="Wishlist"
              className={wished ? "is-wished" : ""}
            >
              <FaHeart />
            </button>
          </div>
        </div>

        <Card.Body>

          {/* Stars appear only when showRating is true */}
          {showRating && (
            <div
              className="related-rating-stars"
              aria-label="Product rating"
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className="star"
                  aria-hidden="true"
                >
                  ★
                </span>
              ))}
            </div>
          )}

          <div className="product-category">
            {product.brand || product.category || "Collection"}
          </div>

          <Card.Title as={Link} to={`/product/${product.id}`}>
            {product.title}
          </Card.Title>

          <div className="product-price">
            {formatCurrency(price)}
            {oldPrice && <del>{formatCurrency(oldPrice)}</del>}
          </div>

          <Button
            className="quick-add"
            onClick={() => add(1)}
            disabled={Number(product.stock) === 0}
          >
            {Number(product.stock) === 0
              ? "Out of Stock"
              : "Add to Cart"}
          </Button>
        </Card.Body>
      </Card>

      {/* QUICK VIEW MODAL */}
      <Modal
        show={showQuickView}
        onHide={closeQuickView}
        centered
        size="lg"
        className={`fiama-quick-modal quick-view-color-${selectedColor}`}
      >
        <button
          type="button"
          className="fiama-modal-close"
          onClick={closeQuickView}
          aria-label="Close quick view"
        >
          <FaTimes />
        </button>

        <Modal.Body>
          {compareSuccess && (
            <div
              className="compare-success-banner"
              role="status"
              aria-live="polite"
            >
              <FaCheckCircle />
              <span>{compareSuccess}</span>
            </div>
          )}

          <div className="quick-view-layout">
            <div className="quick-view-image">
              <img src={image} alt={product.title} />
            </div>

            <div className="quick-view-info">
              <h2>{product.title}</h2>

              <div className="quick-view-price-row">
                <span className="quick-view-price">
                  {formatCurrency(price)}
                </span>

                {oldPrice && (
                  <del>{formatCurrency(oldPrice)}</del>
                )}

                <span className="quick-view-rating">
                  <span>★★★★★</span>
                  <small>({reviewCount} Reviews)</small>
                </span>
              </div>

              <p className="quick-view-description">
                {product.description ||
                  "Explore this product from our collection."}
              </p>

              {/* COLOR OPTIONS */}
              <div className="quick-option">
                <span className="option-title">Color</span>

                <div className="quick-colors">
                  {colors.map((color, index) => (
                    <button
                      key={color}
                      type="button"
                      aria-label={`Select color ${index + 1}`}
                      title={`Select color ${index + 1}`}
                      className={`quick-color-swatch quick-color-swatch-${index} ${selectedColor === index ? "active" : ""}`}
                      onClick={() =>
                        changeProductColor(color, index)
                      }
                    />
                  ))}
                </div>
              </div>

              {/* SIZE OPTIONS */}
              <div className="quick-option">
                <span className="option-title">Size</span>

                <div className="quick-sizes">
                  {sizes.map((size) => (
                    <button
                      type="button"
                      key={size}
                      className={
                        selectedSize === size ? "active" : ""
                      }
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* QUANTITY AND CART */}
              <div className="quick-view-bottom">
                <div className="quick-view-quantity">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((value) =>
                        Math.max(1, value - 1)
                      )
                    }
                    aria-label="Decrease quantity"
                  >
                    <FaMinus />
                  </button>

                  <span>{String(quantity).padStart(2, "0")}</span>

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((value) =>
                        Math.min(
                          Number(product.stock) || 99,
                          value + 1
                        )
                      )
                    }
                    disabled={
                      quantity >= (Number(product.stock) || 99)
                    }
                    aria-label="Increase quantity"
                  >
                    <FaPlus />
                  </button>
                </div>

                <Button
                  className="quick-view-add"
                  onClick={() => add(quantity)}
                  disabled={Number(product.stock) === 0}
                >
                  ADD TO CART
                </Button>

                <button
                  type="button"
                  className={`quick-view-wishlist ${
                    wished ? "active" : ""
                  }`}
                  onClick={wish}
                  aria-label="Add to wishlist"
                >
                  <FaHeart />
                </button>
              </div>

              {/* SOCIAL SHARE */}
              <div className="quick-view-share">
                <span>Share:</span>
                <FaFacebookF />
                <FaTwitter />
                <FaPinterestP />
                <FaInstagram />
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      {/* ADD TO CART SUCCESS MODAL */}
      <Modal
        show={showAdded}
        onHide={() => setShowAdded(false)}
        centered
        className="fiama-added-modal"
      >
        <button
          type="button"
          className="fiama-modal-close"
          onClick={() => setShowAdded(false)}
          aria-label="Close confirmation"
        >
          <FaTimes />
        </button>

        <Modal.Body>
          <div className="added-success-content">
            <div className="added-product">
              <img src={image} alt={product.title} />

              <div>
                <strong>{product.title}</strong>

                <div className="added-success-message">
                  <FaCheckCircle />
                  Successfully added to your Cart
                </div>

                <span>Quantity: {quantity}</span>

                <b>{formatCurrency(price * quantity)}</b>

                <div className="added-modal-actions">
                  <Button
                    as={Link}
                    to="/cart"
                    onClick={() => setShowAdded(false)}
                  >
                    View Cart
                  </Button>

                  <Button
                    as={Link}
                    to="/checkout"
                    onClick={() => setShowAdded(false)}
                  >
                    Checkout
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="added-discount">
            <p>
              We want to give you <strong>10% discount</strong> for
              your first order.
            </p>

            <p>
              Use <strong>(fiama10)</strong> discount code at checkout.
            </p>
          </div>

          <div className="payment-icons">
            <FaCcVisa />
            <FaCcMastercard />
            <FaCcPaypal />
            <FaCcAmex />
            <FaCcDiscover />
            <FaCcApplePay />
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}




