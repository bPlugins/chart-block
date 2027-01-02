/* eslint-disable no-console */
import { __, sprintf } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl, __experimentalSpacer as Spacer, __experimentalNumberControl as NumberControl, ToggleControl, TextControl } from '@wordpress/components';
import { Device, ItemsPanel, Label, Notice } from '../../../../../../src/utils/bplComponents';
import { updateData } from '../../../../../utils/functions';
import { gaugeChartType, needleStyle } from '../../../../../utils/options';
import Panelitems from '../../../../Panelitems/Panelitems';
import { useState } from 'react';
import DownloadButton from '../../../../../utils/download/DownloadButton';

const MAX_ERRORS = 3;

const isValidCssColor = (color) => {
  const style = new Option().style;
  style.color = color;
  return style.color !== '';
};

const isValidGaugeColor = (color) => {
  const trimmed = (color ?? '').trim();
  const hexRegex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
  const rgbRegex = /^rgba?\(/;

  return !!trimmed && (hexRegex.test(trimmed) || rgbRegex.test(trimmed) || isValidCssColor(trimmed));
};

const validateGaugeJSON = (jsonData) => {
  const errors = [];
  const requiredKeys = ['min', 'max', 'color', 'label'];

  if (!Array.isArray(jsonData)) {
    return [__('JSON data must be an array', 'chart-block')];
  }

  jsonData.forEach((item, index) => {
    const rowLabel = sprintf(__('Row %d', 'chart-block'), index + 1);
    const keys = Object.keys(item || {});

    if (keys.length !== requiredKeys.length || !requiredKeys.every((key) => keys.includes(key))) {
      errors.push(sprintf(__('%s: Properties must be exactly [%s]', 'chart-block'), rowLabel, requiredKeys.join(', ')));
      return;
    }

    if (!Number.isFinite(Number(item.min))) {
      errors.push(sprintf(__('%s: "min" must be a valid number', 'chart-block'), rowLabel));
    }

    if (!Number.isFinite(Number(item.max))) {
      errors.push(sprintf(__('%s: "max" must be a valid number', 'chart-block'), rowLabel));
    }

    if (!item.label || !/[a-zA-Z]/.test(String(item.label))) {
      errors.push(sprintf(__('%s: "label" must contain text', 'chart-block'), rowLabel));
    }

    if (!isValidGaugeColor(item.color)) {
      errors.push(sprintf(__('%s: "color" must be a valid hex, rgb/rgba, or named color', 'chart-block'), rowLabel));
    }
  });

  return errors;
};

const parseGaugeCSV = (text) => {
  const lines = text.split('\n').filter((line) => line.trim() !== '');

  if (!lines.length) {
    return {
      data: [],
      errors: [__('CSV file is empty', 'chart-block')],
      successCount: 0,
    };
  }

  const headers = lines[0].split(',').map((header) => header.trim().replace(/\r/g, '').toLowerCase());
  const requiredHeaders = ['label', 'min', 'max', 'color'];
  const isExactMatch = headers.length === requiredHeaders.length && headers.every((header, index) => header === requiredHeaders[index]);

  if (!isExactMatch) {
    return {
      data: [],
      errors: [sprintf(__('CSV header column(s) must be exactly:\n%s', 'chart-block'), requiredHeaders.join(','))],
      successCount: 0,
    };
  }

  const errors = [];
  const data = [];

  lines.slice(1).forEach((line, index) => {
    const values = line.split(',').map((value) => value.trim().replace(/\r/g, ''));
    const rowNumber = index + 1;

    if (values.length !== requiredHeaders.length) {
      errors.push(sprintf(__('Row %d: Column count mismatch. Expected %d values but got %d', 'chart-block'), rowNumber, requiredHeaders.length, values.length));
      return;
    }

    const [label, min, max, color] = values;

    if (!label || !/[a-zA-Z]/.test(label)) {
      errors.push(sprintf(__('Row %d: "label" must contain text', 'chart-block'), rowNumber));
      return;
    }
    if (!Number.isFinite(Number(min))) {
      errors.push(sprintf(__('Row %d: "min" must be a valid number', 'chart-block'), rowNumber));
      return;
    }
    if (!Number.isFinite(Number(max))) {
      errors.push(sprintf(__('Row %d: "max" must be a valid number', 'chart-block'), rowNumber));
      return;
    }
    if (!isValidGaugeColor(color)) {
      errors.push(sprintf(__('Row %d: "color" must be a valid hex (#fff/#ffffff), rgb/rgba, or named color', 'chart-block'), rowNumber));
      return;
    }

    data.push({
      label,
      min: Number(min),
      max: Number(max),
      color,
    });
  });

  return {
    data,
    errors,
    successCount: data.length,
  };
};

const GaugeGeneral = ({ attributes, setAttributes, device, activeIndex }) => {
  const { gaugeChartOptions, options,gaugeChartData, themeStyle } = attributes;

  const [validationMessage, setValidationMessage] = useState(null);
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const text = event.target.result;

      try {
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(text);
          const errors = validateGaugeJSON(parsed);

          if (errors.length > 0) {
            let message = errors.slice(0, MAX_ERRORS).join('\n');

            if (errors.length > MAX_ERRORS) {
              message += sprintf(__('\n...and %d more error(s)', 'chart-block'), errors.length - MAX_ERRORS);
            }

            setValidationMessage({
              type: 'error',
              message,
            });
            setTimeout(() => setValidationMessage(null), 15000);
            return;
          }

          setAttributes({ ...attributes, gaugeChartData: parsed });
          setValidationMessage({
            type: 'success',
            message: __('JSON file successfully upload', 'chart-block'),
          });
          setTimeout(() => setValidationMessage(null), 4000);
        } else if (file.name.endsWith('.csv')) {
          const result = parseGaugeCSV(text);
          const messages = [];

          if (result.errors.length > 0) {
            messages.push(...result.errors.slice(0, MAX_ERRORS));

            if (result.errors.length > MAX_ERRORS) {
              messages.push(sprintf(__('...and %d more error(s)', 'chart-block'), result.errors.length - MAX_ERRORS));
            }
          }

          if (result.successCount === 0) {
            messages.unshift(__('No valid data found. All rows were skipped.', 'chart-block'));
          }

          if (result.successCount > 0) {
            setAttributes({
              ...attributes,
              gaugeChartData: result.data,
            });
          }

          setValidationMessage({
            type: result.successCount === 0 ? 'error' : result.errors.length > 0 ? 'warning' : 'success',
            message: messages.join('\n') || __('CSV file loaded successfully', 'chart-block'),
          });

          const delay = result.successCount === 0 || result.errors.length > 0 ? 15000 : 4000;
          setTimeout(() => setValidationMessage(null), delay);
        } else {
          setValidationMessage({
            type: 'error',
            message: __('Upload CSV or JSON files only', 'chart-block'),
          });
          setTimeout(() => setValidationMessage(null), 4000);
        }
      } catch (err) {
        console.error('Upload error:', err);
        setValidationMessage({
          type: 'error',
          message: __('Missing data in file:\nExample column: min, max, color, label\n0, 30, #ef4444, Low', 'chart-block'),
        });
        setTimeout(() => setValidationMessage(null), 7000);
      }
    };

    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Gauge Chart Settings', 'chart-block')} initialOpen={false}>
        <PanelRow>
          <Label className="">{__('Size :', 'chart-block')}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={gaugeChartOptions?.gaugeChartSize?.[device] ?? gaugeChartOptions?.gaugeChartSize?.desktop}
          onChange={(val) =>
            setAttributes({
              gaugeChartOptions: updateData(gaugeChartOptions || {}, Number(val), 'gaugeChartSize', device),
            })
          }
          min={300}
          max={800}
          step={10}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <TextControl
          label={__('Title Name :', 'chart-block')}
          value={options?.chartTitle}
          onChange={(value) =>
            setAttributes({
              options: updateData(options, value, 'chartTitle'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ToggleControl
          label={__('Title Show/Hide', 'chart-block')}
          checked={options?.groupChartTitleShow}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'groupChartTitleShow'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <TextControl
          label={__('Sub Title Name :', 'chart-block')}
          value={options?.chartSubTitle}
          onChange={(value) =>
            setAttributes({
              options: updateData(options, value, 'chartSubTitle'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ToggleControl
          label={__('Sub Title Show/Hide', 'chart-block')}
          checked={options?.groupSubTitleShow}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'groupSubTitleShow'),
            })
          }
          __nextHasNoMarginBottom
        />

        <Spacer marginTop={4} marginBottom={4} />

        <SelectControl
          label={__('Gauge Type:', 'chart-block')}
          value={gaugeChartOptions?.gaugeType}
          options={gaugeChartType}
          onChange={(val) =>
            setAttributes({
              gaugeChartOptions: updateData(gaugeChartOptions || {}, val, 'gaugeType'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <SelectControl
          label={__('Needle Style:', 'chart-block')}
          value={gaugeChartOptions?.needleStyle}
          options={needleStyle}
          onChange={(val) =>
            setAttributes({
              gaugeChartOptions: updateData(gaugeChartOptions || {}, val, 'needleStyle'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <NumberControl
          label={__('MinValue:', 'chart-block')}
          value={gaugeChartOptions?.minValue}
          onChange={(val) =>
            setAttributes({
              gaugeChartOptions: updateData(gaugeChartOptions || {}, Number(val), 'minValue'),
            })
          }
          min={0}
          step={1}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <NumberControl
          label={__('MaxValue:', 'chart-block')}
          value={gaugeChartOptions?.maxValue}
          onChange={(val) =>
            setAttributes({
              gaugeChartOptions: updateData(gaugeChartOptions || {}, Number(val), 'maxValue'),
            })
          }
          min={0}
          step={1}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <NumberControl
          label={__('Actual Value:', 'chart-block')}
          value={gaugeChartOptions?.actualValue}
          onChange={(val) =>
            setAttributes({
              gaugeChartOptions: updateData(gaugeChartOptions || {}, Number(val), 'actualValue'),
            })
          }
          step={1}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Notice status="premium" isIcon={false}>
          {__('Needle/Value Animation On/Off, Value Position, Value Format, Front-end Download Button are available in Premium Version.', 'chart-block')}
        </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Gauge Chart Data', 'chart-block')} initialOpen={false}>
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
        <div className="bpbcb-uploadAndDownloadButton">
          {/* Upload */}
          <div className="bpchart-upload-section">
            <label className="bpchart-upload-section">{__('📁 Upload Data (CSV OR JSON):', 'chart-block')}</label>
            <input className="bpinput-section" type="file" accept=".csv,.json" onChange={handleFileUpload} />
          </div>

          {/* Download */}
          <DownloadButton gaugeChartData={gaugeChartData} themeStyle={themeStyle} />
          <Notice status="info">{__('You can edit the sample file and re upload above.', 'chart-block')}</Notice>
        </div>

        <Spacer marginTop={4} marginBottom={4} />

        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="gaugeChartData"
          newItem={{
            min: 0,
            max: 0,
            color: '#cccccc',
            label: 'New Threshold',
          }}
          ItemSettings={Panelitems}
          activeIndex={activeIndex}
          itemLabel={__('Threshold', 'chart-block')}
          design="all"
        />
      </PanelBody>
    </>
  );
};

export default GaugeGeneral;
