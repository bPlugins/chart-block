import { useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';

const FileUploadUtility = ({
  onDataUpdate,
  validateJSON,
  validateCSV,
  errorExampleMessage = __('❌ Missing data in file', 'chart-block'),
  accept = '.csv,.json',
  label = __('📁 Upload Data (CSV OR JSON):', 'chart-block'),
}) => {
  const [validationMessage, setValidationMessage] = useState(null);
  const MAX_ERRORS = 3;

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;

      try {
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(text);
          if (typeof validateJSON === 'function') {
            const errors = validateJSON(parsed);
            if (errors && errors.length > 0) {
              let message = errors.slice(0, MAX_ERRORS).join('\n');
              if (errors.length > MAX_ERRORS) {
                message += sprintf(__('\n...and %d more error(s)', 'chart-block'), errors.length - MAX_ERRORS);
              }
              setValidationMessage({ type: 'error', message });
              setTimeout(() => setValidationMessage(null), 15000);
              return;
            }
          }
          setValidationMessage({
            type: 'success',
            message: __('✅ JSON file successfully uploaded', 'chart-block'),
          });
          onDataUpdate(parsed);
          setTimeout(() => setValidationMessage(null), 4000);
        } else if (file.name.endsWith('.csv')) {
          if (typeof validateCSV === 'function') {
            const result = validateCSV(text);

            if (result.successCount === 0) {
              let message = __('❌ No valid data found. All rows were skipped.', 'chart-block');

              if (result.errors && result.errors.length > 0) {
                message += '\n' + result.errors.slice(0, MAX_ERRORS).join('\n');
                if (result.errors.length > MAX_ERRORS) {
                  message += sprintf(__('\n...and %d more error(s)', 'chart-block'), result.errors.length - MAX_ERRORS);
                }
              }

              setValidationMessage({ type: 'error', message });
              setTimeout(() => setValidationMessage(null), 15000);
              return;
            }

            onDataUpdate(result.data);

            let msg = sprintf(__('✅ CSV file loaded successfully\n %d valid rows have been imported\n', 'chart-block'), result.successCount);

            if (result.skippedCount > 0) {
              const skippedPart = result.errors.slice(0, MAX_ERRORS).join('\n');
              msg += sprintf(__('⚠️ %d rows were skipped.\n%s', 'chart-block'), result.skippedCount, skippedPart);
              if (result.errors.length > MAX_ERRORS) {
                msg += sprintf(__('\n...and %d more error(s)', 'chart-block'), result.errors.length - MAX_ERRORS);
              }
            }

            setValidationMessage({
              type: result.skippedCount > 0 ? 'warning' : 'success',
              message: msg,
            });
            const delay = result.skippedCount > 0 ? 33000 : 4000;
            setTimeout(() => setValidationMessage(null), delay);
          } else {
            // If no validator provided, just pass raw text back
            onDataUpdate(text);
          }
        } else {
          setValidationMessage({
            type: 'error',
            message: __('❌ Upload CSV or JSON files only', 'chart-block'),
          });
          setTimeout(() => setValidationMessage(null), 4000);
        }
      } catch (err) {
        setValidationMessage({
          type: 'error',
          message: errorExampleMessage,
        });
        setTimeout(() => setValidationMessage(null), 7000);
      }
    };

    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <>
      {validationMessage && (
        <div
          className="bpl-error"
          style={{
            backgroundColor: validationMessage.type === 'success' ? '#d4edda' : validationMessage.type === 'warning' ? '#fff3cd' : '#f8d7da',
            color: validationMessage.type === 'success' ? '#155724' : validationMessage.type === 'warning' ? '#856404' : '#721c24',
            border: `1px solid ${validationMessage.type === 'success' ? '#c3e6cb' : validationMessage.type === 'warning' ? '#ffeaa7' : '#f5c6cb'}`,
          }}
        >
          <div className="bpl-errorText">{validationMessage.message}</div>
        </div>
      )}

      <div className="bpchart-upload-section">
        <label className="bpchart-upload-section">{label}</label>
        <input className="bpinput-section" type="file" accept={accept} onChange={handleFileUpload} />
      </div>
    </>
  );
};

export default FileUploadUtility;
