






// import { Link } from 'react-router-dom';
// import { Button, Table } from 'react-bootstrap';
// import {
//   FiTrash2,
//   FiShoppingBag,
//   FiHeart,
// } from 'react-icons/fi';

// import { getProductImage } from '../../data/fiamaImages';
// import BrandLogoSection from '../../components/Common/BrandLogoSection.jsx';

// const wishlistItems = [
//   {
//     id: 1,
//     name: 'Pink Flower Tree',
//     price: '$18.00',
//     stock: 'In Stock',
//     image: getProductImage(1),
//   },
//   {
//     id: 2,
//     name: 'Premium Joyful',
//     price: '$25.00',
//     stock: 'In Stock',
//     image: getProductImage(2),
//   },
//   {
//     id: 3,
//     name: 'The White Rose',
//     price: '$32.00',
//     stock: 'In Stock',
//     image: getProductImage(3),
//   },
//   {
//     id: 4,
//     name: 'Red Rose Bouquet',
//     price: '$29.00',
//     stock: 'In Stock',
//     image: getProductImage(4),
//   },
// ];

// export default function Wishlist() {
//   return (
//     <main>
//       {/* BREADCRUMB */}
//       <section className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white---">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="ltn__breadcrumb-inner text-center">
//                 <h1 className="ltn__page-title">Wishlist</h1>

//                 <div className="ltn__breadcrumb-list">
//                   <ul>
//                     <li><Link to="/">Home</Link></li>
//                     <li>Wishlist</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* WISHLIST AREA */}
//       <section className="ltn__wishlist-area mb-100">
//         <div className="container">
//           <div className="table-responsive">
//             <Table className="table">
//               <thead>
//                 <tr>
//                   <th>Product</th>
//                   <th>Product Name</th>
//                   <th>Unit Price</th>
//                   <th>Stock Status</th>
//                   <th>Action</th>
//                   <th>Remove</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {wishlistItems.map((item) => (
//                   <tr key={item.id}>
//                     <td>
//                       <Link to="/shop" className="d-inline-block">
//                         <img
//                           src={item.image}
//                           alt={item.name}
//                           width="80"
//                           height="80"
//                           className="fiama-wishlist-product-image"
//                         />
//                       </Link>
//                     </td>

//                     <td>
//                       <Link to="/shop">{item.name}</Link>
//                     </td>

//                     <td>{item.price}</td>

//                     <td>
//                       <span className="text-success">
//                         {item.stock}
//                       </span>
//                     </td>

//                     <td>
//                       <Button
//                         type="button"
//                         className="theme-btn-1"
//                         disabled
//                       >
//                         <FiShoppingBag className="me-2" />
//                         Add to Cart
//                       </Button>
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

//           {/* CONTINUE SHOPPING */}
//           <div className="text-center mt-5">
//             <Link to="/shop" className="theme-btn-1 btn">
//               <FiHeart className="me-2" />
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


















import { Link } from 'react-router-dom';
import { Button, Table } from 'react-bootstrap';

import {
  FiTrash2,
  FiShoppingBag,
  FiHeart,
} from 'react-icons/fi';

import { getProductImage } from '../../data/fiamaImages';
import BrandLogoSection from '../../components/Common/BrandLogoSection.jsx';

const wishlistItems = [
  {
    id: 1,
    name: 'Pink Flower Tree',
    price: '$18.00',
    stock: 'In Stock',
    image: getProductImage(1),
  },
  {
    id: 2,
    name: 'Premium Joyful',
    price: '$25.00',
    stock: 'In Stock',
    image: getProductImage(2),
  },
  {
    id: 3,
    name: 'The White Rose',
    price: '$32.00',
    stock: 'In Stock',
    image: getProductImage(3),
  },
  {
    id: 4,
    name: 'Red Rose Bouquet',
    price: '$29.00',
    stock: 'In Stock',
    image: getProductImage(4),
  },
];

export default function Wishlist() {
  return (
    <main>

      {/* BREADCRUMB */}
      <section className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white---">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__breadcrumb-inner text-center">

                <h1 className="ltn__page-title">
                  Wishlist
                </h1>

                <div className="ltn__breadcrumb-list">
                  <ul>
                    <li>
                      <Link to="/">Home</Link>
                    </li>
                    <li>Wishlist</li>
                  </ul>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WISHLIST TABLE */}
      <section className="ltn__wishlist-area mb-100">
        <div className="container">

          <div className="table-responsive fiama-wishlist-table">

            <Table className="table">

              <thead>
                <tr>
                  <th className="wishlist-remove-column"></th>
                  <th>Product</th>
                  <th>Product Name</th>
                  <th>Unit Price</th>
                  <th>Stock Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {wishlistItems.map((item) => (
                  <tr key={item.id}>

                    {/* REMOVE */}
                    <td className="wishlist-remove-column">
                      <Button
                        type="button"
                        variant="link"
                        disabled
                        aria-label={`Remove ${item.name}`}
                        className="fiama-wishlist-remove"
                      >
                        <FiTrash2 />
                      </Button>
                    </td>

                    {/* PRODUCT IMAGE */}
                    <td className="wishlist-image-column">
                      <Link to="/shop">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="fiama-wishlist-product-image"
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = getProductImage(1);
                          }}
                        />
                      </Link>
                    </td>

                    {/* PRODUCT NAME */}
                    <td className="wishlist-name-column">
                      <Link
                        to="/shop"
                        className="fiama-wishlist-product-name"
                      >
                        {item.name}
                      </Link>
                    </td>

                    {/* PRICE */}
                    <td className="wishlist-price-column">
                      {item.price}
                    </td>

                    {/* STOCK */}
                    <td className="wishlist-stock-column">
                      <span className="text-success">
                        {item.stock}
                      </span>
                    </td>

                    {/* ACTION */}
                    <td className="wishlist-action-column">
                      <Button
                        type="button"
                        className="theme-btn-1 fiama-wishlist-cart-btn"
                        disabled
                      >
                        <FiShoppingBag className="me-2" />
                        Add to Cart
                      </Button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </Table>
          </div>

          {/* CONTINUE SHOPPING */}
          <div className="text-center mt-5">
            <Link to="/shop" className="theme-btn-1 btn">
              <FiHeart className="me-2" />
              Continue Shopping
            </Link>
          </div>

          {/* BRAND LOGOS */}
          <div className="mt-5">
            <BrandLogoSection />
          </div>

        </div>
      </section>

    </main>
  );
}

