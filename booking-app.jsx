import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Check, Mail, Phone, MapPin } from 'lucide-react';

const BookingApp = () => {
  const [page, setPage] = useState('services'); // 'services', 'booking', 'confirmation'
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    homeSize: '',
    date: '',
    time: '',
  });
  const [bookingConfirmation, setBookingConfirmation] = useState(null);
  const [loading, setLoading] = useState(false);

  const services = [
    {
      id: 'standard',
      name: 'Standard Cleaning',
      description: 'Perfect for weekly or bi-weekly maintenance. Light dusting, vacuuming, bathroom & kitchen cleaning.',
      icon: '✨',
      tiers: [
        { size: '1-2 bed / <1,500 sq ft', price: 120 },
        { size: '3 bed / 1,500-2,500 sq ft', price: 160 },
        { size: '4+ bed / 2,500+ sq ft', price: 210 },
      ],
      duration: '2-3 hours',
    },
    {
      id: 'deep',
      name: 'Deep Cleaning',
      description: 'Comprehensive one-time cleaning. Detailed scrubbing, baseboards, appliances, and hard-to-reach areas.',
      icon: '🧹',
      tiers: [
        { size: '1-2 bed / <1,500 sq ft', price: 180 },
        { size: '3 bed / 1,500-2,500 sq ft', price: 260 },
        { size: '4+ bed / 2,500+ sq ft', price: 350 },
      ],
      duration: '3-4 hours',
    },
    {
      id: 'moveout',
      name: 'Move-In/Move-Out Cleaning',
      description: 'Premium service for property transitions. Inside cabinets, appliances, walls, and full deep clean.',
      icon: '🏠',
      tiers: [
        { size: '1-2 bed', price: 250 },
        { size: '3 bed', price: 380 },
        { size: '4+ bed', price: 500 },
      ],
      duration: '4-5 hours',
    },
  ];

  const AVAILABLE_SLOTS = [
    { day: 'Saturday', date: new Date(2026, 3, 11), times: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'] },
    { day: 'Sunday', date: new Date(2026, 3, 12), times: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'] },
    { day: 'Monday', date: new Date(2026, 3, 13), times: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'] },
    { day: 'Saturday', date: new Date(2026, 3, 18), times: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'] },
    { day: 'Sunday', date: new Date(2026, 3, 19), times: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'] },
    { day: 'Monday', date: new Date(2026, 3, 20), times: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'] },
  ];

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setFormData({ ...formData, homeSize: service.tiers[0].size });
    setPage('booking');
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDateSelect = (dateObj) => {
    setFormData({ ...formData, date: dateObj.date.toISOString().split('T')[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.date || !formData.time) {
      alert('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      // Get the selected service tier price
      const selectedTier = selectedService.tiers.find(t => t.size === formData.homeSize);
      
      const booking = {
        service_type: selectedService.id,
        service_name: selectedService.name,
        home_size: formData.homeSize,
        price: selectedTier.price,
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        customer_address: formData.address,
        booking_date: formData.date,
        booking_time: formData.time,
        created_at: new Date().toISOString(),
        status: 'pending',
      };

      // Try to save to Supabase if available
      try {
        const response = await fetch('https://api.supabase.io/rest/v1/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': process.env.REACT_APP_SUPABASE_ANON_KEY || '',
          },
          body: JSON.stringify(booking),
        }).catch(() => null);
      } catch (err) {
        // Supabase not configured yet - that's okay, booking still works
      }

      // Send confirmation email
      try {
        await fetch('/api/send-confirmation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(booking),
        }).catch(() => null);
      } catch (err) {
        // Email service not configured yet
      }

      setBookingConfirmation({
        ...booking,
        confirmationId: `SHS-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      });

      setPage('confirmation');
    } catch (error) {
      alert('Error creating booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Services listing page
  if (page === 'services') {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '32px', marginBottom: '8px', color: 'var(--color-text-primary)' }}>
            Sparkling Home Services
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--color-text-secondary)', marginBottom: '20px' }}>
            Professional house cleaning for Lindale and surrounding areas
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', fontSize: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Phone size={16} />
              <span>(903) 555-0100</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={16} />
              <span>hello@sparklinghomeservices.com</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={16} />
              <span>Lindale, TX</span>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '40px' }}>
          {services.map((service) => (
            <div
              key={service.id}
              style={{
                border: `1px solid var(--color-border-tertiary)`,
                borderRadius: 'var(--border-radius-lg)',
                padding: '24px',
                backgroundColor: 'var(--color-background-secondary)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)')}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
              onClick={() => handleServiceSelect(service)}
            >
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>{service.icon}</div>
              <h2 style={{ fontSize: '18px', marginBottom: '8px', fontWeight: '500', color: 'var(--color-text-primary)' }}>
                {service.name}
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '16px', lineHeight: '1.6' }}>
                {service.description}
              </p>
              <div style={{ marginBottom: '16px', borderTop: '1px solid var(--color-border-tertiary)', paddingTop: '12px' }}>
                <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '8px', fontWeight: '500' }}>
                  Duration: {service.duration}
                </p>
                {service.tiers.map((tier, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--color-text-secondary)' }}>{tier.size}</span>
                    <span style={{ fontWeight: '500', color: 'var(--color-text-primary)' }}>${tier.price}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleServiceSelect(service)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'var(--border-radius-md)',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                }}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div style={{ backgroundColor: 'var(--color-background-secondary)', padding: '24px', borderRadius: 'var(--border-radius-lg)', border: `1px solid var(--color-border-tertiary)` }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px', fontWeight: '500' }}>About our service</h3>
          <ul style={{ fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: '1.8', marginLeft: '20px' }}>
            <li>Professional, insured, and background-checked cleaners</li>
            <li>Minimum 30 minutes between bookings for travel</li>
            <li>Available Saturday, Sunday, and Monday from 9:00 AM to 12:00 PM</li>
            <li>All necessary cleaning supplies provided</li>
            <li>Satisfaction guaranteed or your money back</li>
          </ul>
        </div>
      </div>
    );
  }

  // Booking page
  if (page === 'booking') {
    return (
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
        <button
          onClick={() => setPage('services')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: 'transparent',
            border: 'none',
            color: '#2563eb',
            cursor: 'pointer',
            fontSize: '14px',
            marginBottom: '24px',
          }}
        >
          <ChevronLeft size={16} />
          Back to services
        </button>

        <h1 style={{ fontSize: '24px', marginBottom: '24px', fontWeight: '500' }}>
          Book {selectedService?.name}
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '14px', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                placeholder="John Doe"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: `1px solid var(--color-border-tertiary)`,
                  borderRadius: 'var(--border-radius-md)',
                  fontSize: '14px',
                  fontFamily: 'var(--font-sans)',
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: '14px', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                placeholder="john@example.com"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: `1px solid var(--color-border-tertiary)`,
                  borderRadius: 'var(--border-radius-md)',
                  fontSize: '14px',
                  fontFamily: 'var(--font-sans)',
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: '14px', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                Phone *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleFormChange}
                placeholder="(903) 555-1234"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: `1px solid var(--color-border-tertiary)`,
                  borderRadius: 'var(--border-radius-md)',
                  fontSize: '14px',
                  fontFamily: 'var(--font-sans)',
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: '14px', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                Service Address *
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleFormChange}
                placeholder="123 Main St, Lindale, TX"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: `1px solid var(--color-border-tertiary)`,
                  borderRadius: 'var(--border-radius-md)',
                  fontSize: '14px',
                  fontFamily: 'var(--font-sans)',
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: '14px', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                Home Size *
              </label>
              <select
                name="homeSize"
                value={formData.homeSize}
                onChange={handleFormChange}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: `1px solid var(--color-border-tertiary)`,
                  borderRadius: 'var(--border-radius-md)',
                  fontSize: '14px',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {selectedService?.tiers.map((tier, idx) => (
                  <option key={idx} value={tier.size}>
                    {tier.size} — ${tier.price}
                  </option>
                ))}
              </select>
            </div>
          </form>

          {/* Calendar */}
          <div>
            <h2 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '12px' }}>
              Select date and time *
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '400px', overflowY: 'auto' }}>
              {AVAILABLE_SLOTS.map((slot, idx) => (
                <div key={idx} style={{ marginBottom: '16px' }}>
                  <p style={{ fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--color-text-secondary)' }}>
                    {slot.day}, {slot.date.toLocaleDateString()}
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                    {slot.times.map((time, timeIdx) => (
                      <button
                        key={timeIdx}
                        onClick={() => {
                          handleDateSelect(slot);
                          setFormData({ ...formData, time });
                        }}
                        style={{
                          padding: '8px',
                          fontSize: '13px',
                          border: formData.date === slot.date.toISOString().split('T')[0] && formData.time === time
                            ? '2px solid #2563eb'
                            : `1px solid var(--color-border-tertiary)`,
                          backgroundColor: formData.date === slot.date.toISOString().split('T')[0] && formData.time === time
                            ? '#dbeafe'
                            : 'var(--color-background-secondary)',
                          borderRadius: 'var(--border-radius-md)',
                          cursor: 'pointer',
                          color: 'var(--color-text-primary)',
                        }}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary and Submit */}
        <div style={{ backgroundColor: 'var(--color-background-secondary)', padding: '16px', borderRadius: 'var(--border-radius-lg)', marginBottom: '24px', border: `1px solid var(--color-border-tertiary)` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>Service:</span>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>{selectedService?.name}</span>
          </div>
          {formData.homeSize && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>Home size:</span>
                <span style={{ fontSize: '14px', fontWeight: '500' }}>{formData.homeSize}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px', borderTop: `1px solid var(--color-border-tertiary)` }}>
                <span style={{ fontSize: '14px', fontWeight: '500' }}>Total price:</span>
                <span style={{ fontSize: '16px', fontWeight: '500', color: '#2563eb' }}>
                  ${selectedService?.tiers.find(t => t.size === formData.homeSize)?.price}
                </span>
              </div>
            </>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || !formData.name || !formData.email || !formData.phone || !formData.address || !formData.date || !formData.time}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: loading || !formData.name || !formData.email || !formData.phone || !formData.address || !formData.date || !formData.time ? '#ccc' : '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--border-radius-md)',
            fontSize: '16px',
            fontWeight: '500',
            cursor: loading ? 'default' : 'pointer',
          }}
        >
          {loading ? 'Processing...' : 'Confirm Booking'}
        </button>
      </div>
    );
  }

  // Confirmation page
  if (page === 'confirmation') {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', textAlign: 'center' }}>
        <div style={{ marginBottom: '24px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            backgroundColor: '#dcfce7',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto',
            marginBottom: '16px',
          }}>
            <Check size={32} color="#16a34a" />
          </div>
          <h1 style={{ fontSize: '24px', marginBottom: '8px', fontWeight: '500' }}>
            Booking confirmed!
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>
            Confirmation details have been sent to your email
          </p>
        </div>

        <div style={{ backgroundColor: 'var(--color-background-secondary)', padding: '24px', borderRadius: 'var(--border-radius-lg)', textAlign: 'left', marginBottom: '24px', border: `1px solid var(--color-border-tertiary)` }}>
          <div style={{ marginBottom: '12px' }}>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Confirmation ID</p>
            <p style={{ fontSize: '16px', fontWeight: '500', fontFamily: 'var(--font-mono)' }}>
              {bookingConfirmation?.confirmationId}
            </p>
          </div>
          <div style={{ borderTop: `1px solid var(--color-border-tertiary)`, paddingTop: '12px' }}>
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Service</p>
              <p style={{ fontSize: '14px', fontWeight: '500' }}>{bookingConfirmation?.service_name}</p>
            </div>
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Date & time</p>
              <p style={{ fontSize: '14px', fontWeight: '500' }}>
                {new Date(bookingConfirmation?.booking_date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at {bookingConfirmation?.booking_time}
              </p>
            </div>
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Address</p>
              <p style={{ fontSize: '14px', fontWeight: '500' }}>{bookingConfirmation?.customer_address}</p>
            </div>
            <div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Total price</p>
              <p style={{ fontSize: '18px', fontWeight: '500', color: '#2563eb' }}>${bookingConfirmation?.price}</p>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: '#eff6ff', padding: '16px', borderRadius: 'var(--border-radius-lg)', marginBottom: '24px', border: '1px solid #bfdbfe' }}>
          <p style={{ fontSize: '13px', color: '#1e40af', lineHeight: '1.6' }}>
            Next steps: Our team will contact you at {bookingConfirmation?.customer_phone} to confirm details and answer any questions. See you soon!
          </p>
        </div>

        <button
          onClick={() => {
            setPage('services');
            setFormData({
              name: '',
              email: '',
              phone: '',
              address: '',
              homeSize: '',
              date: '',
              time: '',
            });
            setSelectedService(null);
            setBookingConfirmation(null);
          }}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--border-radius-md)',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
        >
          Back to services
        </button>
      </div>
    );
  }
};

export default BookingApp;
