import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useState } from 'react';

export default function AddSchool() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [serverMessage, setServerMessage] = useState(null);

  const onSubmit = async (data) => {
    try {
      setServerMessage(null);
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('address', data.address);
      formData.append('city', data.city);
      formData.append('state', data.state);
      formData.append('contact', data.contact);
      formData.append('email_id', data.email_id);
      if (data.image && data.image[0]) formData.append('image', data.image[0]);

      const res = await fetch('/api/schools', {
        method: 'POST',
        body: formData
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Upload failed');
      setServerMessage({ type: 'success', text: 'School saved successfully!' });
      reset();
    } catch (e) {
      setServerMessage({ type: 'error', text: e.message });
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Add School</h1>
        <Link className="link" href="/showSchools">View Schools →</Link>
      </div>
      <div className="card">
        <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
          <div className="row row-2">
            <div>
              <label>School Name</label>
              <input placeholder="e.g., Springdale Public School" {...register('name', { required: 'Name is required' })} />
              {errors.name && <p className="error">{errors.name.message}</p>}
            </div>
            <div>
              <label>Email</label>
              <input placeholder="admin@school.org" {...register('email_id', {
                required: 'Email is required',
                pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email' }
              })} />
              {errors.email_id && <p className="error">{errors.email_id.message}</p>}
            </div>
          </div>

          <div className="row">
            <div>
              <label>Address</label>
              <textarea rows={3} placeholder="Full address" {...register('address', { required: 'Address is required', minLength: { value: 5, message: 'Too short' } })} />
              {errors.address && <p className="error">{errors.address.message}</p>}
            </div>
          </div>

          <div className="row row-2">
            <div>
              <label>City</label>
              <input placeholder="City" {...register('city', { required: 'City is required' })} />
              {errors.city && <p className="error">{errors.city.message}</p>}
            </div>
            <div>
              <label>State</label>
              <input placeholder="State" {...register('state', { required: 'State is required' })} />
              {errors.state && <p className="error">{errors.state.message}</p>}
            </div>
          </div>

          <div className="row row-2">
            <div>
              <label>Contact Number</label>
              <input placeholder="10-15 digit number" {...register('contact', {
                required: 'Contact is required',
                pattern: { value: /^\d{7,15}$/, message: 'Only digits, 7–15 long' }
              })} />
              {errors.contact && <p className="error">{errors.contact.message}</p>}
            </div>
            <div>
              <label>School Image</label>
              <input type="file" accept="image/*" {...register('image', { required: 'Image is required' })} />
              {errors.image && <p className="error">{errors.image.message}</p>}
              <p className="small">Accepted: jpg, png, webp…</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button className="btn" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save School'}</button>
            <button type="button" onClick={() => reset()}>Reset</button>
          </div>

          {serverMessage && (
            <p className={serverMessage.type === 'success' ? 'success' : 'error'} style={{ marginTop: '0.75rem' }}>
              {serverMessage.text}
            </p>
          )}
        </form>
      </div>

      <p className="small" style={{ marginTop: '1rem' }}>
        Tip: After adding a few schools, visit <strong>/showSchools</strong> to see the grid view.
      </p>
    </div>
  );
}
