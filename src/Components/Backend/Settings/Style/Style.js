import BarChartStyle from './BarChartStyle/BarChartStyle';
import GroupChartStyle from './BarChartStyle/GroupChartStyle';
import StackedChartStyle from './BarChartStyle/StackedChartStyle';
import CandlestickChartStyle from './CandlestickChartStyle/CandlestickChartStyle';
import FunnelChartStyle from './FunnelChart/FunnelChartStyle';
import GaugeChartStyle from './GaugeChartStyle/GaugeChartStyle';
import HeatmapChartStyle from './HeatmapChartStyle/HeatmapChartStyle';
import MultiStyle from './LineChartStyle/MultiStyle';
import SimpleStyle from './LineChartStyle/SimpleStyle';
import PieChartStyle from './PieChartStyle/PieChartStyle';
import RaderChartStyle from './RaderChartStyle/RaderChartStyle';
import ScatterChartStyle from './ScatterChartStyle/ScatterChartStyle';

const Style = ({ attributes, setAttributes, device, premiumProps }) => {
  const { themeStyle, options } = attributes;

  return (
    <>
      {themeStyle === 'themeOne' && options?.chartType === 'column' && (
        <>
          <BarChartStyle {...{ attributes, setAttributes, premiumProps }} />
        </>
      )}
      {themeStyle === 'themeOne' && options?.chartType === 'grouped' && (
        <>
          <GroupChartStyle {...{ attributes, setAttributes, premiumProps }} />
        </>
      )}
      {themeStyle === 'themeOne' && options?.chartType === 'stacked' && (
        <>
          <StackedChartStyle {...{ attributes, setAttributes, premiumProps }} />
        </>
      )}
      {themeStyle === 'themeTwo' && (
        <>
          <PieChartStyle {...{ attributes, setAttributes, premiumProps }} />
        </>
      )}
      {themeStyle === 'themeThree' && (
        <>{options?.lineChartType === 'multi' ? <MultiStyle {...{ attributes, setAttributes, premiumProps }} /> : <SimpleStyle {...{ attributes, setAttributes, premiumProps }} />}</>
      )}
      {themeStyle === 'themeFour' && (
        <>
          <ScatterChartStyle {...{ attributes, setAttributes, premiumProps }} />
        </>
      )}
      {themeStyle === 'themeFive' && (
        <>
          <RaderChartStyle {...{ attributes, setAttributes, premiumProps }} />
        </>
      )}
      {themeStyle === 'themeSix' && (
        <>
          <GaugeChartStyle {...{ attributes, setAttributes, premiumProps }} />
        </>
      )}
      {themeStyle === 'themeSeven' && (
        <>
          <FunnelChartStyle {...{ attributes, setAttributes, premiumProps }} />
        </>
      )}
      {themeStyle === 'themeEight' && (
        <>
          <HeatmapChartStyle {...{ attributes, setAttributes, premiumProps }} />
        </>
      )}
      {themeStyle === 'themeNine' && (
        <>
          <CandlestickChartStyle {...{ attributes, setAttributes, premiumProps, device }} />
        </>
      )}
    </>
  );
};

export default Style;
