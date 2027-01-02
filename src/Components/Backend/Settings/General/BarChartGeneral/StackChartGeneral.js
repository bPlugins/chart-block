import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, __experimentalSpacer as Spacer, TextControl, ToggleControl } from '@wordpress/components';
import { Device, Label, Notice } from '../../../../../../src/utils/bplComponents';
import { updateData } from '../../../../../utils/functions';

import CommonData from '../CommonData/CommonData';

const StackChartGeneral = ({ attributes, setAttributes, device }) => {
  const { options = {} } = attributes;

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Stack Chart Settings', 'chart-block')} initialOpen={false}>
        <PanelRow>
          <Label className="">{__('Width(%) :', 'chart-block')}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={options?.groupChartWidth?.[device]}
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
          <Label className="">{__('Height(Px) :', 'chart-block')}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={options?.groupChartHeight?.[device]}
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
        <ToggleControl
          label={__('Stack Space Show/Hide', 'chart-block')}
          checked={options?.stackBarSpace}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'stackBarSpace'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Notice status="premium" isIcon={false}>
          {__('Value Show/Hide, Value Format, Grid Show/Hide, Legend Show/Hide, Front-end Download Button are available in Premium Version.', 'chart-block')}
        </Notice>
        <Spacer marginTop={4} marginBottom={4} />
      </PanelBody>
      <CommonData {...{ attributes, setAttributes, device }} />
    </>
  );
};

export default StackChartGeneral;
