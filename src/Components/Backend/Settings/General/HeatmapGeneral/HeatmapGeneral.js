import { PanelBody, __experimentalSpacer as Spacer, __experimentalUnitControl as UnitControl, RangeControl, PanelRow, TextControl, ToggleControl, SelectControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { Device, Label, ItemsPanel,  Notice } from '../../../../../../src/utils/bplComponents';
import { perUnit, pxUnit, remUnit, vhUnit, vwUnit } from '../../../../../../../bpl-tools/utils/options';
import { updateData } from '../../../../../utils/functions';
import Panelitems from '../../../../Panelitems/Panelitems';
import { cellShape } from '../../../../../utils/options';
import FileUploadUtility from '../../../../Common/FileUploadUtility';
import { themeEightJSON } from '../../../../../utils/validation/themeEightJSON';
import { validateThemeEightCSV } from '../../../../../utils/validation/validateThemeEightCSV';
import DownloadButton from '../../../../../utils/download/DownloadButton';

const HeatmapGeneral = ({ attributes, setAttributes, activeIndex, device }) => {
  const { options = {}, columnBarData, themeStyle } = attributes;

  // const updateHeatmapColor = (color, index) => {
  //   let newColors = [...(options?.heatmapColors || ['#3b82f6', '#8EF527', '#ef4444'])];
  //   // Ensure array has at least 3 elements
  //   while (newColors.length < 3) newColors.push('#cccccc');
  //   newColors[index] = color;

  //   setAttributes({
  //     options: updateData(options, newColors, 'heatmapColors'),
  //   });
  // };

  const handleDataUpdate = (data) => {
    // If the imported JSON is an object with columnBarData array (exported format), extract it
    if (data && typeof data === 'object' && !Array.isArray(data) && Array.isArray(data.columnBarData)) {
      setAttributes({ ...attributes, columnBarData: data.columnBarData });
    } else {
      setAttributes({ ...attributes, columnBarData: data });
    }
  };

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Heatmap Chart Settings', 'chart-block')} initialOpen={false}>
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
        <hr className="bPlHr" />
        <SelectControl
          label={__('Cell Shape', 'chart-block')}
          value={options?.cellShape || 'square'}
          options={cellShape}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'cellShape'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />

        <RangeControl
          label={__('Cell Spacing', 'chart-block')}
          value={options?.cellSpacing ?? 2}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'cellSpacing'),
            })
          }
          min={0}
          max={20}
          step={1}
        />


        <hr className="bPlHr" />

        <Spacer marginTop={4} marginBottom={4} />
        <ToggleControl
          label={__('Show X Axis', 'chart-block')}
          checked={options?.showXAxis !== false}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'showXAxis'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ToggleControl
          label={__('Show Y Axis', 'chart-block')}
          checked={options?.showYAxis !== false}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'showYAxis'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ToggleControl
          label={__('Animate Cells', 'chart-block')}
          checked={options?.animation !== false}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'animation'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <PanelRow>
          <Label className="">{__('Width(%) :', 'chart-block')}</Label>
          <Device />
        </PanelRow>
        <UnitControl
          value={options?.heatmapWidth?.[device]}
          units={[perUnit(), pxUnit(), vhUnit(), remUnit(), vwUnit()]}
          onChange={(val) => {
            setAttributes({
              options: updateData(options, val, 'heatmapWidth', device),
            });
          }}
          min={0}
        />

        <Spacer marginTop={4} marginBottom={4} />
        <RangeControl
          label={__('Height(Px) :', 'chart-block')}
          value={parseInt(options?.heatmapHeight?.[device]) || (device === 'mobile' ? 320 : device === 'tablet' ? 450 : 600)}
          onChange={(val) => {
            setAttributes({
              options: updateData(options, val, 'heatmapHeight', device),
            });
          }}
          min={300}
          max={1200}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Notice status="premium" isIcon={false}>
          {__('Values and Legend Show/Hide, Value Format, Color Scale, Front-end Download Button are available in Premium Version.', 'chart-block')}
        </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Heatmap Data', 'chart-block')} initialOpen={false}>
        <div className="bpbcb-uploadAndDownloadButton">
          {/* Upload */}
          <FileUploadUtility
            onDataUpdate={handleDataUpdate}
            validateJSON={themeEightJSON}
            validateCSV={(text) => validateThemeEightCSV(text)}
            errorExampleMessage={__('❌ Missing data in file:\nExample fields: label, group, value\nMon, Jan, 12', 'chart-block')}
          />

          {/* Download */}
          <DownloadButton columnBarData={columnBarData} themeStyle={themeStyle} options={options} />
          <Notice status="info">{__('You can edit the sample file and re upload above.', 'chart-block')}</Notice>
        </div>
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="columnBarData"
          newItem={{ label: 'new', group: 'group', value: 20 }}
          ItemSettings={Panelitems}
          activeIndex={activeIndex}
          itemLabel={__('Cells', 'chart-block')}
          design="sortable"
        />
      </PanelBody>
    </>
  );
};

export default HeatmapGeneral;
