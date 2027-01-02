import { __ } from '@wordpress/i18n';
import {
  CheckboxControl,
  PanelBody,
  PanelRow,
  RangeControl,
  SelectControl,
  __experimentalSpacer as Spacer,
  TextControl,
  ToggleControl,
  __experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import { updateData } from '../../../../../utils/functions';
import { Device, ItemsPanel, Label, Notice } from '../../../../../../src/utils/bplComponents';
import { perUnit, pxUnit, remUnit, vhUnit, vwUnit } from '../../../../../../../bpl-tools/utils/options';
import { pieChartValueFormat } from '../../../../../utils/options';
import Panelitems from '../../../../Panelitems/Panelitems';
import FileUploadUtility from '../../../../Common/FileUploadUtility';
import { themeSevenJSON } from '../../../../../utils/validation/themeSevenJSON';
import { validateThemeSevenCSV } from '../../../../../utils/validation/validateThemeSevenCSV';
import DownloadButton from '../../../../../utils/download/DownloadButton';

const PieChartGeneral = ({ attributes, setAttributes, activeIndex, device }) => {
  const { options = {}, columnBarData = [], themeStyle } = attributes;

  const handleDataUpdate = (data) => {
    setAttributes({ ...attributes, columnBarData: data });
  };

  // const totalItems = columnBarData?.length || 0;

  // const showLabelToggle = options?.labelPosition === 'outside' || (options?.labelPosition === 'inside' && totalItems <= 5);

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Pie Chart Header', 'chart-block')} initialOpen={false}>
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
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Pie Chart Settings', 'chart-block')} initialOpen={false}>
        <RangeControl
          label={__('Size', 'chart-block')}
          value={options?.pieChartSize}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'pieChartSize'),
            })
          }
          min={200}
          max={600}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <PanelRow>
          <Label className="">{__('Width :', 'chart-block')}</Label>
          <Device />
        </PanelRow>
        <UnitControl
          value={options?.pieWidth?.[device]}
          min={0}
          units={[perUnit(), pxUnit(), vhUnit(), remUnit(), vwUnit()]}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'pieWidth', device),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />
        {!options?.isSemiCircle && (
          <RangeControl
            label={__('Start Angle :', 'chart-block')}
            value={options?.startAngle}
            onChange={(val) =>
              setAttributes({
                options: updateData(options, val, 'startAngle'),
              })
            }
            min={0}
            max={360}
          />
        )}
        <Spacer marginTop={4} marginBottom={4} />
        <RangeControl
          label={__('Border Spacing :', 'chart-block')}
          value={options?.borderSpacing}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'borderSpacing'),
            })
          }
          min={0}
          max={10}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <SelectControl
          className="help"
          label={__('Label Position :', 'chart-block')}
          value={options?.labelPosition}
          options={pieChartValueFormat}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'labelPosition'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Label className="">{__('Segments Separate :', 'chart-block')}</Label>
        <Spacer marginTop={4} marginBottom={4} />
        {columnBarData?.map((item, index) => (
          <CheckboxControl
            key={index}
            label={item.label}
            checked={options?.explodedSegments?.includes(index)}
            onChange={(checked) => {
              const current = options?.explodedSegments || [];
              const updated = checked ? [...current, index] : current.filter((i) => i !== index);

              setAttributes({
                options: updateData(options, updated, 'explodedSegments'),
              });
            }}
            __nextHasNoMarginBottom
          />
        ))}
        <Spacer marginTop={4} marginBottom={4} />
        {options?.explodedSegments?.length > 0 && (
          <RangeControl
            label={__('Distance :', 'chart-block')}
            value={options?.explodeDistance}
            onChange={(val) =>
              setAttributes({
                options: updateData(options, val, 'explodeDistance'),
              })
            }
            min={0}
            max={50}
          />
        )}
        <Spacer marginTop={4} marginBottom={4} />
        <Notice status="premium" isIcon={false}>
          {__('Legend Show/Hide, Label Show/Hide, Value Format, Semi Circle Mode, Donut Mode Show/Hide, Front-end Download Button are available in Premium Version.', 'chart-block')}
        </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Pie Chart Data', 'chart-block')} initialOpen={false}>
        <div className="bpbcb-uploadAndDownloadButton">
          {/* Upload */}
          <FileUploadUtility
            onDataUpdate={handleDataUpdate}
            validateJSON={themeSevenJSON}
            validateCSV={(text) => validateThemeSevenCSV(text)}
            errorExampleMessage={__('❌ Missing data in file:\nExample fields: label, value, color \nNew Product, 50, #f63b95ff ', 'chart-block')}
          />
          {/* Download */}
          <DownloadButton columnBarData={columnBarData} themeStyle={themeStyle} />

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
          itemLabel={__('Pie', 'chart-block')}
          design="sortable"
        />
      </PanelBody>
    </>
  );
};

export default PieChartGeneral;
