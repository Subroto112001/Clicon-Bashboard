import React from "react";
import Page from "./Pages/DashBoard";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LetsCreateBanner from "./components/dashBoard/Banner/LetsCreateBanner";
import BannerList from "./components/dashBoard/Banner/BannerList";
import CreateCategory from "./components/dashBoard/Category/CreateCategory";
import CategoryList from "./components/dashBoard/Category/CategoryList";
import EditBanner from "./components/dashBoard/Banner/EditBanner";
import EditCategory from "./components/dashBoard/Category/EditCategory ";
import CreateSubCategory from "./components/dashBoard/SubCategory/CreateSubCategory";
import SubCategoryList from "./components/dashBoard/SubCategory/SubcategoryList";
import EditSubCategory from "./components/dashBoard/SubCategory/EditSubCategory";
import CreateBrand from "./components/dashBoard/Brand/CreateBrand";
import EditBrand from "./components/dashBoard/Brand/EditBrand";
import SignupPage from "./components/auth/Signup";
import LoginPage from "./components/auth/Signin";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { OTPPage } from "./components/auth/OtpPage";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import AllBrandList from "./components/dashBoard/Brand/AllBrandList";
import CreateSingleProduct from "./components/dashBoard/Product/CreateSingleProduct";
import AllProducts from "./components/dashBoard/Product/AllProducts";
import UpdateSingleProduct from "./components/dashBoard/Product/UpdateSingleProduct";
import CreateVariant from "./components/dashBoard/Variant/CreateVariant";
import CreateMultipleProduct from "./components/dashBoard/Product/CreateMultipleProduct";
import AllVariantProductList from "./components/dashBoard/Variant/AllVariantProductList";
import DashboardWelcome from "./components/dashBoard/dashBoardWelcome/DashBoardWelcome";
import EditVariant from "./components/dashBoard/Variant/EditVariant";

const App = () => {
  // Create a client
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <BrowserRouter>
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          theme="colored"
        />
        <Routes>
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/signin" element={<LoginPage />} />
          <Route path="/veryfication" element={<OTPPage />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Page />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardWelcome />} />
            <Route path="/create-banner" element={<LetsCreateBanner />} />
            <Route path="/all-banners" element={<BannerList />} />
            <Route path="/edit-banners/:slug" element={<EditBanner />} />
            <Route path="/create-category" element={<CreateCategory />} />
            <Route path="/all-categories" element={<CategoryList />} />
            <Route path="/update-Categories/:slug" element={<EditCategory />} />
            <Route
              path="/create-subcategories"
              element={<CreateSubCategory />}
            />
            <Route path="/all-subcategories" element={<SubCategoryList />} />
            <Route
              path="/edit-subcategories/:slug"
              element={<EditSubCategory />}
            />
            <Route path="/create-brands" element={<CreateBrand />} />
            <Route path="/edit-brands/:slug" element={<EditBrand />} />
            <Route path="/all-brands" element={<AllBrandList />} />
            {/* --------------- product --------------- */}
            <Route path="/create-products" element={<CreateSingleProduct />} />
            <Route
              path="/create-multiple-products"
              element={<CreateMultipleProduct />}
            />
            <Route path="/all-products" element={<AllProducts />} />
            <Route
              path="/edit-products/:slug"
              element={<UpdateSingleProduct />}
            />
            <Route path="/create-variant" element={<CreateVariant />} />
            <Route path="/all-variants" element={<AllVariantProductList />} />
            <Route path="/edit-variants/:slug" element={<EditVariant />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
