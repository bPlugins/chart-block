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
import { Device, ItemsPanel, Label, Notice } from '../../../../../../../bpl-tools/Components';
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
      <PanelBody className="bPlPanelBody" title={__('Pie Chart Header', 'b-chart')} initialOpen={false}>
        <ToggleControl
          label={__('Chart Title Show/Hide', 'b-chart')}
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
          label={__('Chart Title :', 'b-chart')}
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
          label="Sub Title Show/Hide"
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
          label={__('Sub Title Name :', 'b-chart')}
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

      <PanelBody className="bPlPanelBody" title={__('Pie Chart Settings', 'b-chart')} initialOpen={false}>
        <RangeControl
          label={__('Size', 'b-chart')}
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
          <Label className="">{__('Width :', 'b-chart')}</Label>
          <Device />
        </PanelRow>
        <UnitControl
          value={options?.pieWidth[device]}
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
            label={__('Start Angle :', 'b-chart')}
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
          label={__('Border Spacing :', 'b-chart')}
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
          label={__('Label Position :', 'b-chart')}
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
        <Label className="">{__('Segments Separate :', 'b-chart')}</Label>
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
            label={__('Distance :', 'b-chart')}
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
        <Notice status="premium" isIcon={true}>
          {__('Legend Show/Hide, Value Format, Semi Circle Mode, Legend Show/Hide, Donut Mode Show/Hide Show Download Button are available in Premium Version.', 'b-chart')}
        </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Pie Chart Data', 'image-viewer')} initialOpen={false}>
        <div className="bpbcb-uploadAndDownloadButton">
          {/* Upload */}
          <FileUploadUtility
            onDataUpdate={handleDataUpdate}
            validateJSON={themeSevenJSON}
            validateCSV={(text) => validateThemeSevenCSV(text)}
            errorExampleMessage={__(`❌ Missing data in file:\nExample fields: label, value, color \nNew Product, 50, #f63b95ff `, 'b-chart')}
          />
          {/* Download */}
          <DownloadButton columnBarData={columnBarData} themeStyle={themeStyle} />

          <Notice status="info">You can edit the sample file and re upload above.</Notice>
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
          itemLabel="Pie"
          design="sortable"
        />
      </PanelBody>
    </>
  );
};

export default PieChartGeneral;
