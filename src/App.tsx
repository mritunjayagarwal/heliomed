import { Navigate, Route, Routes } from 'react-router'
import { Layout } from '@/components/layout/Layout/Layout'
import { CategoryPage } from '@/pages/CategoryPage'
import { EndourologyPage } from '@/pages/EndourologyPage'
import { ContactPage } from '@/pages/ContactPage'
import { HomePage } from '@/pages/HomePage'
import { ProductPage } from '@/pages/ProductPage'
import { ProductsPage } from '@/pages/ProductsPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="contact" element={<ContactPage />} />
        {/* Blocked for now: swap back to <CategoriesPage /> to restore it. */}
        <Route path="categories" element={<Navigate to="/products" replace />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/endourology" element={<EndourologyPage />} />
        <Route path="products/:id" element={<CategoryPage />} />
        <Route path="products/:categoryId/:productId" element={<ProductPage />} />
      </Route>
    </Routes>
  )
}
