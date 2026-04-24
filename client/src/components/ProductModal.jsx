import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import api from '../services/api';

const ProductModal = ({ isOpen, onClose, product, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    stock: '',
    mrp: '',
    sellingPrice: '',
    brand: '',
    exchangeEligibility: 'Yes',
    images: []
  });
  
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        type: product.type || '',
        stock: product.stock || '',
        mrp: product.mrp || '',
        sellingPrice: product.sellingPrice || '',
        brand: product.brand || '',
        exchangeEligibility: product.exchangeEligibility || 'Yes',
        images: product.images || []
      });
      setFormErrors({});
    } else {
      setFormData({
        name: '',
        type: '',
        stock: '',
        mrp: '',
        sellingPrice: '',
        brand: '',
        exchangeEligibility: 'Yes',
        images: []
      });
      setFormErrors({});
    }
  }, [product, isOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: null });
    }
  };

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, reader.result]
        }));
      };
      reader.readAsDataURL(file);
    });
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveImage = (indexToRemove) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, index) => index !== indexToRemove)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Please enter product name';
    }
    
    if (!formData.type) {
      errors.type = 'Please select product type';
    }

    if (!formData.description?.trim() && formData.images.length === 0) {
      errors._global = 'Please provide either a product description or upload at least one image.';
    }
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setLoading(true);

    const payload = {
      ...formData,
      images: formData.images
    };

    try {
      if (product) {
        await api.put(`/products/${product._id}`, payload);
      } else {
        await api.post('/products', payload);
      }
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      setFormErrors({ _global: err.response?.data?.message || 'Something went wrong' });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{maxWidth: '500px', padding: '1.5rem 2rem', borderRadius: '12px'}}>
        <div className="modal-header" style={{borderBottom: 'none', marginBottom: '1rem'}}>
          <h2 style={{fontSize: '1.125rem', fontWeight: 600, color: '#1e293b'}}>
            {product ? 'Edit Product' : 'Add Product'}
          </h2>
          <button className="btn-close" onClick={onClose} style={{color: '#64748b'}}>
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        {formErrors._global && <div style={{color: '#ef4444', marginBottom: '1rem', fontSize: '0.875rem'}}>{formErrors._global}</div>}

        <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.25rem'}}>
          
          <div className="form-group" style={{marginBottom: 0}}>
            <label className="form-label" style={{fontWeight: 500, color: '#475569', fontSize: '0.8rem'}}>Product Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              className="form-input" 
              placeholder="Enter product name" 
              style={{
                padding: '0.6rem 1rem', 
                borderColor: formErrors.name ? '#ef4444' : 'var(--border)'
              }}
            />
            {formErrors.name && <div style={{color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem'}}>{formErrors.name}</div>}
          </div>

          <div className="form-group" style={{marginBottom: 0}}>
            <label className="form-label" style={{fontWeight: 500, color: '#475569', fontSize: '0.8rem'}}>Product Type</label>
            <select name="type" value={formData.type} onChange={handleChange} className="form-input" style={{padding: '0.6rem 1rem', borderColor: formErrors.type ? '#ef4444' : 'var(--border)'}}>
              <option value="" disabled>Select product type</option>
              <option value="Foods">Foods</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothes">Clothes</option>
              <option value="Beauty Products">Beauty Products</option>
              <option value="Others">Others</option>
            </select>
            {formErrors.type && <div style={{color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem'}}>{formErrors.type}</div>}
          </div>

          <div className="form-group" style={{marginBottom: 0}}>
            <label className="form-label" style={{fontWeight: 500, color: '#475569', fontSize: '0.8rem'}}>Quantity Stock</label>
            <input type="text" name="stock" value={formData.stock} onChange={handleChange} className="form-input" placeholder="Total numbers of Stock available" style={{padding: '0.6rem 1rem'}} />
          </div>

          <div className="form-group" style={{marginBottom: 0}}>
            <label className="form-label" style={{fontWeight: 500, color: '#475569', fontSize: '0.8rem'}}>MRP</label>
            <input type="text" name="mrp" value={formData.mrp} onChange={handleChange} className="form-input" placeholder="Total numbers of Stock available" style={{padding: '0.6rem 1rem'}} />
          </div>

          <div className="form-group" style={{marginBottom: 0}}>
            <label className="form-label" style={{fontWeight: 500, color: '#475569', fontSize: '0.8rem'}}>Selling Price</label>
            <input type="text" name="sellingPrice" value={formData.sellingPrice} onChange={handleChange} className="form-input" placeholder="Total numbers of Stock available" style={{padding: '0.6rem 1rem'}} />
          </div>

          <div className="form-group" style={{marginBottom: 0}}>
            <label className="form-label" style={{fontWeight: 500, color: '#475569', fontSize: '0.8rem'}}>Brand Name</label>
            <input type="text" name="brand" value={formData.brand} onChange={handleChange} className="form-input" placeholder="Total numbers of Stock available" style={{padding: '0.6rem 1rem'}} />
          </div>

          <div className="form-group" style={{marginBottom: 0}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem'}}>
              <label className="form-label" style={{fontWeight: 500, color: '#475569', fontSize: '0.8rem', margin: 0}}>Upload Product Images</label>
              {formData.images.length > 0 && (
                <span onClick={handleFileClick} style={{fontSize: '0.75rem', fontWeight: 600, color: '#475569', cursor: 'pointer'}}>Add More Photos</span>
              )}
            </div>
            
            <input 
              type="file" 
              multiple 
              accept="image/*" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={handleFileChange} 
            />

            <div 
              style={{
                border: '1px dashed #cbd5e1', 
                borderRadius: '8px', 
                padding: formData.images.length > 0 ? '1rem' : '2rem 1rem', 
                display: 'flex',
                flexDirection: formData.images.length > 0 ? 'row' : 'column',
                alignItems: 'center',
                justifyContent: formData.images.length > 0 ? 'flex-start' : 'center',
                gap: '1rem',
                cursor: formData.images.length === 0 ? 'pointer' : 'default',
                minHeight: '100px',
                flexWrap: 'wrap'
              }}
              onClick={() => { if (formData.images.length === 0) handleFileClick(); }}
            >
              {formData.images.length === 0 ? (
                <div style={{textAlign: 'center', color: '#94a3b8', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'}}>
                  <input 
                    type="text" 
                    name="description" 
                    value={formData.description || ''} 
                    onChange={handleChange} 
                    onClick={(e) => e.stopPropagation()}
                    placeholder="Enter Description"
                    style={{border: 'none', borderBottom: '1px solid #cbd5e1', background: 'transparent', textAlign: 'center', outline: 'none', color: '#64748b', fontSize: '0.875rem', paddingBottom: '2px'}}
                  />
                  <span style={{color: '#1e293b', fontWeight: 700}}>Browse</span>
                </div>
              ) : (
                formData.images.map((img, idx) => (
                  <div key={idx} style={{position: 'relative', width: '60px', height: '60px', border: '1px solid #e2e8f0', borderRadius: '4px', overflow: 'hidden'}}>
                    <img src={img} alt="preview" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                    <div 
                      onClick={(e) => { e.stopPropagation(); handleRemoveImage(idx); }}
                      style={{position: 'absolute', top: '2px', right: '2px', background: 'white', borderRadius: '50%', cursor: 'pointer', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.2)'}}
                    >
                      <X size={10} color="#ef4444" strokeWidth={3} />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="form-group" style={{marginBottom: 0}}>
            <label className="form-label" style={{fontWeight: 500, color: '#475569', fontSize: '0.8rem'}}>Exchange or return eligibility</label>
            <select name="exchangeEligibility" value={formData.exchangeEligibility} onChange={handleChange} className="form-input" style={{padding: '0.6rem 1rem'}}>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9'}}>
            <button type="submit" disabled={loading} className="btn-primary" style={{backgroundColor: '#1d4ed8', padding: '0.6rem 2rem', borderRadius: '6px', fontWeight: 600}}>
              {loading ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
