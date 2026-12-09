import React, { useState, useEffect } from 'react';
import { Users, Plus } from 'lucide-react';
import { getContacts, addContact, updateContact, deleteContact } from '../services/emergencyService';
import TrustedContactCard from '../components/TrustedContactCard';
import Modal from '../components/Modal';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

const TrustedContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: '',
    phoneNumber: '',
    relationship: 'Family',
    isPrimary: false,
  });

  const fetchList = async () => {
    try {
      const res = await getContacts();
      setContacts(res.data.contacts || []);
    } catch (err) {
      toast.error('Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateContact(editingId, form);
        toast.success('Contact updated');
      } else {
        await addContact(form);
        toast.success('Trusted contact added');
      }
      setModalOpen(false);
      setEditingId(null);
      setForm({ name: '', phoneNumber: '', relationship: 'Family', isPrimary: false });
      fetchList();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed');
    }
  };

  const handleEdit = (c) => {
    setEditingId(c._id);
    setForm({
      name: c.name,
      phoneNumber: c.phoneNumber,
      relationship: c.relationship,
      isPrimary: c.isPrimary,
    });
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this trusted contact?')) return;
    try {
      await deleteContact(id);
      toast.success('Contact removed');
      fetchList();
    } catch (err) {
      toast.error('Failed to delete contact');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Trusted Emergency Contacts</h1>
          <p className="text-xs sm:text-sm text-gray-500">Designated contacts who receive instant SMS location broadcasts on SOS</p>
        </div>
        <button
          onClick={() => { setEditingId(null); setForm({ name: '', phoneNumber: '', relationship: 'Family', isPrimary: false }); setModalOpen(true); }}
          className="btn-primary py-2.5 px-5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 self-start"
        >
          <Plus className="w-4 h-4" /> Add Trusted Contact
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : contacts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {contacts.map((c) => (
            <TrustedContactCard key={c._id} contact={c} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Users}
          title="No trusted contacts yet"
          description="Add friends, family, or travel buddies to ensure fast emergency alerting during unexpected situations."
          actionLabel="Add First Contact"
          onAction={() => setModalOpen(true)}
        />
      )}

      {/* Add / Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Contact' : 'Add Trusted Contact'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Contact Full Name *</label>
            <input
              type="text"
              placeholder="e.g. Rahul Sharma"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field text-sm"
              required
            />
          </div>
          <div>
            <label className="label">Phone Number (with Country Code) *</label>
            <input
              type="tel"
              placeholder="+919876543210"
              value={form.phoneNumber}
              onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
              className="input-field text-sm"
              required
            />
          </div>
          <div>
            <label className="label">Relationship *</label>
            <select
              value={form.relationship}
              onChange={(e) => setForm({ ...form, relationship: e.target.value })}
              className="input-field text-sm"
            >
              {['Family', 'Spouse', 'Parent', 'Brother', 'Sister', 'Friend', 'Colleague', 'Travel Partner'].map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="isPrimary"
              checked={form.isPrimary}
              onChange={(e) => setForm({ ...form, isPrimary: e.target.checked })}
              className="rounded text-primary-600 focus:ring-primary-500 w-4 h-4"
            />
            <label htmlFor="isPrimary" className="text-xs font-semibold text-gray-700">Set as Primary SOS Emergency Contact</label>
          </div>

          <button type="submit" className="w-full btn-primary py-3 text-sm font-bold mt-4">
            {editingId ? 'Update Contact' : 'Save Trusted Contact'}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default TrustedContacts;
