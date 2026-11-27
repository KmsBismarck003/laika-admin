import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, RefreshCw } from 'lucide-react';
import { Modal, ConfirmationModal } from '@/components';
import PreviewMonitor from '@/components/Admin/PreviewMonitor';
import EventForm from './EventForm';
import EventSettingsModal from './components/EventSettingsModal';
import EventSalesModal from './components/EventSalesModal';
import EventsKpiStrip from './components/EventsKpiStrip';
import EventsFilters from './components/EventsFilters';
import EventsCatalog from './components/EventsCatalog';
import { useAdminEvents } from './hooks/useAdminEvents';
import styles from './styles/EventsPage.module.css';

const Events = () => {
  const navigate = useNavigate();
  const {
    filteredEvents,
    loading,
    fetchError,
    actionBusyId,
    kpis,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    setFilters,
    filterResetKey,
    hasActiveFilters,
    clearAllFilters,
    fetchEvents,
    loadEventDetail,
    togglePublish,
    deleteEvent
  } = useAdminEvents();

  const [viewMode, setViewMode] = useState('table');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSalesModalOpen, setIsSalesModalOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState(null);

  const handleCreateClick = useCallback(() => {
    setSelectedEvent(null);
    setIsFormOpen(true);
  }, []);

  const handleEditClick = useCallback(
    async (event) => {
      const detail = await loadEventDetail(event.id);
      if (detail) {
        setSelectedEvent(detail);
        setIsFormOpen(true);
      }
    },
    [loadEventDetail]
  );

  const handleSettingsClick = useCallback(
    async (event) => {
      const detail = await loadEventDetail(event.id);
      if (detail) {
        setSelectedEvent(detail);
        setIsSettingsOpen(true);
      }
    },
    [loadEventDetail]
  );

  const handlePreviewClick = useCallback(
    async (event) => {
      const detail = await loadEventDetail(event.id);
      if (detail) {
        setSelectedEvent(detail);
        setIsPreviewOpen(true);
      }
    },
    [loadEventDetail]
  );

  const handleViewSalesClick = useCallback((event) => {
    setSelectedEvent(event);
    setIsSalesModalOpen(true);
  }, []);

  const handleViewResultsClick = useCallback(() => {
    navigate('/admin/history');
  }, [navigate]);

  const handleDeleteClick = useCallback((event) => {
    setEventToDelete(event);
    setIsDeleteModalOpen(true);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!eventToDelete) return;
    const deleted = await deleteEvent(eventToDelete);
    if (deleted) {
      setIsDeleteModalOpen(false);
      setEventToDelete(null);
    }
  }, [eventToDelete, deleteEvent]);

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.titleBlock}>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>Gestión de Eventos</h1>
            {!loading && (
              <span className={styles.countPill}>{kpis.total} registrados</span>
            )}
          </div>
          <p className={styles.subtitle}>
            Controla visibilidad, permisos, zonas de boletaje y métricas de cada evento.
          </p>
        </div>

        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={fetchEvents}
            disabled={loading}
            title="Actualizar catálogo"
            aria-label="Actualizar catálogo"
          >
            <RefreshCw size={16} />
          </button>
          <button type="button" className={styles.primaryBtn} onClick={handleCreateClick}>
            <Plus size={17} />
            <span>Crear nuevo evento</span>
          </button>
        </div>
      </header>

      <EventsKpiStrip
        kpis={kpis}
        loading={loading}
        activeStatus={statusFilter}
        onSelectStatus={setStatusFilter}
      />

      <section className={styles.mainCard} aria-label="Catálogo de eventos">
        <EventsFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onFilterChange={setFilters}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          kpis={kpis}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          hasActiveFilters={hasActiveFilters}
          onClearAll={clearAllFilters}
          resetKey={filterResetKey}
        />

        <div className={styles.resultsBar}>
          <span className={styles.resultsLabel}>
            {loading
              ? 'Sincronizando eventos...'
              : `${filteredEvents.length} ${filteredEvents.length === 1 ? 'evento encontrado' : 'eventos encontrados'}`}
          </span>
        </div>

        <EventsCatalog
          events={filteredEvents}
          loading={loading}
          error={fetchError}
          viewMode={viewMode}
          actionBusyId={actionBusyId}
          hasActiveFilters={hasActiveFilters}
          onRetry={fetchEvents}
          onClearFilters={clearAllFilters}
          onPreview={handlePreviewClick}
          onTogglePublish={togglePublish}
          onViewResults={handleViewResultsClick}
          onViewSales={handleViewSalesClick}
          onSettings={handleSettingsClick}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
        />
      </section>

      {isFormOpen && (
        <EventForm
          event={selectedEvent}
          onClose={() => setIsFormOpen(false)}
          onSave={fetchEvents}
        />
      )}

      {isSettingsOpen && selectedEvent && (
        <EventSettingsModal
          isOpen={true}
          event={selectedEvent}
          onClose={() => setIsSettingsOpen(false)}
          onUpdate={fetchEvents}
        />
      )}

      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setEventToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Eliminar Evento"
        message={`¿Estás seguro de que deseas eliminar permanentemente "${eventToDelete?.name}"?`}
        confirmText="Sí, Eliminar"
        variant="danger"
      />

      {isPreviewOpen && selectedEvent && (
        <Modal
          isOpen={true}
          onClose={() => setIsPreviewOpen(false)}
          title={`Vista Previa: ${selectedEvent.name}`}
          size="large"
        >
          <div className={styles.previewWrap}>
            <PreviewMonitor type="event" data={selectedEvent} />
          </div>
        </Modal>
      )}

      {isSalesModalOpen && selectedEvent && (
        <EventSalesModal
          isOpen={true}
          event={selectedEvent}
          onClose={() => {
            setIsSalesModalOpen(false);
            setSelectedEvent(null);
          }}
        />
      )}
    </div>
  );
};

export default Events;
