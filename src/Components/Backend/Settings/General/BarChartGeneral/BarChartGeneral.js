import { __ } from '@wordpress/i18n';
import { PanelBody, SelectControl, ToggleControl, __experimentalSpacer as Spacer, __experimentalUnitControl as UnitControl, RangeControl, TextControl, PanelRow } from '@wordpress/components';
import { barChartOptions, barChartType } from '../../../../../utils/options';
import Panelitems from '../../../../Panelitems/Panelitems';
import { updateData } from '../../../../../utils/functions';
import { Device, ItemsPanel, Label, Notice } from '../../../../../../src/utils/bplComponents';
import { perUnit, pxUnit, remUnit, vhUnit, vwUnit } from '../../../../../../../bpl-tools/utils/options';
import FileUploadUtility from '../../../../Common/FileUploadUtility';
import { themeSevenJSON } from '../../../../../utils/validation/themeSevenJSON';
import { validateThemeSevenCSV } from '../../../../../utils/validation/validateThemeSevenCSV';
import DownloadButton from '../../../../../utils/download/DownloadButton';

const BarChartGeneral = ({ attributes, setAttributes, activeIndex, device }) => {
  const { options, columnBarData, themeStyle } = attributes;


  const handleDataUpdate = (data) => {
    setAttributes({ ...attributes, columnBarData: data });
  };

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Bar Chart Type', 'chart-block')} initialOpen={false}>
        <SelectControl
          className="help"
          value={options?.chartType}
          options={barChartType}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'chartType'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        {options?.chartType === 'column' && options?.orientation === 'vertical' && (
          <>
            <Spacer marginTop={4} marginBottom={4} />
            <PanelRow>
              <Label className="">{__('Width :', 'chart-block')}</Label>
              <Device />
            </PanelRow>
            <UnitControl
              value={options?.barChartWidth?.[device]}
              min={0}
              units={[perUnit(), pxUnit(), vhUnit(), remUnit(), vwUnit()]}
              onChange={(val) =>
                setAttributes({
                  options: updateData(options, val, 'barChartWidth', device),
                })
              }
            />
            <Spacer marginTop={4} marginBottom={4} />
            <PanelRow>
              <Label className="">{__('Height(Px) :', 'chart-block')}</Label>
              <Device />
            </PanelRow>
            <RangeControl
              value={options?.barChartHeight?.[device]}
              min={200}
              max={1400}
              onChange={(val) =>
                setAttributes({
                  options: updateData(options, val, 'barChartHeight', device),
                })
              }
              __next40pxDefaultSize
            />
          </>
        )}
      </PanelBody>

      {options?.chartType === 'column' && (
        <>
          <PanelBody className="bPlPanelBody" title={__('Bar Chart Settings', 'chart-block')} initialOpen={false}>
            <SelectControl
              label={__('Choose Orientation', 'chart-block')}
              className="help"
              value={options?.orientation}
              options={barChartOptions}
              onChange={(val) =>
                setAttributes({
                  options: updateData(options, val, 'orientation'),
                })
              }
              __next40pxDefaultSize
              __nextHasNoMarginBottom
            />
            <Spacer marginTop={4} marginBottom={4} />

            <ToggleControl
              label={__('Chart Title Show/Hide', 'chart-block')}
              checked={options?.chartTitleShow}
              onChange={(val) =>
                setAttributes({
                  options: updateData(options, val, 'chartTitleShow'),
                })
              }
              __nextHasNoMarginBottom
            />
            <Spacer marginTop={4} marginBottom={4} />

            <TextControl
              label={__('Chart Title :', 'chart-block')}
              value={options?.chartTitle}
              onChange={(val) =>
                setAttributes({
                  options: updateData(options, val, 'chartTitle'),
                })
              }
              __next40pxDefaultSize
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
            <ToggleControl
              label={__('Axios Show/Hide', 'chart-block')}
              checked={options?.chartLabelShow}
              onChange={(val) =>
                setAttributes({
                  options: updateData(options, val, 'chartLabelShow'),
                })
              }
              __nextHasNoMarginBottom
            />
            <Spacer marginTop={4} marginBottom={4} />
            <TextControl
              label={options?.orientation === 'vertical' ? __('X Axis Label :', 'chart-block') : __('Y Axis Label :', 'chart-block')}
              value={options?.xAxisLabel}
              onChange={(val) =>
                setAttributes({
                  options: updateData(options, val, 'xAxisLabel'),
                })
              }
              __next40pxDefaultSize
              __nextHasNoMarginBottom
            />
            <Spacer marginTop={4} marginBottom={4} />
            <TextControl
              label={options?.orientation === 'vertical' ? __('Y Axis Label :', 'chart-block') : __('X Axis Label :', 'chart-block')}
              value={options?.yAxisLabel}
              onChange={(val) =>
                setAttributes({
                  options: updateData(options, val, 'yAxisLabel'),
                })
              }
              __next40pxDefaultSize
              __nextHasNoMarginBottom
            />
            <Spacer marginTop={4} marginBottom={4} />
            <Notice status="premium" isIcon={false}>
              {__('Value Show/Hide, Value Format, Grid Show/Hide, Legend Show/Hide, Front-end Download Button are available in Premium Version.', 'chart-block')}
            </Notice>
          </PanelBody>

          <PanelBody className="bPlPanelBody" title={__('Bar Chart Data', 'chart-block')} initialOpen={false}>
            <div className="bpbcb-uploadAndDownloadButton">
              {/* Upload */}
              <FileUploadUtility
                onDataUpdate={handleDataUpdate}
                validateJSON={themeSevenJSON}
                validateCSV={(text) => validateThemeSevenCSV(text)}
                errorExampleMessage={__('❌ Missing data in file:\nExample fields: label, value, color \nNew Product, 50, #f63b95ff ', 'chart-block')}
              />
              {/* Download */}
              <DownloadButton
                columnBarData={columnBarData}
                themeStyle={themeStyle}
                options={options}
                //error ta jeno na de just tarjonno na dileo pblm nai
                categories={[]}
                series={[]}
                dataPoints={[]}
              />
              <Notice status="info">{__('You can edit the sample file and re upload above.', 'chart-block')}</Notice>
            </div>

            <ItemsPanel
              {...{ attributes, setAttributes }}
              arrKey="columnBarData"
              newItem={{
                label: 'New Product ',
                value: 50,
                color: '#f63b95ff',
              }}
              ItemSettings={Panelitems}
              activeIndex={activeIndex}
              itemLabel={__('Bar', 'chart-block')}
              design="sortable"
            />
          </PanelBody>
        </>
      )}
    </>
  );
};

export default BarChartGeneral;
