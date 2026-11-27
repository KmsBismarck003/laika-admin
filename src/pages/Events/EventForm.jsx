import React, { useState, useCallback } from 'react';
import { AlertCircle, Eye, EyeOff, Save, Loader2 } from 'lucide-react';
import { Modal } from '@/components';
import PreviewMonitor from '@/components/Admin/PreviewMonitor';
import { useAdminEventForm } from './hooks/useAdminEventForm';
import {
  BasicInfoSection,
  MediaAndStockSection,
  ZonesSection,
  RulesSection
} from './components/EventFormSections';
import styles from './styles/EventForm.module.css';

const FORM_ID = 'admin-event-editor-form';

const SECTION_LINKS = [
  { id: 'event-sec-basic', label: 'General' },
  { id: 'event-sec-media', label: 'Media y Aforo' },
  { id: 'event-sec-zones', label: 'Zonas', countKey: 'sections' },
  { id: 'event-sec-rules', label: 'Reglas', countKey: 'rules' }
];

const EventForm = ({ event = null, onClose, onSave }) => {
  const {
    formData,
    contracts,
    loadingContracts,
    saving,
    submitError,
    isEditing,
    handleChange,
    addSection,
    updateSection,
    removeSection,
    addRule,
    updateRule,
    removeRule,
    handleSubmit
  } = useAdminEventForm({ event, onSave, onClose });

  const [activeSection, setActiveSection] = useState('event-sec-basic');
  const [showPreview, setShowPreview] = useState(true);

  const scrollToSection = useCallback((sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const modalFooter = (
    <div className={styles.footerBar}>
      <span className={styles.footerHint}>
        {formData.sections.length} zonas · {formData.rules.length} reglas configuradas
      </span>
      <div className={styles.footerActions}>
        <button type="button" className={styles.cancelBtn} onClick={onClose} disabled={saving}>
          Cancelar
        </button>
        <button type="submit" form={FORM_ID} className={styles.saveBtn} disabled={saving}>
          {saving ? <Loader2 size={16} /> : <Save size={16} />}
          <span>{saving ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Crear evento'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <Modal
      isOpen={true}
      title={isEditing ? `Editar evento · ${formData.name || ''}` : 'Crear nuevo evento'}
      onClose={onClose}
      size="full"
      className={styles.modalShell}
      footer={modalFooter}
    >
      <form id={FORM_ID} onSubmit={handleSubmit} className={styles.formRoot}>
        <div className={styles.subNav}>
          <nav className={styles.jumpTabs} aria-label="Secciones del formulario">
            {SECTION_LINKS.map((sec) => {
              const active = activeSection === sec.id;
              const count = sec.countKey ? formData[sec.countKey]?.length ?? 0 : null;
              return (
                <button
                  key={sec.id}
                  type="button"
                  className={`${styles.jumpBtn} ${active ? styles.jumpBtnActive : ''}`}
                  onClick={() => scrollToSection(sec.id)}
                >
                  <span>{sec.label}</span>
                  {count !== null && <span className={styles.jumpBadge}>{count}</span>}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            className={styles.previewToggleBtn}
            onClick={() => setShowPreview((prev) => !prev)}
          >
            {showPreview ? <EyeOff size={15} /> : <Eye size={15} />}
            <span>{showPreview ? 'Ocultar vista previa' : 'Mostrar vista previa'}</span>
          </button>
        </div>

        <div
          className={`${styles.splitLayout} ${!showPreview ? styles.splitLayoutSingle : ''}`}
        >
          <div className={styles.formPane}>
            {submitError && (
              <div className={styles.errorBanner} role="alert">
                <AlertCircle size={18} />
                <span>{submitError}</span>
              </div>
            )}

            <BasicInfoSection
              formData={formData}
              contracts={contracts}
              loadingContracts={loadingContracts}
              onChange={handleChange}
            />

            <MediaAndStockSection formData={formData} onChange={handleChange} />

            <ZonesSection
              sections={formData.sections}
              onAdd={addSection}
              onUpdate={updateSection}
              onRemove={removeSection}
            />

            <RulesSection
              rules={formData.rules}
              onAdd={addRule}
              onUpdate={updateRule}
              onRemove={removeRule}
            />
          </div>

          {showPreview && (
            <aside className={styles.previewPane} aria-label="Vista previa del evento">
              <div className={styles.previewHeader}>
                <span className={styles.previewTitle}>
                  <span className={styles.liveDot} />
                  Vista previa en vivo
                </span>
              </div>
              <PreviewMonitor type="event" data={formData} />
            </aside>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default EventForm;
