import { Route } from 'react-router';
import Layout from '../layout/Layout';
// Page imports
import {
  AdminDetails,
  Admins,
  CreateAdmin,
  CreateProduct,
  Home,
  ProductDetails,
  Products,
  UpdateAdmin,
  UpdateProduct
} from '../pages';

import ProtectedRoute from '../guards/ProtectedRoute';

const MainRoutes = () => {
  const allRules = ['user', 'consultant', 'pre-consultant'];

  return (
    <>
      {/* Protected Dashboard Routes */}
      <Route element={<ProtectedRoute allowedRules={allRules} />}>
        <Route element={<Layout />}>
          <Route path="/">
            <Route index element={<Home />} />

            <Route path="/products">
              <Route index element={<Products />} />
              <Route path="create" element={<CreateProduct />} />
              <Route path=":productId">
                <Route index element={<ProductDetails />} />
                <Route path="update" element={<UpdateProduct />} />
              </Route>
            </Route>

            <Route path="/admins">
              <Route index element={<Admins />} />
              <Route path="create" element={<CreateAdmin />} />
              <Route path=":adminId">
                <Route index element={<AdminDetails />} />
                <Route path="update" element={<UpdateAdmin />} />
              </Route>
            </Route>
          </Route>
        </Route>
      </Route>
    </>
  );
};

export default MainRoutes;
