import React from 'react';
import {
  FileText,
  MapPin,
  Ticket,
  ShieldCheck,
  Plus,
  Trash2,
  ChevronDown,
  Image as ImageIcon
} from 'lucide-react';
import { getImageUrl } from '@/utils/imageUtils';
import {
  EVENT_CATEGORIES,
  EVENT_STATUS_OPTIONS,
  EVENT_RULE_ICONS
} from '../utils/eventHelpers';
import styles from '../styles/EventForm.module.css';

export const BasicInfoSection = ({ formData, contracts, loadingContracts, onChange }) => (
  <section id="event-sec-basic" className={styles.sectionCard}>
    <div className={styles.sectionHeader}>
      <div className={styles.sectionTitleGroup}>
        <span className={styles.sectionIcon}>
          <FileText size={17} />
        </span>
        <div>
          <h3 className={styles.sectionTitle}>Información general y contrato</h3>
          <p className={styles.sectionSubtitle}>Identidad pública, fecha, recinto y proyecto B2B.</p>
        </div>
      </div>
    </div>

    <div className={styles.grid2}>
      <div className={`${styles.field} ${styles.spanFull}`}>
        <label className={styles.label} htmlFor="ef-name">
          Nombre del evento <span className={styles.requiredMark}>*</span>
        </label>
        <input
          id="ef-name"
          name="name"
          type="text"
          className={styles.control}
          value={formData.name || ''}
          onChange={onChange}
          placeholder="Ej. Festival Sinfónico Laika 2026"
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-date">
          Fecha <span className={styles.requiredMark}>*</span>
        </label>
        <input
          id="ef-date"
          name="event_date"
          type="date"
          className={styles.control}
          value={formData.event_date || ''}
          onChange={onChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-time">
          Hora <span className={styles.requiredMark}>*</span>
        </label>
        <input
          id="ef-time"
          name="event_time"
          type="time"
          className={styles.control}
          value={formData.event_time || ''}
          onChange={onChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-location">
          Ciudad / Ubicación <span className={styles.requiredMark}>*</span>
        </label>
        <input
          id="ef-location"
          name="location"
          type="text"
          className={styles.control}
          value={formData.location || ''}
          onChange={onChange}
          placeholder="Ej. Ciudad de México"
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-venue">
          Recinto / Venue
        </label>
        <input
          id="ef-venue"
          name="venue"
          type="text"
          className={styles.control}
          value={formData.venue || ''}
          onChange={onChange}
          placeholder="Ej. Auditorio Nacional"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-category">
          Categoría
        </label>
        <div className={styles.selectBox}>
          <select
            id="ef-category"
            name="category"
            className={styles.selectControl}
            value={formData.category || 'concert'}
            onChange={onChange}
          >
            {EVENT_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
          <span className={styles.selectArrow}>
            <ChevronDown size={15} />
          </span>
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-status">
          Estado
        </label>
        <div className={styles.selectBox}>
          <select
            id="ef-status"
            name="status"
            className={styles.selectControl}
            value={formData.status || 'draft'}
            onChange={onChange}
          >
            {EVENT_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <span className={styles.selectArrow}>
            <ChevronDown size={15} />
          </span>
        </div>
      </div>

      <div className={`${styles.field} ${styles.spanFull}`}>
        <label className={styles.label} htmlFor="ef-contract">
          Contrato / Proyecto (B2B) <span className={styles.requiredMark}>*</span>
        </label>
        <div className={styles.selectBox}>
          <select
            id="ef-contract"
            name="contract_id"
            className={styles.selectControl}
            value={formData.contract_id || ''}
            onChange={onChange}
            required
          >
            <option value="">
              {loadingContracts ? 'Cargando contratos...' : 'Seleccionar contrato B2B'}
            </option>
            {contracts.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.isUnlimited ? 'Ilimitado' : `${c.maxEvents} eventos`})
              </option>
            ))}
          </select>
          <span className={styles.selectArrow}>
            <ChevronDown size={15} />
          </span>
        </div>
      </div>

      <div className={`${styles.field} ${styles.spanFull}`}>
        <label className={styles.label} htmlFor="ef-description">
          Descripción
        </label>
        <textarea
          id="ef-description"
          name="description"
          className={styles.textareaControl}
          rows={3}
          value={formData.description || ''}
          onChange={onChange}
          placeholder="Sinopsis del evento, artistas invitados y detalles relevantes..."
        />
      </div>
    </div>
  </section>
);

export const MediaAndStockSection = ({ formData, onChange }) => (
  <section id="event-sec-media" className={styles.sectionCard}>
    <div className={styles.sectionHeader}>
      <div className={styles.sectionTitleGroup}>
        <span className={styles.sectionIcon}>
          <MapPin size={17} />
        </span>
        <div>
          <h3 className={styles.sectionTitle}>Multimedia, mapas y aforo base</h3>
          <p className={styles.sectionSubtitle}>Póster, diseño de ticket, enlaces de mapas y boletaje base.</p>
        </div>
      </div>
    </div>

    <div className={styles.grid2}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-image-url">
          URL Imagen del evento
        </label>
        <div className={styles.mediaRow}>
          <div className={styles.mediaThumb}>
            {formData.image_url ? (
              <img src={getImageUrl(formData.image_url)} alt="Poster" />
            ) : (
              <ImageIcon size={16} />
            )}
          </div>
          <input
            id="ef-image-url"
            name="image_url"
            type="text"
            className={styles.control}
            value={formData.image_url || ''}
            onChange={onChange}
            placeholder="/api/events/uploads/events/..."
          />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-ticket-image">
          URL Imagen Ticket (Marco)
        </label>
        <div className={styles.mediaRow}>
          <div className={styles.mediaThumb}>
            {formData.ticket_image_url ? (
              <img src={getImageUrl(formData.ticket_image_url)} alt="Ticket" />
            ) : (
              <ImageIcon size={16} />
            )}
          </div>
          <input
            id="ef-ticket-image"
            name="ticket_image_url"
            type="text"
            className={styles.control}
            value={formData.ticket_image_url || ''}
            onChange={onChange}
            placeholder="Imagen para el marco del ticket"
          />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-map-url">
          Google Maps URL
        </label>
        <input
          id="ef-map-url"
          name="map_url"
          type="text"
          className={styles.control}
          value={formData.map_url || ''}
          onChange={onChange}
          placeholder="https://www.google.com/maps/embed?..."
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-seat-map">
          URL Mapa de asientos
        </label>
        <input
          id="ef-seat-map"
          name="seat_map_url"
          type="text"
          className={styles.control}
          value={formData.seat_map_url || ''}
          onChange={onChange}
          placeholder="URL de la imagen del mapa de zonas"
        />
      </div>
    </div>

    <div className={styles.grid3}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-price">
          Precio base ($) <span className={styles.requiredMark}>*</span>
        </label>
        <input
          id="ef-price"
          name="price"
          type="number"
          min="0"
          step="any"
          className={styles.control}
          value={formData.price ?? 0}
          onChange={onChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-total-tickets">
          Total boletos <span className={styles.requiredMark}>*</span>
        </label>
        <input
          id="ef-total-tickets"
          name="total_tickets"
          type="number"
          min="0"
          className={styles.control}
          value={formData.total_tickets ?? 0}
          onChange={onChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="ef-available-tickets">
          Disponibles <span className={styles.requiredMark}>*</span>
        </label>
        <input
          id="ef-available-tickets"
          name="available_tickets"
          type="number"
          min="0"
          className={styles.control}
          value={formData.available_tickets ?? 0}
          onChange={onChange}
          required
        />
      </div>
    </div>
  </section>
);

export const ZonesSection = ({ sections, onAdd, onUpdate, onRemove }) => (
  <section id="event-sec-zones" className={styles.sectionCard}>
    <div className={styles.sectionHeader}>
      <div className={styles.sectionTitleGroup}>
        <span className={styles.sectionIcon}>
          <Ticket size={17} />
        </span>
        <div>
          <h3 className={styles.sectionTitle}>Zonas y boletos</h3>
          <p className={styles.sectionSubtitle}>Configuración de localidades, precios y aforo por zona.</p>
        </div>
      </div>

      <button type="button" className={styles.addBtn} onClick={onAdd}>
        <Plus size={15} />
        <span>Añadir zona</span>
      </button>
    </div>

    <div className={styles.dynamicList}>
      {sections.map((sec, idx) => (
        <div key={idx} className={styles.dynamicItem}>
          <span
            className={styles.zoneAccentBar}
            style={{ background: sec.color_hex || 'var(--color-primary)' }}
          />
          <div className={styles.dynamicItemHeader}>
            <h4 className={styles.dynamicItemTitle}>
              Zona #{idx + 1}
              {sec.name ? ` · ${sec.name}` : ''}
            </h4>
            <button
              type="button"
              className={styles.removeBtn}
              onClick={() => onRemove(idx)}
              title="Eliminar zona"
              aria-label={`Eliminar zona ${idx + 1}`}
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className={styles.grid3}>
            <div className={styles.field}>
              <label className={styles.label}>
                Nombre <span className={styles.requiredMark}>*</span>
              </label>
              <input
                type="text"
                className={styles.control}
                placeholder="Ej. VIP Preferente"
                value={sec.name || ''}
                onChange={(e) => onUpdate(idx, 'name', e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>
                Precio ($) <span className={styles.requiredMark}>*</span>
              </label>
              <input
                type="number"
                min="0"
                step="any"
                className={styles.control}
                value={sec.price ?? 0}
                onChange={(e) => onUpdate(idx, 'price', e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Etiqueta (Badge)</label>
              <input
                type="text"
                className={styles.control}
                placeholder="Ej. PREVENTA"
                value={sec.badge_text || ''}
                onChange={(e) => onUpdate(idx, 'badge_text', e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>
                Capacidad <span className={styles.requiredMark}>*</span>
              </label>
              <input
                type="number"
                min="0"
                className={styles.control}
                value={sec.capacity ?? 0}
                onChange={(e) => onUpdate(idx, 'capacity', e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>
                Disponibles <span className={styles.requiredMark}>*</span>
              </label>
              <input
                type="number"
                min="0"
                className={styles.control}
                value={sec.available ?? 0}
                onChange={(e) => onUpdate(idx, 'available', e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Color identificador</label>
              <div className={styles.colorRow}>
                <input
                  type="color"
                  className={styles.colorInput}
                  value={sec.color_hex || '#3b82f6'}
                  onChange={(e) => onUpdate(idx, 'color_hex', e.target.value)}
                />
                <span className={styles.colorHex}>{sec.color_hex || '#3b82f6'}</span>
              </div>
            </div>
          </div>
        </div>
      ))}

      {sections.length === 0 && (
        <div className={styles.emptyDynamic}>
          Sin zonas personalizadas. El evento operará con el precio y stock base.
        </div>
      )}
    </div>
  </section>
);

export const RulesSection = ({ rules, onAdd, onUpdate, onRemove }) => (
  <section id="event-sec-rules" className={styles.sectionCard}>
    <div className={styles.sectionHeader}>
      <div className={styles.sectionTitleGroup}>
        <span className={styles.sectionIcon}>
          <ShieldCheck size={17} />
        </span>
        <div>
          <h3 className={styles.sectionTitle}>Reglas de acceso</h3>
          <p className={styles.sectionSubtitle}>Políticas visibles en el acordeón informativo del evento.</p>
        </div>
      </div>

      <button type="button" className={styles.addBtn} onClick={onAdd}>
        <Plus size={15} />
        <span>Añadir regla</span>
      </button>
    </div>

    <div className={styles.dynamicList}>
      {rules.map((rule, idx) => (
        <div key={idx} className={styles.dynamicItem}>
          <div className={styles.dynamicItemHeader}>
            <h4 className={styles.dynamicItemTitle}>Regla #{idx + 1}</h4>
            <button
              type="button"
              className={styles.removeBtn}
              onClick={() => onRemove(idx)}
              title="Eliminar regla"
              aria-label={`Eliminar regla ${idx + 1}`}
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className={styles.grid2}>
            <div className={styles.field}>
              <label className={styles.label}>
                Título <span className={styles.requiredMark}>*</span>
              </label>
              <input
                type="text"
                className={styles.control}
                placeholder="Ej. Límite de edad"
                value={rule.title || ''}
                onChange={(e) => onUpdate(idx, 'title', e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Icono</label>
              <div className={styles.selectBox}>
                <select
                  className={styles.selectControl}
                  value={rule.icon || 'info'}
                  onChange={(e) => onUpdate(idx, 'icon', e.target.value)}
                >
                  {EVENT_RULE_ICONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <span className={styles.selectArrow}>
                  <ChevronDown size={15} />
                </span>
              </div>
            </div>

            <div className={`${styles.field} ${styles.spanFull}`}>
              <label className={styles.label}>
                Descripción <span className={styles.requiredMark}>*</span>
              </label>
              <textarea
                className={styles.textareaControl}
                rows={2}
                placeholder="Detalle claro de la política para asistentes..."
                value={rule.description || ''}
                onChange={(e) => onUpdate(idx, 'description', e.target.value)}
                required
              />
            </div>
          </div>
        </div>
      ))}

      {rules.length === 0 && (
        <div className={styles.emptyDynamic}>
          Sin reglas específicas registradas. No se mostrará el bloque de restricciones.
        </div>
      )}
    </div>
  </section>
);

