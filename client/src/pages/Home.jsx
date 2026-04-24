import React, { useState, useEffect } from 'react';
import { LayoutGrid, CheckCircle2, X } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

const Home = () => {
  const [activeTab, setActiveTab] = useState('Published');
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

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const displayedProducts = products.filter(p => 
    activeTab === 'Published' ? p.published : !p.published
  );

  return (
    <div style={{position: 'relative', minHeight: '100%'}}>
      <div className="tabs" style={{borderBottom: '1px solid #e2e8f0', marginBottom: '2rem'}}>
        <button 
          className="tab"
          style={{
            padding: '1rem 0', background: 'none', border: 'none', borderBottom: activeTab === 'Published' ? '2px solid #3b82f6' : '2px solid transparent', 
            fontWeight: 600, fontSize: '0.875rem', color: activeTab === 'Published' ? '#1e293b' : '#94a3b8', cursor: 'pointer', marginRight: '2rem'
          }}
          onClick={() => setActiveTab('Published')}
        >
          Published
        </button>
        <button 
          className="tab"
          style={{
            padding: '1rem 0', background: 'none', border: 'none', borderBottom: activeTab === 'Unpublished' ? '2px solid #3b82f6' : '2px solid transparent', 
            fontWeight: 600, fontSize: '0.875rem', color: activeTab === 'Unpublished' ? '#1e293b' : '#94a3b8', cursor: 'pointer'
          }}
          onClick={() => setActiveTab('Unpublished')}
        >
          Unpublished
        </button>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : displayedProducts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <LayoutGrid size={64} strokeWidth={1.5} color="#1e3a8a" />
          </div>
          <h3>No {activeTab} Products</h3>
          <p>
            Your {activeTab} Products will appear here<br/>
            Create your first product to publish
          </p>
        </div>
      ) : (
        <div className="product-grid">
          {displayedProducts.map(product => (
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
        onSuccess={fetchProducts}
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

export default Home;
