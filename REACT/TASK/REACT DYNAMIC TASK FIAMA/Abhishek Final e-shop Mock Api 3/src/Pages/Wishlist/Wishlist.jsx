import { formatCurrency } from "../../utils/formatters";
import EmptyState from "../../Components/Common/EmptyState";
import { useDispatch, useSelector } from "react-redux";
import { Container, Table, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { removeFromWishlist } from "../../Redux/Features/WishlistSlice";
import { addToCart } from "../../Redux/Features/CartSlice";
import { toast } from "react-toastify";
import Breadcrumb from "../../Components/Common/Breadcrumb";

export default function Wishlist() {
  const items = useSelector((s) => s.wishlist.items);
  const dispatch = useDispatch();

  return (
    <>
      <Breadcrumb title="Wishlist" />

      <Container className="section-space wishlist-page-container">
        {!items.length ? (
          <EmptyState title="Your wishlist is empty">
            <Button as={Link} to="/shop" className="btn-rose">
              Explore Products
            </Button>
          </EmptyState>
        ) : (
          <div className="table-responsive wishlist-table-wrap">
            <Table className="wishlist-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Availability</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {items.map((p) => (
                  <tr key={p.id}>
                    <td className="wishlist-remove-cell">
                      <button
                        type="button"
                        className="wishlist-remove-button"
                        aria-label={`Remove ${p.title} from wishlist`}
                        onClick={() => {
                          dispatch(removeFromWishlist(p.id));
                          toast.info("Product removed from wishlist");
                        }}
                      >
                        ×
                      </button>
                    </td>

                    <td>
                      <div className="wishlist-product">
                        <Link to={`/product/${p.id}`}>
                          <img
                            src={p.thumbnail || p.images?.[0]}
                            alt={p.title}
                          />
                        </Link>

                        <Link
                          className="wishlist-product-name"
                          to={`/product/${p.id}`}
                        >
                          {p.title}
                        </Link>
                      </div>
                    </td>

                    <td className="wishlist-price">
                      {formatCurrency(p.price)}
                    </td>

                    <td>
                      <span
                        className={
                          Number(p.stock) > 0
                            ? "wishlist-stock"
                            : "wishlist-stock wishlist-out-stock"
                        }
                      >
                        {Number(p.stock) > 0
                          ? "In Stock"
                          : "Out of Stock"}
                      </span>
                    </td>

                    <td>
                      <Button
                        className="wishlist-add-button"
                        disabled={Number(p.stock) <= 0}
                        onClick={() => {
                          dispatch(addToCart({ ...p, quantity: 1 }));
                          dispatch(removeFromWishlist(p.id));
                          toast.success("Moved to cart");
                        }}
                      >
                        Add to Cart
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Container>
    </>
  );
}
