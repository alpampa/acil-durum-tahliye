import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

describe('EmergencyPanel (V2)', () => {
  it('sağlayıcılarla hatasız render olur', () => {
    render(<App />);
    expect(screen.getByText('ACİL DURUM TAHLİYE SİSTEMİ')).toBeInTheDocument();
    expect(screen.getByText(/TATBİKAT/)).toBeInTheDocument();
    expect(screen.getByText(/GERÇEK ACİL DURUM/)).toBeInTheDocument();
    expect(screen.getAllByText('Sistem Hazır').length).toBeGreaterThan(0);
    // İkincil özellikler ana ekrandan kaldırıldı; tek Ayarlar ikonu olmalı
    expect(screen.getByLabelText('Ayarlar')).toBeInTheDocument();
    expect(screen.queryByText(/Anlık Duyuru/)).not.toBeInTheDocument();
  });
});
