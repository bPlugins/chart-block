import { __ } from '@wordpress/i18n';
import { PanelBody, SelectControl, TextControl, ToggleControl, __experimentalSpacer as Spacer, PanelRow, RangeControl } from '@wordpress/components';
import { updateData } from '../../../../../utils/functions';
import { Device, ItemsPanel, Label, Notice } from '../../../../../../../bpl-tools/Components';
import Panelitems from '../../../../Panelitems/Panelitems';

import FileUploadUtility from '../../../../Common/FileUploadUtility';
import { themeSevenJSON } from '../../../../../utils/validation/themeSevenJSON';
import { validateThemeSevenCSV } from '../../../../../utils/validation/validateThemeSevenCSV';
import DownloadButton from '../../../../../utils/download/DownloadButton';

const FunnelChartGeneral = ({ attributes, setAttributes, activeIndex, device }) => {
  const { options = {},columnBarData, themeStyle } = attributes;

  const handleDataUpdate = (data) => {
    setAttributes({ ...attributes, columnBarData: data });
  };

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Funnel Chart Settings', 'b-chart')} initialOpen={false}>
        <TextControl
          label={__('Title Name :', 'b-chart')}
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
          label={__('Title Show/Hide', 'b-chart')}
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
        <Spacer marginTop={4} marginBottom={4} />
        <ToggleControl
          label={__('Sub Title Show/Hide', 'b-chart')}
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
          label={__('Funnel Down Text', 'b-chart')}
          value={options?.funnelDownText}
          onChange={(value) =>
            setAttributes({
              options: updateData(options, value, 'funnelDownText'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <PanelRow>
          <Label className="">{__('Width(%) :', 'b-chart')}</Label>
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
          <Label className="">{__('Height(Px) :', 'b-chart')}</Label>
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
        <SelectControl
          label={__('Orientation', 'b-chart')}
          value={options?.funnelOrientation}
          options={[
            { label: 'Vertical', value: 'vertical' },
            { label: 'Horizantal', value: 'horizontal' },
          ]}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'funnelOrientation'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Notice status="premium" isIcon={true}>
          {__('Show Labels, Show Percentages, Funnel Gap, Neck Width(%), Show Download Button are available in Premium Version.', 'b-chart')}
        </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Funnel Chart Stages', 'b-chart')} initialOpen={false}>
        <div className="bpbcb-uploadAndDownloadButton">
          {/* Upload */}
          <FileUploadUtility
            onDataUpdate={handleDataUpdate}
            validateJSON={themeSevenJSON}
            validateCSV={(text) => validateThemeSevenCSV(text)}
            errorExampleMessage={__(`❌ Missing data in file:\nExample fields: label, value, color \nNew Product, 50, #f63b95ff `, 'b-chart')}
          />

          {/* Download */}
          <DownloadButton columnBarData={columnBarData} themeStyle={themeStyle} options={options} />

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
          itemLabel="Stages"
          design="sortable"
        />
      </PanelBody>
    </>
  );
};

export default FunnelChartGeneral;
