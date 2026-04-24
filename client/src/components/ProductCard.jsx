import React, { useState } from 'react';
import { Trash2, X } from 'lucide-react';
import api from '../services/api';

const ProductCard = ({ product, onProductUpdate, onEdit, showToast }) => {
  const [loading, setLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = product.images && product.images.length > 0 
    ? product.images 
    : ['https://placehold.co/400x300?text=No+Image'];

  const handleTogglePublish = async () => {
    setLoading(true);
    try {
      await api.put(`/products/${product._id}`, { published: !product.published });
      onProductUpdate();
    } catch (error) {
      console.error('Error toggling publish status', error);
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/products/${product._id}`);
      setShowDeleteModal(false);
      showToast('Product Deleted Successfully');
      onProductUpdate();
    } catch (error) {
      console.error('Error deleting product', error);
    }
  };

  return (
    <>
      <div className="product-card" style={{border: '1px solid #e2e8f0', borderRadius: '16px', boxShadow: 'none', padding: '1rem', backgroundColor: 'white'}}>
        
        {/* Image Container */}
        <div style={{position: 'relative', height: '220px', border: '1px solid #f1f5f9', borderRadius: '8px', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem'}}>
          <img 
            src={images[currentImageIndex]} 
            alt={product.name} 
            style={{maxHeight: '100%', maxWidth: '100%', objectFit: 'contain'}}
          />
          
          {/* Overlapping Pill Carousel Dots */}
          <div style={{
            position: 'absolute', 
            bottom: '-12px', 
            left: '50%', 
            transform: 'translateX(-50%)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '6px', 
            backgroundColor: 'white', 
            border: '1px solid #f1f5f9', 
            borderRadius: '20px', 
            padding: '4px 8px'
          }}>
            {images.map((_, idx) => (
              <div 
                key={idx} 
                onClick={() => setCurrentImageIndex(idx)}
                style={{
                  width: '6px', 
                  height: '6px', 
                  borderRadius: '50%', 
                  background: idx === currentImageIndex ? '#ef4444' : '#e2e8f0',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
              ></div>
            ))}
          </div>
        </div>
        
        <div className="product-details" style={{padding: '0'}}>
          <h3 style={{fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem'}}>{product.name}</h3>
          
          <div style={{display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.8rem'}}>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <span style={{color: '#94a3b8'}}>Product type -</span>
              <span style={{fontWeight: 500, color: '#334155'}}>{product.type}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <span style={{color: '#94a3b8'}}>Quantity Stock -</span>
              <span style={{fontWeight: 500, color: '#334155'}}>{product.stock}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <span style={{color: '#94a3b8'}}>MRP-</span>
              <span style={{fontWeight: 500, color: '#334155'}}>₹ {product.mrp}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <span style={{color: '#94a3b8'}}>Selling Price -</span>
              <span style={{fontWeight: 500, color: '#334155'}}>₹ {product.sellingPrice}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <span style={{color: '#94a3b8'}}>Brand Name -</span>
              <span style={{fontWeight: 500, color: '#334155'}}>{product.brand}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <span style={{color: '#94a3b8'}}>Total Number of images -</span>
              <span style={{fontWeight: 500, color: '#334155'}}>{images.length}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
              <span style={{color: '#94a3b8'}}>Exchange Eligibility -</span>
              <span style={{fontWeight: 500, color: '#334155'}}>{product.exchangeEligibility?.toUpperCase() || 'YES'}</span>
            </div>
          </div>

          <div style={{display: 'flex', gap: '0.5rem', marginTop: '1.5rem'}}>
            <button 
              onClick={handleTogglePublish}
              disabled={loading}
              style={{
                flex: 1,
                backgroundColor: product.published ? '#22c55e' : '#1d4ed8',
                color: 'white',
                border: 'none',
                padding: '0.6rem',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              {product.published ? 'Unpublish' : 'Publish'}
            </button>
            <button 
              onClick={() => onEdit(product)}
              style={{
                flex: 1,
                backgroundColor: 'white',
                border: '1px solid #cbd5e1',
                color: '#475569',
                padding: '0.6rem',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              Edit
            </button>
            <button 
              onClick={() => setShowDeleteModal(true)}
              style={{
                backgroundColor: 'white',
                border: '1px solid #cbd5e1',
                padding: '0.6rem',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Trash2 size={18} color="#94a3b8" />
            </button>
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{maxWidth: '400px', padding: '1.5rem'}}>
            <div className="modal-header" style={{borderBottom: 'none', marginBottom: '1rem'}}>
              <h2 style={{fontSize: '1rem', fontWeight: 600, color: '#1e293b'}}>Delete Product</h2>
              <button className="btn-close" onClick={() => setShowDeleteModal(false)}>
                <X size={20} />
              </button>
            </div>
            <p style={{fontSize: '0.875rem', color: '#475569', marginBottom: '1.5rem', lineHeight: '1.5'}}>
              Are you sure you really want to delete this Product<br/>
              "{product.name}" ?
            </p>
            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
              <button 
                onClick={confirmDelete}
                style={{backgroundColor: '#1d4ed8', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '6px', fontWeight: 600, cursor: 'pointer'}}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
