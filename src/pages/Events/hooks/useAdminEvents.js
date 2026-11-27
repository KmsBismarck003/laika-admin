import { useState, useEffect, useCallback, useMemo } from 'react';
import api from '@/services/api';
import { useNotification } from '@/context/NotificationContext';
import { EVENT_STATUS, getEffectiveEventStatus } from '../utils/eventHelpers';

const INITIAL_FILTERS = {
  country_id: '',
  state_id: '',
  municipality_id: '',
  venue_id: ''
};

/**
 * Hook de dominio para la gestión de eventos en Laika Admin.
 * Encapsula llamadas reales a api.event, filtrado, KPIs y ciclo de vida CRUD.
 */
export const useAdminEvents = () => {
  const { success, error: showError } = useNotification();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [actionBusyId, setActionBusyId] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState(EVENT_STATUS.ALL);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [filterResetKey, setFilterResetKey] = useState(0);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const params = Object.fromEntries(
        Object.entries({ ...filters, limit: 100 }).filter(
          ([, v]) => v !== '' && v !== null && v !== undefined
        )
      );
      const data = await api.event.getAll(params);
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      const msg = err?.response?.data?.detail || err?.message || 'No se pudieron cargar los eventos.';
      setFetchError(msg);
      showError(msg);
    } finally {
      setLoading(false);
    }
  }, [filters, showError]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const kpis = useMemo(() => {
    const counts = {
      total: events.length,
      published: 0,
      draft: 0,
      finished: 0,
      cancelled: 0
    };
    for (const ev of events) {
      const st = getEffectiveEventStatus(ev);
      if (st === EVENT_STATUS.PUBLISHED) counts.published += 1;
      else if (st === EVENT_STATUS.DRAFT) counts.draft += 1;
      else if (st === EVENT_STATUS.FINISHED) counts.finished += 1;
      else if (st === EVENT_STATUS.CANCELLED) counts.cancelled += 1;
    }
    return counts;
  }, [events]);

  const filteredEvents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return events.filter((ev) => {
      if (statusFilter !== EVENT_STATUS.ALL) {
        if (getEffectiveEventStatus(ev) !== statusFilter) return false;
      }
      if (!query) return true;
      const nameMatch = ev.name?.toLowerCase().includes(query);
      const venueMatch = (ev.venue_name || ev.venue || '').toLowerCase().includes(query);
      const cityMatch = (ev.location || '').toLowerCase().includes(query);
      return Boolean(nameMatch || venueMatch || cityMatch);
    });
  }, [events, searchTerm, statusFilter]);

  const hasActiveFilters = useMemo(() => {
    return (
      searchTerm.trim() !== '' ||
      statusFilter !== EVENT_STATUS.ALL ||
      Boolean(filters.country_id || filters.state_id || filters.municipality_id || filters.venue_id)
    );
  }, [searchTerm, statusFilter, filters]);

  const clearAllFilters = useCallback(() => {
    setSearchTerm('');
    setStatusFilter(EVENT_STATUS.ALL);
    setFilters(INITIAL_FILTERS);
    setFilterResetKey((prev) => prev + 1);
  }, []);

  const loadEventDetail = useCallback(
    async (eventId) => {
      setActionBusyId(eventId);
      try {
        return await api.event.getById(eventId);
      } catch (err) {
        showError('No se pudo cargar el detalle del evento.');
        return null;
      } finally {
        setActionBusyId(null);
      }
    },
    [showError]
  );

  const togglePublish = useCallback(
    async (event) => {
      setActionBusyId(event.id);
      try {
        if (event.status === EVENT_STATUS.PUBLISHED) {
          await api.event.unpublish(event.id);
          success(`"${event.name}" movido a borrador.`);
        } else {
          await api.event.publish(event.id);
          success(`"${event.name}" publicado correctamente.`);
        }
        await fetchEvents();
      } catch (err) {
        showError('Error al cambiar la visibilidad del evento.');
      } finally {
        setActionBusyId(null);
      }
    },
    [fetchEvents, success, showError]
  );

  const deleteEvent = useCallback(
    async (event) => {
      if (!event?.id) return false;
      setActionBusyId(event.id);
      try {
        await api.event.delete(event.id);
        success(`Evento "${event.name}" eliminado.`);
        await fetchEvents();
        return true;
      } catch (err) {
        showError('No se pudo eliminar el evento.');
        return false;
      } finally {
        setActionBusyId(null);
      }
    },
    [fetchEvents, success, showError]
  );

  return {
    events,
    filteredEvents,
    loading,
    fetchError,
    actionBusyId,
    kpis,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    filters,
    setFilters,
    filterResetKey,
    hasActiveFilters,
    clearAllFilters,
    fetchEvents,
    loadEventDetail,
    togglePublish,
    deleteEvent
  };
};

