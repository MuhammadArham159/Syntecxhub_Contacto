import { createContext, useContext, useState, useCallback } from 'react';
import api from '../utils/api.js';

const ContactContext = createContext(null);

export function ContactProvider({ children }) {
  const [contacts,   setContacts]   = useState([]);
  const [loading,    setLoading]    = useState(false);
  const [stats,      setStats]      = useState({ total: 0, favorites: 0, groups: {} });
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });

  const fetchContacts = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await api.get('/contacts', { params });
      setContacts(data.contacts);
      setPagination({ page: data.page, totalPages: data.totalPages, total: data.total });
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const { data } = await api.get('/contacts/stats');
      setStats(data.stats);
    } catch {}
  }, []);

  const addContact = async (formData) => {
    const { data } = await api.post('/contacts', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    setContacts(prev => [data.contact, ...prev]);
    setStats(prev => ({ ...prev, total: prev.total + 1 }));
    return data.contact;
  };

  const updateContact = async (id, formData) => {
    const { data } = await api.put(`/contacts/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    setContacts(prev => prev.map(c => c._id === id ? data.contact : c));
    return data.contact;
  };

  const deleteContact = async (id) => {
    await api.delete(`/contacts/${id}`);
    setContacts(prev => prev.filter(c => c._id !== id));
    setStats(prev => ({ ...prev, total: Math.max(0, prev.total - 1) }));
  };

  const toggleFavorite = async (id) => {
    const { data } = await api.patch(`/contacts/${id}/favorite`);
    setContacts(prev => prev.map(c =>
      c._id === id ? { ...c, isFavorite: data.isFavorite } : c
    ));
    setStats(prev => ({
      ...prev,
      favorites: data.isFavorite ? prev.favorites + 1 : Math.max(0, prev.favorites - 1)
    }));
    return data;
  };

  return (
    <ContactContext.Provider value={{
      contacts, loading, stats, pagination,
      fetchContacts, fetchStats, addContact, updateContact, deleteContact, toggleFavorite
    }}>
      {children}
    </ContactContext.Provider>
  );
}

export function useContacts() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error('useContacts must be inside ContactProvider');
  return ctx;
}