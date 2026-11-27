import React, { useState, useEffect } from 'react';
import { Search, X, ChevronDown, LayoutGrid, List, RotateCcw } from 'lucide-react';
import { venueAPI } from '@/services/api';
import { EVENT_STATUS } from '../utils/eventHelpers';
import styles from '../styles/EventsPage.module.css';

const STATUS_TABS = [
  { value: EVENT_STATUS.ALL, label: 'Todos', countKey: 'total' },
  { value: EVENT_STATUS.PUBLISHED, label: 'Publicados', countKey: 'published' },
  { value: EVENT_STATUS.DRAFT, label: 'Borradores', countKey: 'draft' },
  { value: EVENT_STATUS.FINISHED, label: 'Finalizados', countKey: 'finished' },
  { value: EVENT_STATUS.CANCELLED, label: 'Cancelados', countKey: 'cancelled' }
];

const EventsFilters = ({
  onFilterChange,
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  kpis = {},
  viewMode = 'table',
  onViewModeChange,
  hasActiveFilters = false,
  onClearAll,
  resetKey = 0
}) => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [venues, setVenues] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedVenue, setSelectedVenue] = useState('');

  useEffect(() => {
    let mounted = true;
    const fetchInitial = async () => {
      try {
        const [cData, vData] = await Promise.all([
          venueAPI.getCountries(),
          venueAPI.getAll()
        ]);
        if (!mounted) return;
        setCountries(Array.isArray(cData) ? cData : []);
        setVenues(Array.isArray(vData) ? vData : []);
      } catch (err) {
        if (!mounted) return;
        setCountries([]);
        setVenues([]);
      }
    };
    fetchInitial();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (resetKey > 0) {
      setSelectedCountry('');
      setSelectedState('');
      setSelectedVenue('');
    }
  }, [resetKey]);

  useEffect(() => {
    let mounted = true;
    if (selectedCountry) {
      venueAPI
        .getStates(selectedCountry)
        .then((data) => {
          if (mounted) setStates(Array.isArray(data) ? data : []);
        })
        .catch(() => {
          if (mounted) setStates([]);
        });
    } else {
      setStates([]);
    }
    setSelectedState('');
    return () => {
      mounted = false;
    };
  }, [selectedCountry]);

  useEffect(() => {
    onFilterChange({
      country_id: selectedCountry,
      state_id: selectedState,
      municipality_id: '',
      venue_id: selectedVenue
    });
  }, [selectedCountry, selectedState, selectedVenue, onFilterChange]);

  const handleReset = () => {
    setSelectedCountry('');
    setSelectedState('');
    setSelectedVenue('');
    if (onClearAll) {
      onClearAll();
    } else {
      onSearchChange('');
      onStatusChange?.(EVENT_STATUS.ALL);
    }
  };

  return (
    <div className={styles.toolbar}>
      <div className={styles.toolbarTop}>
        <div className={styles.statusPills} role="tablist" aria-label="Filtrar por estado">
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                className={`${styles.statusPill} ${active ? styles.statusPillActive : ''}`}
                onClick={() => onStatusChange?.(tab.value)}
              >
                <span>{tab.label}</span>
                <span className={styles.pillCount}>{kpis[tab.countKey] ?? 0}</span>
              </button>
            );
          })}
        </div>

        <div className={`${styles.toolbarRight} ${styles.desktopOnly}`}>
          <div className={styles.viewSwitcher} role="group" aria-label="Cambiar vista">
            <button
              type="button"
              className={`${styles.viewBtn} ${viewMode === 'table' ? styles.viewBtnActive : ''}`}
              onClick={() => onViewModeChange?.('table')}
              title="Vista tabla"
              aria-label="Vista tabla"
            >
              <List size={16} />
            </button>
            <button
              type="button"
              className={`${styles.viewBtn} ${viewMode === 'cards' ? styles.viewBtnActive : ''}`}
              onClick={() => onViewModeChange?.('cards')}
              title="Vista tarjetas"
              aria-label="Vista tarjetas"
            >
              <LayoutGrid size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.controlsRow}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>
            <Search size={16} />
          </span>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Buscar evento, recinto o ciudad..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Buscar eventos"
          />
          {searchTerm && (
            <button
              type="button"
              className={styles.searchClearBtn}
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className={styles.selectWrap}>
          <select
            className={styles.filterSelect}
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            aria-label="Filtrar por país"
          >
            <option value="">Todos los países</option>
            {countries.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <span className={styles.selectChevron}>
            <ChevronDown size={15} />
          </span>
        </div>

        <div className={styles.selectWrap}>
          <select
            className={styles.filterSelect}
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            disabled={!selectedCountry}
            aria-label="Filtrar por estado"
          >
            <option value="">Todos los estados</option>
            {states.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <span className={styles.selectChevron}>
            <ChevronDown size={15} />
          </span>
        </div>

        <div className={styles.selectWrap}>
          <select
            className={styles.filterSelect}
            value={selectedVenue}
            onChange={(e) => setSelectedVenue(e.target.value)}
            aria-label="Filtrar por recinto"
          >
            <option value="">Todos los recintos</option>
            {venues.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
          <span className={styles.selectChevron}>
            <ChevronDown size={15} />
          </span>
        </div>

        <button
          type="button"
          className={styles.clearBtn}
          onClick={handleReset}
          disabled={!hasActiveFilters}
          title="Restablecer filtros"
        >
          <RotateCcw size={15} />
          <span>Limpiar</span>
        </button>
      </div>
    </div>
  );
};

export default React.memo(EventsFilters);
