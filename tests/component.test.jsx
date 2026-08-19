import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

describe('EmergencyPanel (V3)', () => {
  it('sağlayıcılarla hatasız render olur', () => {
    render(<App />);
    expect(screen.getByText('ACİL DURUM TAHLİYE SİSTEMİ')).toBeInTheDocument();
    expect(screen.getByText(/TATBİKAT/)).toBeInTheDocument();
    expect(screen.getByText(/GERÇEK ACİL DURUM/)).toBeInTheDocument();
    expect(screen.getAllByText('Sistem Hazır').length).toBeGreaterThan(0);
    expect(screen.getByLabelText('Ayarlar')).toBeInTheDocument();
    // Faz 2: anons kompozitörü artık ana ekranda (Anlık Duyuru + Ses Kaynağı)
    expect(screen.getByText(/Anlık Duyuru/)).toBeInTheDocument();
    expect(screen.getByRole('group', { name: /Ses Kaynağı/ })).toBeInTheDocument();
  });
});
