import React from 'react';
import BookingApp from '../booking-app';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-background-primary)' }}>
      <BookingApp />
    </div>
  );
}
