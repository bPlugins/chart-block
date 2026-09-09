import { __ } from '@wordpress/i18n';
import { PanelBody, SelectControl } from '@wordpress/components';
import { themeOptions } from '../../../../utils/options';
import { updateStyle } from '../../../../utils/functions';
import { allStyles } from '../../../../utils/themeStyle';
import { Notice } from '../../../../../src/utils/bplComponents';
// import { allStyles } from '../../../../utils/style';
// import { updateStyle } from '../../../../utils/functions';
// import BarChartGeneral from './BarChartGeneral/BarChartGeneral';
// import { themeOptions } from '../../../../utils/options';
// import PieChartGeneral from './PieChartGeneral/PieChartGeneral';
import BarChartGeneral from './BarChartGeneral/BarChartGeneral';
import GroupChartGeneral from './BarChartGeneral/GroupChartGeneral';
import StackChartGeneral from './BarChartGeneral/StackChartGeneral';
import ChartGeneral from './chartJSGeneral/ChartGeneral';
import PieChartGeneral from './PieChartGeneral/PieChartGeneral';
import MultGeneral from './LineChartGeneral/MultGeneral';
import SimpleGeneral from './LineChartGeneral/SimpleGeneral';
import ScatterGeneral from './ScatterChartGeneral/ScatterGeneral';
import RadarChartGeneral from './RaderChartGeneral/RadarChartGeneral';
import GaugeGeneral from './GaugeChartGeneral/GaugeGeneral';
import FunnelChartGeneral from './FunnelChartGeneral/FunnelChartGeneral';
import HeatmapGeneral from './HeatmapGeneral/HeatmapGeneral';
import CandlestickChartGeneral from './CandlestickChartGeneral/CandlestickChartGeneral';
import AdvertiseCard from '../../../../../../bpl-tools/ProControls/AdvertiseCard';

const General = ({ attributes, setAttributes, device, activeIndex }) => {
  const { themeStyle, options} = attributes;
  return (
    <>
    <PanelBody className="bPlPanelBody" title={__('Live Data Hub', 'chart-block')} initialOpen={true}>
      <AdvertiseCard planLink="/wp-admin/edit.php?post_type=chart_block&page=block-dashboard#/pricing" />

    </PanelBody>
      <PanelBody className="bPlPanelBody" title={__('Chart Type', 'chart-block')} initialOpen={false}>
        <SelectControl
          className="help"
          value={themeStyle}
          options={themeOptions}
          onChange={(newStyle) => updateStyle(newStyle, attributes, setAttributes, allStyles)}
          __next40pxDefaultSize
          __nextHasNoMarginBottom
        />

        <Notice status="warning">
          {__(
            'If you change a style/text and save it, then switch to another style, and then switch back to that style, you may temporarily revert to the default style/text state. However, these saved changes are not lost and will be restored when the page is reloaded.',
            'chart-block'
          )}
        </Notice>
      </PanelBody>

      {themeStyle === 'themeOne' && <BarChartGeneral {...{ attributes, setAttributes, activeIndex, device }} />}

      {themeStyle === 'themeOne' && options?.chartType === 'grouped' && <GroupChartGeneral {...{ attributes, setAttributes, activeIndex, device }} />}

      {themeStyle === 'themeOne' && options?.chartType === 'stacked' && <StackChartGeneral {...{ attributes, setAttributes, activeIndex, device }} />}

      {themeStyle === 'themeTwo' && <PieChartGeneral {...{ attributes, setAttributes, activeIndex, device }} />}
      {themeStyle === 'themeThree' && (
        <>
          {options?.lineChartType === 'multi' ? (
            <MultGeneral
              {...{
                attributes,
                setAttributes,
                activeIndex,
                device,
              }}
            />
          ) : (
            <SimpleGeneral
              {...{
                attributes,
                setAttributes,
                activeIndex,
                device,
              }}
            />
          )}
        </>
      )}
      {themeStyle === 'themeFour' && <ScatterGeneral {...{ attributes, setAttributes, activeIndex, device }} />}
      {themeStyle === 'themeFive' && <RadarChartGeneral {...{ attributes, setAttributes, activeIndex, device }} />}
      {themeStyle === 'themeSix' && <GaugeGeneral {...{ attributes, setAttributes, activeIndex, device }} />}
      {themeStyle === 'themeSeven' && <FunnelChartGeneral {...{ attributes, setAttributes, activeIndex, device }} />}
      {themeStyle === 'themeEight' && <HeatmapGeneral {...{ attributes, setAttributes, activeIndex, device }} />}
      {themeStyle === 'themeNine' && <CandlestickChartGeneral {...{ attributes, setAttributes, activeIndex, device }} />}

      {themeStyle === 'themeTen' && <ChartGeneral attributes={attributes} setAttributes={setAttributes} activeIndex={activeIndex} device={device} />}
    </>
  );
};

export default General;
