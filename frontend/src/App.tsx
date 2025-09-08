import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CustomersPage from './pages/CustomersPage';
import EmployeesPage from './pages/EmployeesPage';
import InventoryPage from './pages/InventoryPage';
import ManufacturingPage from './pages/ManufacturingPage';
import OrdersPage from './pages/OrdersPage';
import ProductsPage from './pages/ProductsPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <nav className="bg-gray-800 text-white p-4 flex space-x-4">
          <Link to="/" className="hover:underline">Dashboard</Link>
          <Link to="/customers" className="hover:underline">Customers</Link>
          <Link to="/employees" className="hover:underline">Employees</Link>
          <Link to="/inventory" className="hover:underline">Inventory</Link>
          <Link to="/products" className="hover:underline">Products</Link>
          <Link to="/inventory-delivery" className="hover:underline">Deliver Items</Link>
          <Link to="/delivery-history" className="hover:underline">Delivery History</Link>
          <Link to="/manufacturing" className="hover:underline">Manufacturing</Link>
          <Link to="/orders" className="hover:underline">Orders</Link>
        </nav>
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/manufacturing" element={<ManufacturingPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/inventory-delivery" element={React.createElement(require('./pages/InventoryDeliveryPage').default)} />
            <Route path="/delivery-history" element={React.createElement(require('./pages/DeliveryHistoryPage').default)} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
