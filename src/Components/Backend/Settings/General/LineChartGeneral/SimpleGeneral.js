import { PanelBody, PanelRow, RangeControl, SelectControl, __experimentalSpacer as Spacer } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { Device, ItemsPanel, Label, Notice } from '../../../../../../src/utils/bplComponents';
import Panelitems from '../../../../Panelitems/Panelitems';
import { updateData } from '../../../../../utils/functions';
import { lineChartStyle } from '../../../../../utils/options';
import DownloadButton from '../../../../../utils/download/DownloadButton';
import FileUploadUtility from '../../../../Common/FileUploadUtility';
import { themeSevenJSON } from '../../../../../utils/validation/themeSevenJSON';
import { validateThemeSevenCSV } from '../../../../../utils/validation/validateThemeSevenCSV';

const SimpleGeneral = ({ attributes, setAttributes, activeIndex, device }) => {
  const { options = {}, columnBarData=[], themeStyle } = attributes;
  const handleDataUpdate = (data) => {
    setAttributes({ ...attributes, columnBarData: data });
  };


  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Simple Chart Settings', 'chart-block')} initialOpen={false}>
        <PanelRow>
          <Label className="">{__('Width(%) :', 'chart-block')}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={options?.multiChartWidth?.[device]}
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
          value={options?.multChartHeight?.[device]}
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
        <SelectControl
          label={__('Line Style :', 'chart-block')}
          value={options?.lineChartStyle}
          options={lineChartStyle}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'lineChartStyle'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <RangeControl
          label={__('Line Width :', 'chart-block')}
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
        <Spacer marginTop={4} marginBottom={4} />
        <Notice status="premium" isIcon={false}>
          {__('Line Color, Curve Type, Point Style, Point Size, Fill Area are available in Premium Version.', 'chart-block')}
        </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Single Chart Data', 'chart-block')} initialOpen={false}>
        <FileUploadUtility
          onDataUpdate={handleDataUpdate}
          validateJSON={themeSevenJSON}
          validateCSV={(text) => validateThemeSevenCSV(text)}
          errorExampleMessage={__('❌ Missing data in file:\nExample fields: label, value, color \nNew Product, 50, #f63b95ff ', 'chart-block')}
        />

        <DownloadButton columnBarData={columnBarData} themeStyle={themeStyle} options={options} />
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
  );
};

export default SimpleGeneral;
