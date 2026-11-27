import React from 'react';
import {
  Eye,
  EyeOff,
  MapPin,
  Clock,
  Calendar,
  TrendingUp,
  SlidersHorizontal,
  Pencil,
  Trash2,
  BarChart3,
  AlertCircle,
  SearchX,
  RefreshCw
} from 'lucide-react';
import { getImageUrl } from '@/utils/imageUtils';
import {
  CATEGORY_LABELS,
  EVENT_STATUS,
  formatEventDate,
  formatEventTime,
  getStatusMeta,
  isEventFinished
} from '../utils/eventHelpers';
import styles from '../styles/EventsPage.module.css';

const TONE_CLASS = {
  success: styles.toneSuccess,
  warning: styles.toneWarning,
  danger: styles.toneDanger,
  neutral: styles.toneNeutral
};

const StatusPill = ({ event }) => {
  const meta = getStatusMeta(event);
  return (
    <span className={`${styles.statusBadge} ${TONE_CLASS[meta.tone] || styles.toneNeutral}`}>
      <span className={styles.statusDot} />
      {meta.label}
    </span>
  );
};

const EventActions = ({
  event,
  busy,
  onTogglePublish,
  onViewResults,
  onViewSales,
  onSettings,
  onEdit,
  onDelete
}) => {
  const finished = isEventFinished(event);
  const isPublished = event.status === EVENT_STATUS.PUBLISHED;

  return (
    <div className={styles.actionsGroup}>
      {finished ? (
        <button
          type="button"
          className={styles.actionPill}
          onClick={() => onViewResults(event)}
          disabled={busy}
          title="Ver resultados históricos"
        >
          <BarChart3 size={15} />
          <span>Resultados</span>
        </button>
      ) : (
        <button
          type="button"
          className={`${styles.actionPill} ${!isPublished ? styles.actionPillSuccess : ''}`}
          onClick={() => onTogglePublish(event)}
          disabled={busy}
          title={isPublished ? 'Ocultar (mover a borrador)' : 'Publicar evento'}
        >
          {isPublished ? <EyeOff size={15} /> : <Eye size={15} />}
          <span>{isPublished ? 'Ocultar' : 'Publicar'}</span>
        </button>
      )}

      <button
        type="button"
        className={`${styles.actionIconBtn} ${styles.actionIconInfo}`}
        onClick={() => onViewSales(event)}
        disabled={busy}
        title="Ventas y asistencia"
        aria-label={`Ventas de ${event.name}`}
      >
        <TrendingUp size={16} />
      </button>

      <button
        type="button"
        className={styles.actionIconBtn}
        onClick={() => onSettings(event)}
        disabled={busy}
        title="Configuración y permisos"
        aria-label={`Configuración de ${event.name}`}
      >
        <SlidersHorizontal size={16} />
      </button>

      <button
        type="button"
        className={styles.actionIconBtn}
        onClick={() => onEdit(event)}
        disabled={busy}
        title="Editar evento"
        aria-label={`Editar ${event.name}`}
      >
        <Pencil size={16} />
      </button>

      <button
        type="button"
        className={`${styles.actionIconBtn} ${styles.actionIconDanger}`}
        onClick={() => onDelete(event)}
        disabled={busy}
        title="Eliminar evento"
        aria-label={`Eliminar ${event.name}`}
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
};

const EventsCatalog = ({
  events,
  loading,
  error,
  viewMode,
  actionBusyId,
  hasActiveFilters,
  onRetry,
  onClearFilters,
  onPreview,
  onTogglePublish,
  onViewResults,
  onViewSales,
  onSettings,
  onEdit,
  onDelete
}) => {
  if (loading) {
    return (
      <div className={styles.skeletonList} aria-busy="true" aria-label="Cargando eventos">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className={styles.skeletonRow} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.stateBox} role="alert">
        <div className={`${styles.stateIcon} ${styles.stateIconError}`}>
          <AlertCircle size={24} />
        </div>
        <h3 className={styles.stateTitle}>Error al cargar el catálogo</h3>
        <p className={styles.stateText}>{error}</p>
        <button type="button" className={styles.secondaryBtn} onClick={onRetry}>
          <RefreshCw size={15} />
          <span>Reintentar</span>
        </button>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className={styles.stateBox}>
        <div className={styles.stateIcon}>
          <SearchX size={24} />
        </div>
        <h3 className={styles.stateTitle}>No hay eventos para mostrar</h3>
        <p className={styles.stateText}>
          {hasActiveFilters
            ? 'Ningún evento coincide con los filtros o la búsqueda actual.'
            : 'Aún no existen eventos registrados en la plataforma.'}
        </p>
        {hasActiveFilters && (
          <button type="button" className={styles.secondaryBtn} onClick={onClearFilters}>
            Restablecer filtros
          </button>
        )}
      </div>
    );
  }

  const renderCards = () => (
    <div className={styles.cardsGrid}>
      {events.map((ev) => {
        const posterUrl = getImageUrl(ev.image_url || ev.image);
        const timeStr = formatEventTime(ev.event_time);
        const busy = actionBusyId === ev.id;
        return (
          <article key={ev.id} className={styles.eventCard}>
            <button
              type="button"
              className={styles.cardMedia}
              onClick={() => onPreview(ev)}
              aria-label={`Vista previa de ${ev.name}`}
            >
              <img src={posterUrl} alt={ev.name} loading="lazy" />
              <div className={styles.cardMediaTop}>
                <StatusPill event={ev} />
                <span className={styles.cardPreviewChip}>
                  <Eye size={12} />
                  Preview
                </span>
              </div>
            </button>

            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{ev.name}</h3>
              <div className={styles.cardMetaList}>
                <span className={styles.cardMetaItem}>
                  <MapPin size={14} />
                  <span>{ev.venue_name || ev.venue || ev.location || 'Sin recinto asignado'}</span>
                </span>
                <span className={styles.cardMetaItem}>
                  <Calendar size={14} />
                  <span>
                    {formatEventDate(ev.event_date)}
                    {timeStr ? ` · ${timeStr} hrs` : ''}
                  </span>
                </span>
              </div>
            </div>

            <div className={styles.cardFooter}>
              <EventActions
                event={ev}
                busy={busy}
                onTogglePublish={onTogglePublish}
                onViewResults={onViewResults}
                onViewSales={onViewSales}
                onSettings={onSettings}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </div>
          </article>
        );
      })}
    </div>
  );

  if (viewMode === 'cards') {
    return renderCards();
  }

  return (
    <>
      <div className={`${styles.tableScrollWrap} ${styles.desktopOnly}`}>
        <table className={styles.eventsTable}>
          <thead>
            <tr>
              <th>Evento</th>
              <th>Fecha y hora</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev) => {
              const posterUrl = getImageUrl(ev.image_url || ev.image);
              const timeStr = formatEventTime(ev.event_time);
              const catLabel = CATEGORY_LABELS[ev.category];
              const busy = actionBusyId === ev.id;

              return (
                <tr key={ev.id}>
                  <td>
                    <div className={styles.eventCell}>
                      <button
                        type="button"
                        className={styles.posterThumb}
                        onClick={() => onPreview(ev)}
                        title="Ver vista previa"
                        aria-label={`Vista previa de ${ev.name}`}
                      >
                        <img src={posterUrl} alt={ev.name} loading="lazy" />
                        <span className={styles.posterOverlay}>
                          <Eye size={16} />
                        </span>
                      </button>

                      <div className={styles.eventMeta}>
                        <span className={styles.eventName}>{ev.name}</span>
                        <div className={styles.eventSubRow}>
                          <span className={styles.eventVenue}>
                            <MapPin size={12} />
                            {ev.venue_name || ev.venue || 'Sin recinto'}
                          </span>
                          {catLabel && <span className={styles.categoryTag}>{catLabel}</span>}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className={styles.dateCell}>
                      <span className={styles.datePrimary}>{formatEventDate(ev.event_date)}</span>
                      {timeStr && (
                        <span className={styles.dateSecondary}>
                          <Clock size={12} />
                          {timeStr} hrs
                        </span>
                      )}
                    </div>
                  </td>

                  <td>
                    <StatusPill event={ev} />
                  </td>

                  <td>
                    <EventActions
                      event={ev}
                      busy={busy}
                      onTogglePublish={onTogglePublish}
                      onViewResults={onViewResults}
                      onViewSales={onViewSales}
                      onSettings={onSettings}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Colapso automático a tarjetas Bento en móvil (<= 768px) para 0 scroll horizontal */}
      <div className={styles.mobileCardsFallback}>{renderCards()}</div>
    </>
  );
};

export default React.memo(EventsCatalog);

