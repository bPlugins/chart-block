import { __, sprintf } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl, __experimentalSpacer as Spacer, TextControl, ToggleControl } from '@wordpress/components';
import { Device, ItemsPanel, Label, Notice } from '../../../../../../src/utils/bplComponents';
import { updateData } from '../../../../../utils/functions';
import Panelitems from '../../../../Panelitems/Panelitems';
import { radarPointStyle } from '../../../../../utils/options';
import { useState } from 'react';
import { validateThemeFiveCSV } from '../../../../../utils/validation/validateThemeFiveCSV';
import { themeFiveJSON } from '../../../../../utils/validation/themeFiveJSON';
import DownloadButton from '../../../../../utils/download/DownloadButton';

export const convertRadarData = (radarLabelsData, radarSeriesData) => {
  const colors = ['#3b82f6', '#22c55e', '#ef4444', '#f59e0b'];
  return radarSeriesData.map((s, si) => ({
    name: s.name,
    color: colors[si % colors.length],
    data: radarLabelsData.map((label, i) => ({
      axis: label,
      value: s.data[i] ?? 0,
    })),
  }));
};

const RadarChartGeneral = ({ attributes, setAttributes, device, activeIndex }) => {
  const { options = {}, scatterData = [], themeStyle='' } = attributes;

  //upload function Start
  const [validationMessage, setValidationMessage] = useState(null);
  const MAX_ERRORS = 3;
  // CSVFile Upload Handler
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const text = event.target.result;

      try {
        //todo JSON Funtion
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(text);
          const errors = themeFiveJSON(parsed);
          // console.log(errors,"errors");

          if (errors.length > 0) {
            const MAX_ERRORS = 3;

            let message = errors.slice(0, MAX_ERRORS).join('\n');

            if (errors.length > MAX_ERRORS) {
              message += `\n...and ${errors.length - MAX_ERRORS} more error(s)`;
            }

            setValidationMessage({
              type: 'error',
              message,
            });
            setTimeout(() => setValidationMessage(null), 15000);
            return;
          }
          if (errors.length === 0) {
            setValidationMessage({
              type: 'success',
              message: __('✅JSON file successfully upload', 'chart-block'),
            });
          }

          setAttributes({ ...attributes, scatterData: parsed });
          setTimeout(() => setValidationMessage(null), 4000);
        }
        //todo CSV function
        else if (file.name.endsWith('.csv')) {
          const result = validateThemeFiveCSV(text, scatterData);
          let messages = [];

          if (result.errors.length > 0) {
            messages.push(...result.errors.slice(0, MAX_ERRORS));
            if (result.errors.length > MAX_ERRORS) {
              messages.push(sprintf(__('...and %d more error(s)', 'chart-block'), result.errors.length - MAX_ERRORS));
            }
          }

          if (result.successCount === 0) {
            messages.unshift(__('❌ No valid data found. All rows were skipped.', 'chart-block'));
          }

          // Set scatterData only if there is valid data
          if (result.successCount > 0) {
            setAttributes({
              ...attributes,
              scatterData: result.data,
            });
          }

          // Prepare final message
          const finalMessage = messages.join('\n');

          setValidationMessage({
            type: result.successCount === 0 ? 'error' : result.errors.length > 0 ? 'warning' : 'success',
            message: finalMessage || __('✅ CSV file loaded successfully', 'chart-block'),
          });

          const delay = result.successCount === 0 || result.errors.length > 0 ? 15000 : 4000;
          setTimeout(() => setValidationMessage(null), delay);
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
          message: __('❌ Missing data in file:\nExample column: name, color, axiosData, value \nNew Team A, #3b82f6,Battery,80 ', 'chart-block'),
        });
        setTimeout(() => {
          setValidationMessage(null);
        }, 7000);
      }
    };

    reader.readAsText(file);
    e.target.value = '';
  };
  //upload function End

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Radar Chart Header', 'chart-block')} initialOpen={false}>
        <TextControl
          label={__('Title:', 'chart-block')}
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
          label={__('Sub Title  :', 'chart-block')}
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
        <Notice status="info" isIcon={true}>
          {__('Front-end Download Button is available in Premium Version.', 'chart-block')}
        </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Radar Chart Settings', 'chart-block')} initialOpen={false}>
        <PanelRow>
          <Label className="">{__('Size :', 'chart-block')}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={options?.radarChartSize?.[device] ?? undefined}
          initialPosition={0}
          max={1000}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'radarChartSize', device),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />
        <SelectControl
          label={__('Point Style :', 'chart-block')}
          value={options?.pointStyle}
          options={radarPointStyle}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'pointStyle'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <RangeControl
          label={__('Point Size :', 'chart-block')}
          value={options?.pointSize}
          min={2}
          max={10}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'pointSize'),
            })
          }
          __next40pxDefaultSize
        />
        <Spacer marginTop={4} marginBottom={4} />
        <RangeControl
          label={__('Rotation (Deg) :', 'chart-block')}
          value={options?.radarRotation ?? 0}
          min={0}
          max={180}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'radarRotation'),
            })
          }
          __next40pxDefaultSize
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ToggleControl
          label={__('Polygon Fill', 'chart-block')}
          checked={options?.polygonFill}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'polygonFill'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Notice status="premium" isIcon={false}>
          {__('Angular, Radial and Grid Lines Show/Hide are available in Premium Version.', 'chart-block')}
        </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Radar Chart Data', 'chart-block')} initialOpen={false}>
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
          <DownloadButton scatterData={scatterData} themeStyle={themeStyle} />
          <Notice status="info">{__('You can edit the sample file and re upload above.', 'chart-block')}</Notice>
        </div>
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="scatterData"
          newItem={{
            name: 'New Team ',
            color: `#${Math.floor(Math.random() * 16777215).toString(16)}`,
            axiosData: [{ axis: 'Capacitor' }, { axis: 'Laptop' }, { axis: 'Radio' }, { axis: 'Camera' }, { axis: 'Fan' }, { axis: 'Speaker' }],
            data: [
              { value: Math.floor(Math.random() * 60) },
              { value: Math.floor(Math.random() * 60) },
              { value: Math.floor(Math.random() * 60) },
              { value: Math.floor(Math.random() * 60) },
              { value: Math.floor(Math.random() * 60) },
              { value: Math.floor(Math.random() * 60) },
            ],
          }}
          ItemSettings={Panelitems}
          activeIndex={activeIndex}
          itemLabel={__('Feature', 'chart-block')}
          design="sortable"
        />
      </PanelBody>
    </>
  );
};
export default RadarChartGeneral;
