import { __ } from '@wordpress/i18n';
import { TextControl, __experimentalNumberControl as NumberControl, __experimentalSpacer as Spacer } from '@wordpress/components';
import { updateData } from '../../utils/functions';



const CandlestickPanelItems = ({ attributes, setAttributes, arrKey, index }) => {
  const candlestickData = attributes[arrKey];

  return (
    <>
      <TextControl
        label={__('Date :', 'chart-block')}
        placeholder="e.g. 2027-03-02 or 03/02/2027"
        value={candlestickData?.[index]?.d || ''}
        onChange={(vl) =>
          setAttributes({
            [arrKey]: updateData(candlestickData, vl, index, 'd'),
          })
        }
        __next40pxDefaultSize
        __nextHasNoMarginBottom
      />
      <Spacer marginTop={4} marginBottom={4} />

      {/* Open Control */}
      <NumberControl
        label={__('Open :', 'chart-block')}
        value={candlestickData?.[index]?.o}
        onChange={(vl) =>
          setAttributes({
            [arrKey]: updateData(candlestickData, Number(vl), index, 'o'),
          })
        }
        __next40pxDefaultSize
      />

      <Spacer marginTop={4} marginBottom={4} />

      {/* High Control */}
      <NumberControl
        label={__('High :', 'chart-block')}
        value={candlestickData?.[index]?.h}
        onChange={(vl) =>
          setAttributes({
            [arrKey]: updateData(candlestickData, Number(vl), index, 'h'),
          })
        }
        __next40pxDefaultSize
      />
      <Spacer marginTop={4} marginBottom={4} />

      {/* Low Control */}
      <NumberControl
        label={__('Low :', 'chart-block')}
        value={candlestickData?.[index]?.l}
        onChange={(vl) =>
          setAttributes({
            [arrKey]: updateData(candlestickData, Number(vl), index, 'l'),
          })
        }
        __next40pxDefaultSize
      />
      <Spacer marginTop={4} marginBottom={4} />
      
      {/* Close Control */}
      <NumberControl
        label={__('Close :', 'chart-block')}
        value={candlestickData?.[index]?.c}
        onChange={(vl) =>
          setAttributes({
            [arrKey]: updateData(candlestickData, Number(vl), index, 'c'),
          })
        }
        __next40pxDefaultSize
      />
      <Spacer marginTop={4} marginBottom={4} />
    </>
  );
};

export default CandlestickPanelItems;
