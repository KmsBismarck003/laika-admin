import React from 'react';
import { CalendarDays, CheckCircle2, FileEdit, Archive } from 'lucide-react';
import { EVENT_STATUS } from '../utils/eventHelpers';
import styles from '../styles/EventsPage.module.css';

const KPI_ITEMS = [
  {
    key: EVENT_STATUS.ALL,
    label: 'Total Eventos',
    field: 'total',
    hint: 'Catálogo activo',
    icon: CalendarDays,
    iconClass: styles.kpiIconNeutral
  },
  {
    key: EVENT_STATUS.PUBLISHED,
    label: 'Publicados',
    field: 'published',
    hint: 'Visibles al público',
    icon: CheckCircle2,
    iconClass: styles.kpiIconSuccess
  },
  {
    key: EVENT_STATUS.DRAFT,
    label: 'Borradores',
    field: 'draft',
    hint: 'Pendientes de publicar',
    icon: FileEdit,
    iconClass: styles.kpiIconWarning
  },
  {
    key: EVENT_STATUS.FINISHED,
    label: 'Finalizados',
    field: 'finished',
    hint: 'Con resultados',
    icon: Archive,
    iconClass: styles.kpiIconInfo
  }
];

const EventsKpiStrip = ({ kpis, loading, activeStatus, onSelectStatus }) => {
  return (
    <section className={styles.kpiGrid} aria-label="Resumen de eventos">
      {KPI_ITEMS.map(({ key, label, field, hint, icon: IconComp, iconClass }) => {
        const isActive = activeStatus === key;
        const count = kpis[field] ?? 0;
        const share =
          field !== 'total' && kpis.total > 0
            ? `${Math.round((count / kpis.total) * 100)}%`
            : hint;

        return (
          <button
            key={key}
            type="button"
            className={`${styles.kpiCard} ${isActive ? styles.kpiCardActive : ''}`}
            onClick={() => onSelectStatus(key)}
            aria-pressed={isActive}
          >
            <div className={styles.kpiTop}>
              <span className={styles.kpiLabel}>{label}</span>
              <span className={`${styles.kpiIcon} ${iconClass}`}>
                <IconComp size={18} strokeWidth={2} />
              </span>
            </div>
            <div className={styles.kpiBottom}>
              <span className={styles.kpiValue}>{loading ? '—' : count}</span>
              <span className={styles.kpiHint}>{loading ? '' : share}</span>
            </div>
          </button>
        );
      })}
    </section>
  );
};

export default React.memo(EventsKpiStrip);

