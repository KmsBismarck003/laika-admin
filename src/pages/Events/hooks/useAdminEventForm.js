import { useState, useEffect, useCallback } from 'react';
import api from '@/services/api';
import { useNotification } from '@/context/NotificationContext';
import { INITIAL_EVENT_FORM, formatEventTime } from '../utils/eventHelpers';

/**
 * Hook de estado y persistencia real para Crear / Editar Evento en Laika Admin.
 */
export const useAdminEventForm = ({ event = null, onSave, onClose }) => {
  const { success, error: showError } = useNotification();

  const [contracts, setContracts] = useState([]);
  const [loadingContracts, setLoadingContracts] = useState(true);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [formData, setFormData] = useState(INITIAL_EVENT_FORM);

  useEffect(() => {
    let active = true;
    const fetchContracts = async () => {
      setLoadingContracts(true);
      try {
        const data = await api.b2b.getContracts();
        if (active) setContracts(Array.isArray(data) ? data : []);
      } catch (err) {
        if (active) setContracts([]);
      } finally {
        if (active) setLoadingContracts(false);
      }
    };
    fetchContracts();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (event) {
      setFormData({
        ...INITIAL_EVENT_FORM,
        ...event,
        event_time: event.event_time ? formatEventTime(event.event_time) : '',
        sections: Array.isArray(event.sections) ? event.sections : [],
        rules: Array.isArray(event.rules) ? event.rules : []
      });
    } else {
      setFormData(INITIAL_EVENT_FORM);
    }
    setSubmitError(null);
  }, [event]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const addSection = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        {
          name: '',
          price: 0,
          capacity: 0,
          available: 0,
          badge_text: '',
          color_hex: '#3b82f6'
        }
      ]
    }));
  }, []);

  const updateSection = useCallback((idx, field, value) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((sec, i) => (i === idx ? { ...sec, [field]: value } : sec))
    }));
  }, []);

  const removeSection = useCallback((idx) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== idx)
    }));
  }, []);

  const addRule = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      rules: [...prev.rules, { title: '', icon: 'info', description: '' }]
    }));
  }, []);

  const updateRule = useCallback((idx, field, value) => {
    setFormData((prev) => ({
      ...prev,
      rules: prev.rules.map((rule, i) => (i === idx ? { ...rule, [field]: value } : rule))
    }));
  }, []);

  const removeRule = useCallback((idx) => {
    setFormData((prev) => ({
      ...prev,
      rules: prev.rules.filter((_, i) => i !== idx)
    }));
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setSaving(true);
      setSubmitError(null);
      try {
        if (formData.id) {
          await api.event.update(formData.id, formData);
          success(`Evento "${formData.name}" actualizado.`);
        } else {
          await api.event.create(formData);
          success(`Evento "${formData.name}" creado correctamente.`);
        }
        if (onSave) await onSave();
        if (onClose) onClose();
      } catch (err) {
        const msg =
          err?.response?.data?.detail ||
          err?.response?.data?.message ||
          err?.message ||
          'No se pudo guardar el evento. Verifica los campos obligatorios.';
        setSubmitError(typeof msg === 'string' ? msg : JSON.stringify(msg));
        showError('Error al guardar el evento.');
      } finally {
        setSaving(false);
      }
    },
    [formData, onSave, onClose, success, showError]
  );

  return {
    formData,
    contracts,
    loadingContracts,
    saving,
    submitError,
    isEditing: Boolean(formData.id),
    handleChange,
    addSection,
    updateSection,
    removeSection,
    addRule,
    updateRule,
    removeRule,
    handleSubmit
  };
};

