import { __ } from '@wordpress/i18n';
import { PanelBody, TextControl, ToggleControl, RangeControl, PanelRow, SelectControl, __experimentalSpacer as Spacer, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { updateData } from '../../../../../utils/functions';
import { Device, ItemsPanel, Label, ColorControl, Notice } from '../../../../../../src/utils/bplComponents';
import { perUnit, pxUnit, remUnit, vhUnit, vwUnit } from '../../../../../../../bpl-tools/utils/options';
import CandlestickPanelItems from '../../../../Panelitems/CandlestickPanelItems';
import FileUploadUtility from '../../../../Common/FileUploadUtility';
import { themeNineJSON } from '../../../../../utils/validation/themeNineJSON';
import { validateThemeNineCSV } from '../../../../../utils/validation/validateThemeNineCSV';
import DownloadButton from '../../../../../utils/download/DownloadButton';

const CandlestickChartGeneral = ({ attributes, setAttributes, device, activeIndex }) => {
  const { options, candlestickData, themeStyle } = attributes;

  // A tablet or mobile size set here is meant for visitors too: from then on the page uses the size of each screen.
  // (Charts saved earlier stay at their desktop size until then, see CandlestickChart.js.)
  const updateSize = (val, key) => {
    const sized = updateData(options, val !== undefined ? val : '', key, device);
    return device && 'desktop' !== device ? updateData(sized, true, 'candlestickResponsive') : sized;
  };


  const handleDataUpdate = (data) => {
    setAttributes({ ...attributes, candlestickData: data });
  };

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Candlestick Chart Settings', 'chart-block')} initialOpen={false}>
        <SelectControl
          label={__('Chart Type', 'chart-block')}
          value={options?.candlestickChartType || 'candlestick'}
          options={[
            { label: __('Candlestick', 'chart-block'), value: 'candlestick' },
            { label: __('Hollow', 'chart-block'), value: 'hollow' },
            { label: __('OHLC', 'chart-block'), value: 'ohlc' },
            { label: __('Heikin-Ashi', 'chart-block'), value: 'heikinashi' },
            { label: __('HLC', 'chart-block'), value: 'hlc' },
            { label: __('Line', 'chart-block'), value: 'line' },
            { label: __('Area', 'chart-block'), value: 'area' },
          ]}
          onChange={(value) =>
            setAttributes({
              options: updateData(options, value, 'candlestickChartType'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        {/* Title Name Control */}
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
        {/* Title Show/Hide Control */}
        <ToggleControl
          label={__('Title Show/Hide', 'chart-block')}
          checked={options?.groupChartTitleShow !== false}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'groupChartTitleShow'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        {/* Sub Title Name Control */}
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
        {/* Sub Title Show/Hide Control */}
        <ToggleControl
          label={__('Sub Title Show/Hide', 'chart-block')}
          checked={options?.groupSubTitleShow !== false}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'groupSubTitleShow'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        {/* Show Axis Labels Control */}
        <ToggleControl
          label={__('Show Axis Labels', 'chart-block')}
          checked={options?.chartLabelShow !== false}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'chartLabelShow'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        {/* Up Candle Color Control */}
        <ColorControl
          label={__('Up Candle Color :', 'chart-block')}
          value={options?.upColor || '#16a34a'}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'upColor'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        {/* Down Candle Color Control */}
        <ColorControl
          label={__('Down Candle Color :', 'chart-block')}
          value={options?.downColor || '#dc2626'}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'downColor'),
            })
          }
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <hr className="bPlHr" />
        <Spacer marginTop={4} marginBottom={4} />
        <PanelRow>
          <Label className="">{__('Width (%):', 'chart-block')}</Label>
          <Device />
        </PanelRow>
        <UnitControl
          value={options?.candlestickChartWidth?.[device]}
          units={[perUnit(), pxUnit(), vhUnit(), remUnit(), vwUnit()]}
          onChange={(val) => {
            setAttributes({
              options: updateSize(val, 'candlestickChartWidth'),
            });
          }}
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />

        <PanelRow>
          <Label className="">{__('Height (Px):', 'chart-block')}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={
            options?.candlestickChartHeight?.[device] !== '' && options?.candlestickChartHeight?.[device] !== undefined
              ? Number(options?.candlestickChartHeight?.[device])
              : device === 'mobile'
              ? 300
              : device === 'tablet'
              ? 400
              : 500
          }
          onChange={(val) => {
            setAttributes({
              options: updateSize(val, 'candlestickChartHeight'),
            });
          }}
          min={200}
          max={1200}
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Notice status="premium" isIcon={false}>
          {__('Stats and Grids Show/Hide, Currency Symbol, Front-end Download Button are available in Premium Version.', 'chart-block')}
        </Notice>
      </PanelBody>

      <PanelBody className="bPlPanelBody" title={__('Candlestick Chart Data', 'chart-block')} initialOpen={false}>
        <div className="bpbcb-uploadAndDownloadButton">
          {/* Upload */}
          <FileUploadUtility
            onDataUpdate={handleDataUpdate}
            validateJSON={themeNineJSON}
            validateCSV={(text) => validateThemeNineCSV(text)}
            errorExampleMessage={__('❌ Missing data in file:\nExample fields: d, o, h, l, c\n2026-03-01, 150, 155, 148, 152', 'chart-block')}
          />

          {/* Download */}
          <DownloadButton candlestickData={candlestickData} themeStyle={themeStyle} />

          <Notice status="info">{__('You can edit the sample file and re upload above.', 'chart-block')}</Notice>
        </div>
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="candlestickData"
          newItem={{
            d: new Date().toISOString().split('T')[0],
            o: 100,
            h: 110,
            l: 95,
            c: 105,
          }}
          ItemSettings={CandlestickPanelItems}
          activeIndex={activeIndex}
          itemLabel={__('Candle', 'chart-block')}
          design="sortable"
        />
      </PanelBody>
    </>
  );
};

export default CandlestickChartGeneral;
