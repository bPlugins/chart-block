import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, __experimentalSpacer as Spacer, TextControl, ToggleControl } from '@wordpress/components';
import { Device, Label, Notice } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../../utils/functions';

import CommonData from '../CommonData/CommonData';

const StackChartGeneral = ({ attributes, setAttributes, device }) => {
  const { options = {} } = attributes;

  return (
    <>
      <CommonData {...{ attributes, setAttributes, device }} />
      <PanelBody className="bPlPanelBody" title={__('Stack Chart Settings', 'b-chart')} initialOpen={false}>
        <PanelRow>
          <Label className="">{__('Width(%) :', 'b-chart')}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={options?.groupChartWidth[device]}
          min={0}
          max={100}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'groupChartWidth', device),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />
        <PanelRow>
          <Label className="">{__('Height(Px) :', 'b-chart')}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={options?.groupChartHeight[device]}
          min={0}
          max={2000}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'groupChartHeight', device),
            })
          }
          __next40pxDefaultSize
        />
        <Spacer marginTop={4} marginBottom={4} />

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
          label="Title Show/Hide"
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
          label="Sub Title Show/Hide"
          checked={options?.groupSubTitleShow}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'groupSubTitleShow'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Notice status="premium" isIcon={true}>
          {__('Stack Space Show/Hide, Value Show/Hide, Value Format, Grid Show/Hide, Legend Show/Hide, Show Download Button are available in Premium Version.', 'b-chart')}
        </Notice>
        <Spacer marginTop={4} marginBottom={4} />
      </PanelBody>
    </>
  );
};

export default StackChartGeneral;
