/**
 * Utilidades y constantes puras para Gestión de Eventos en Laika Admin.
 */

export const EVENT_STATUS = {
  ALL: 'all',
  PUBLISHED: 'published',
  DRAFT: 'draft',
  CANCELLED: 'cancelled',
  FINISHED: 'finished'
};

export const EVENT_CATEGORIES = [
  { value: 'concert', label: 'Concierto' },
  { value: 'festival', label: 'Festival' },
  { value: 'theater', label: 'Teatro' },
  { value: 'sport', label: 'Deporte' },
  { value: 'other', label: 'Otro' }
];

export const EVENT_STATUS_OPTIONS = [
  { value: 'published', label: 'Publicado' },
  { value: 'draft', label: 'Borrador' },
  { value: 'cancelled', label: 'Cancelado' }
];

export const EVENT_RULE_ICONS = [
  { value: 'info', label: 'Información' },
  { value: 'alert-triangle', label: 'Alerta' },
  { value: 'user-check', label: 'Edad / Acceso' },
  { value: 'camera-off', label: 'Cámaras' },
  { value: 'clock', label: 'Horarios' }
];

export const CATEGORY_LABELS = Object.fromEntries(
  EVENT_CATEGORIES.map((item) => [item.value, item.label])
);

export const INITIAL_EVENT_FORM = {
  name: '',
  description: '',
  event_date: '',
  event_time: '',
  location: '',
  venue: '',
  category: 'concert',
  price: 0,
  total_tickets: 0,
  available_tickets: 0,
  image_url: '',
  ticket_image_url: '',
  map_url: '',
  seat_map_url: '',
  status: 'draft',
  contract_id: '',
  sections: [],
  rules: []
};

export const isEventFinished = (event) => {
  if (!event?.event_date) return false;
  let dateStr = String(event.event_date);
  if (!dateStr.includes('T')) {
    dateStr += event.event_time ? `T${formatEventTime(event.event_time)}` : 'T00:00:00';
  }
  const eventDate = new Date(dateStr);
  if (Number.isNaN(eventDate.getTime())) return false;
  const threshold = new Date();
  threshold.setHours(threshold.getHours() - 1);
  return eventDate < threshold;
};

export const getEffectiveEventStatus = (event) => {
  if (isEventFinished(event)) return EVENT_STATUS.FINISHED;
  return event?.status || EVENT_STATUS.DRAFT;
};

export const formatEventTime = (time) => {
  if (time === null || time === undefined || time === '') return '';
  const str = String(time);
  if (str.includes(':')) return str.substring(0, 5);
  const numeric = Number(time);
  if (!Number.isNaN(numeric)) {
    const totalSec = Math.floor(numeric);
    const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    return `${h}:${m}`;
  }
  return '';
};

export const formatEventDate = (dateValue) => {
  if (!dateValue) return 'Sin fecha';
  const raw = String(dateValue);
  const normalized = raw.includes('T') ? raw : `${raw}T12:00:00`;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return raw;
  return new Intl.DateTimeFormat('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(parsed);
};

export const getStatusMeta = (event) => {
  const effective = getEffectiveEventStatus(event);
  switch (effective) {
    case EVENT_STATUS.PUBLISHED:
      return { key: effective, label: 'Publicado', tone: 'success' };
    case EVENT_STATUS.DRAFT:
      return { key: effective, label: 'Borrador', tone: 'warning' };
    case EVENT_STATUS.CANCELLED:
      return { key: effective, label: 'Cancelado', tone: 'danger' };
    case EVENT_STATUS.FINISHED:
      return { key: effective, label: 'Finalizado', tone: 'neutral' };
    default:
      return { key: effective, label: String(effective).toUpperCase(), tone: 'neutral' };
  }
};

