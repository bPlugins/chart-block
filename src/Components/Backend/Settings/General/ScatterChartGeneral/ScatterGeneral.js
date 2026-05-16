import { __, sprintf } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl, __experimentalSpacer as Spacer, TextControl, ToggleControl } from '@wordpress/components';
import { updateData } from '../../../../../utils/functions';
import { Device, ItemsPanel, Label, Notice } from '../../../../../../../bpl-tools/Components';
import Panelitems from '../../../../Panelitems/Panelitems';
import { scatterPointStyle } from '../../../../../utils/options';
import { useState } from 'react';
import { validateCSVFile } from '../../../../../utils/validation/validateCSVFile';
import { validateJSONFile } from '../../../../../utils/validation/validateJSONFile';
import DownloadButton from '../../../../../utils/download/DownloadButton';

const ScatterGeneral = ({ attributes, setAttributes, activeIndex, device }) => {
  const { options = {}, scatterData = [], themeStyle = '' } = attributes;
  //todo upload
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
          const errors = validateJSONFile(parsed);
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
              // message: "✅ JSON validated successfully.",
              message: __('✅JSON file successfully upload', 'chart-block'),
            });
          }

          setAttributes({ ...attributes, scatterData: parsed });
          setTimeout(() => setValidationMessage(null), 4000);
        }
        //todo CSV function
        else if (file.name.endsWith('.csv')) {
          const result = validateCSVFile(text);

          if (result.successCount === 0) {
            let message = __('❌ No valid data found. All rows were skipped.', 'chart-block');

            if (result.errors.length > 0) {
              message += '\n' + result.errors.join('\n');

              if (result.totalErrorCount > MAX_ERRORS) {
                message += sprintf(__('\n...and %d more error(s)', 'chart-block'), result.totalErrorCount - MAX_ERRORS);
              }
            }

            setValidationMessage({
              type: 'error',
              message,
            });
            setTimeout(() => setValidationMessage(null), 15000);
            return;
          }

          setAttributes({
            ...attributes,
            scatterData: result.data,
          });

          // Show success message with warning if any rows were skipped
          let msg = sprintf(__('✅ CSV file loaded successfully\n %d valid rows have been imported\n', 'chart-block'), result.successCount); //%d → number inject korbe

          if (result.skippedCount > 0) {
            const skippedPart = result.errors.slice(0, 3).join('\n');

            msg += sprintf(__('⚠️ %d rows were skipped.\n%s', 'chart-block'), result.skippedCount, skippedPart);
            if (result.errors.length > 3) {
              msg += sprintf(__('\n...and %d more error(s)', 'chart-block'), result.errors.length - 3);
            }
          }

          setValidationMessage({
            type: result.skippedCount > 0 ? 'warning' : 'success',
            message: msg,
          });
          const delay = result.skippedCount > 0 ? 33000 : 4000;
          setTimeout(() => setValidationMessage(null), delay);
        } else {
          setValidationMessage({
            type: 'error',
            message: __(`❌ Upload CSV or JSON files only`),
          });
          setTimeout(() => setValidationMessage(null), 4000);
        }
      } catch (err) {
        setValidationMessage({
          type: 'error',
          message: __(`❌ Missing data in file:\nExample column: name, color, x, y, size, label, singleColor \nProduct A, #3b82f6,23, 45, 1.5, iPhone, red `),
        });
        setTimeout(() => {
          setValidationMessage(null);
        }, 7000);
      }
    };

    reader.readAsText(file);
    e.target.value = '';
  };
 
  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Scatter Chart Header', 'chart-block')} initialOpen={false}>
        <PanelRow>
          <Label className="">{__('Width(%) :', 'chart-block')}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={options?.multiChartWidth[device]}
          min={0}
          max={100}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'multiChartWidth', device),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />
        <PanelRow>
          <Label className="">{__('Height(Px) :', 'chart-block')}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={options?.multChartHeight[device]}
          min={300}
          max={2000}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'multChartHeight', device),
            })
          }
          __next40pxDefaultSize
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
        <Notice status="info" isIcon={true}>
          {__('Y Axis Label, X Axis Label, Legend Show/Hide, Show Download Button are available in Premium Version.', 'chart-block')}
        </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Scatter Chart Settings', 'chart-block')} initialOpen={false}>
        <SelectControl
          label={__('Point Style :', 'chart-block')}
          value={options?.pointStyle}
          options={scatterPointStyle}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'pointStyle'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        {options?.pointStyle && options?.bubbleMode === false && (
          <RangeControl
            label={__('Point Size :', 'chart-block')}
            value={options?.pointSize}
            min={3}
            max={10}
            onChange={(val) =>
              setAttributes({
                options: updateData(options, val, 'pointSize'),
              })
            }
            __next40pxDefaultSize
          />
        )}
        {/* <Spacer marginTop={4} marginBottom={4} />
        <ToggleControl
          label={__('Grid Line(Y)', 'chart-block')}
          checked={options?.showGridY}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'showGridY'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />

        <ToggleControl
          label={__('Grid Line(x)', 'chart-block')}
          checked={options?.showGridX}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'showGridX'),
            })
          }
          __nextHasNoMarginBottom
        />

        <Spacer marginTop={4} marginBottom={4} />

        <ToggleControl
          label={__('Show Line ', 'chart-block')}
          checked={options?.showLines}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'showLines'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />

        {options?.showLines && (
          <ToggleControl
            label={__(options?.lineShow ? 'Multi Line' : 'Single Line', 'chart-block')}
            checked={options?.lineShow}
            onChange={(val) =>
              setAttributes({
                options: updateData(options, val, 'lineShow'),
              })
            }
            __nextHasNoMarginBottom
          />
        )}
        <Spacer marginTop={4} marginBottom={4} />

        {options?.lineShow === false && (
          <ColorControl
            className="mt20"
            label={__('Color :', 'chart-block')}
            value={options?.singleLinecolor}
            onChange={(vl) =>
              setAttributes({
                options: updateData(options, vl, 'singleLinecolor'),
              })
            }
          />
        )}
        <Spacer marginTop={4} marginBottom={4} />
        {options?.showLines && (
          <RangeControl
            label={__('Line Width : ', 'chart-block')}
            value={options?.lineWidth}
            min={1}
            max={10}
            onChange={(val) =>
              setAttributes({
                options: updateData(options, val, 'lineWidth'),
              })
            }
            __next40pxDefaultSize
          />
        )}

        <Spacer marginTop={4} marginBottom={4} /> */}

        {/* ata Impilimeted kora ace chyle on korbo ami off kore rekeci  */}
        {/* <SelectControl
          className="help"
          label={__("X-Axis Type :", "chart")}
          value={options?.xAxisType}
          options={scatterValueFormat}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, "xAxisType"),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />

      <SelectControl
          className="help"
          label={__("y-Axis Type :", "chart")}
          value={options?.yAxisType}
          options={scatterValueFormat}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, "yAxisType"),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
      <Spacer marginTop={4} marginBottom={4} /> */}
      <Spacer marginTop={4} marginBottom={4} />
      <Notice status="info" isIcon={true}>
        {__('Show Line, Grid Line (Y), Grid Line(x) are available in Premium Version.', 'chart-block')}
      </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Single Chart Data', 'chart-block')} initialOpen={false}>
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
          <Notice status="info">You can edit the sample file and re upload above.</Notice>
        </div>

        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="scatterData"
          newItem={{
            name: 'New Product',
            color: '#2412e8',
            // data: [{ x: 50, y: 80, size: 3.4, label: "MacBook" }],
            // color:`#${Math.floor(Math.random() * 16777215).toString(16)}`,
            data: [
              {
                x: Math.floor(Math.random() * 60),
                y: Math.floor(Math.random() * 60),
                size: 3.4,
                label: 'MacBook',
                color: 'red',
              },
              {
                x: Math.floor(Math.random() * 60),
                y: Math.floor(Math.random() * 60),
                size: 3.4,
                label: 'iPhone',
                color: 'green',
              },
            ],
          }}
          ItemSettings={Panelitems}
          activeIndex={activeIndex}
          itemLabel="Scatter"
          design="sortable"
        />
      </PanelBody>
    </>
  );
};

export default ScatterGeneral;
