import { useState, useEffect } from 'react';
import './Modal.css';

function Modal({ isOpen, onClose, onSubmit, fields, initialData, title }) {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (isOpen) {
      const data = {};
      fields.forEach(field => {
        let val = initialData?.[field.name] ?? '';
        if (field.type === 'date' && val) {
          val = val.split('T')[0];
        }
        data[field.name] = val;
      });
      setFormData(data);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialData, fields]);

  if (!isOpen) return null;

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick} id="modal-backdrop">
      <div className="modal-box">
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close-btn" onClick={onClose} id="modal-close-btn">&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {fields.map(field => (
              <div className="form-group" key={field.name}>
                <label htmlFor={`field-${field.name}`}>
                  {field.label}
                  {field.required && <span className="required-star">*</span>}
                </label>
                {field.type === 'select' ? (
                  <select
                    id={`field-${field.name}`}
                    value={formData[field.name] || ''}
                    onChange={e => handleChange(field.name, e.target.value)}
                    required={field.required}
                  >
                    <option value="">Select {field.label}</option>
                    {field.options?.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`field-${field.name}`}
                    type={field.type || 'text'}
                    value={formData[field.name] || ''}
                    onChange={e => handleChange(field.name, e.target.value)}
                    required={field.required}
                    step={field.type === 'number' ? 'any' : undefined}
                    disabled={initialData && field.name === fields[0]?.name && field.required}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-submit" id="modal-submit-btn">
              {initialData ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Modal;
