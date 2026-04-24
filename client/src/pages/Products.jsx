import React, { useState, useEffect } from 'react';
import { LayoutGrid, Plus, CheckCircle2, X } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (error) {
      console.error('Error fetching products', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleModalSuccess = () => {
    fetchProducts();
    if (selectedProduct) {
      // Don't show toast for edit according to current screenshots, or maybe they do? We'll just show it.
    } else {
      showToast('Product added Successfully');
    }
  };

  return (
    <div style={{position: 'relative', minHeight: '100%'}}>
      <div className="page-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h1 style={{fontSize: '1.25rem', fontWeight: 700, color: '#1e293b'}}>Products</h1>
        <button 
          onClick={handleAddProduct}
          style={{display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: '#475569', fontWeight: 600, fontSize: '1rem', cursor: 'pointer'}}
        >
          <Plus size={18} /> Add Products
        </button>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <LayoutGrid size={64} strokeWidth={1.5} />
          </div>
          <h3>Feels a little empty over here...</h3>
          <p>
            You can create products without connecting store<br/>
            you can add products to store anytime
          </p>
          <button onClick={handleAddProduct} className="btn-primary">
            Add your Products
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <ProductCard 
              key={product._id} 
              product={product} 
              onProductUpdate={fetchProducts}
              onEdit={handleEditProduct}
              showToast={showToast}
            />
          ))}
        </div>
      )}

      <ProductModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={selectedProduct}
        onSuccess={handleModalSuccess}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          backgroundColor: 'white', padding: '0.75rem 1.5rem', borderRadius: '8px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '1rem',
          border: '1px solid #e2e8f0', zIndex: 100
        }}>
          <CheckCircle2 size={20} color="#22c55e" fill="#dcfce7" />
          <span style={{fontWeight: 600, color: '#1e293b', fontSize: '0.875rem'}}>{toastMessage}</span>
          <button onClick={() => setToastMessage('')} style={{background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center'}}>
            <X size={16} color="#94a3b8" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
