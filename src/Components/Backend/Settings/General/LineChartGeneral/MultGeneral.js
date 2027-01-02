import { PanelBody, PanelRow, RangeControl, SelectControl, __experimentalSpacer as Spacer ,TextControl, ToggleControl} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { Device, Label, Notice } from '../../../../../../src/utils/bplComponents';
import { updateData } from '../../../../../utils/functions';
import { curveType,lineChartStyle, lineChartType} from '../../../../../utils/options';
import CommonData from '../CommonData/CommonData';
import { useEffect } from 'react';

const MultGeneral = ({ attributes, setAttributes, activeIndex, device }) => {
  const { options = {} } = attributes;

  // Filter options
  // const fillAreaOptions = useMemo(() => {
  //   if (options?.curveType === 'smooth') {
  //     return fillAreaType.filter((opt) => opt.value !== 'between');
  //   }
  //   return fillAreaType;
  // }, [options?.curveType]);

  // Force reset Invalid value
  useEffect(() => {
    if (options?.curveType === 'smooth' && options?.fillArea === 'between') {
      setAttributes({
        options: updateData(options, 'none', 'fillArea'),
      });
    }
  }, [options?.curveType, options?.fillArea]);

  // const safeFillArea = fillAreaOptions.some((opt) => opt.value === options?.fillArea) ? options?.fillArea : 'none';

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Line Chart Type', 'chart-block')} initialOpen={false}>
        <SelectControl
          className="help"
          value={options?.lineChartType}
          options={lineChartType}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'lineChartType'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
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

        <Notice status="premium" isIcon={false}>
          {__('Legend Show/Hide, Front-end Download Button are available in Premium Version.', 'chart-block')}
        </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Mult Chart Settings', 'chart-block')} initialOpen={false}>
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
        <SelectControl
          label={__('Curve Type :', 'chart-block')}
          value={options?.curveType}
          options={curveType}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'curveType'),
            })
          }
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        {options?.curveType === 'smooth' && (
          <>
            <RangeControl
              label={__('Tension :', 'chart-block')}
              value={options?.tension}
              min={0}
              max={1}
              step={0.1}
              onChange={(val) =>
                setAttributes({
                  options: updateData(options, val, 'tension'),
                })
              }
              __next40pxDefaultSize
            />
            <Spacer marginTop={4} marginBottom={4} />
          </>
        )}
        <Spacer marginTop={4} marginBottom={4} />
        <Notice status="premium" isIcon={false}>
          {__('Point Style, Point Size, Fill Area are available in Premium Version.', 'chart-block')}
        </Notice>
      </PanelBody>

      <CommonData {...{ attributes, setAttributes, activeIndex, device }} />
    </>
  );
};

export default MultGeneral;
