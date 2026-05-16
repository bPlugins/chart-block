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

const Style = ({ attributes, setAttributes, device }) => {
  const { themeStyle, options } = attributes;

  return (
    <>
      {themeStyle === 'themeOne' && options?.chartType === 'column' && (
        <>
          <BarChartStyle {...{ attributes, setAttributes }} />
        </>
      )}
      {themeStyle === 'themeOne' && options?.chartType === 'grouped' && (
        <>
          <GroupChartStyle {...{ attributes, setAttributes }} />
        </>
      )}
      {themeStyle === 'themeOne' && options?.chartType === 'stacked' && (
        <>
          <StackedChartStyle {...{ attributes, setAttributes }} />
        </>
      )}
      {themeStyle === 'themeTwo' && (
        <>
          <PieChartStyle {...{ attributes, setAttributes }} />
        </>
      )}
      {themeStyle === 'themeThree' && (
        <>{options?.lineChartType === 'multi' ? <MultiStyle {...{ attributes, setAttributes }} /> : <SimpleStyle {...{ attributes, setAttributes }} />}</>
      )}
      {themeStyle === 'themeFour' && (
        <>
          <ScatterChartStyle {...{ attributes, setAttributes }} />
        </>
      )}
      {themeStyle === 'themeFive' && (
        <>
          <RaderChartStyle {...{ attributes, setAttributes }} />
        </>
      )}
      {themeStyle === 'themeSix' && (
        <>
          <GaugeChartStyle {...{ attributes, setAttributes }} />
        </>
      )}
      {themeStyle === 'themeSeven' && (
        <>
          <FunnelChartStyle {...{ attributes, setAttributes }} />
        </>
      )}
      {themeStyle === 'themeEight' && (
        <>
          <HeatmapChartStyle {...{ attributes, setAttributes }} />
        </>
      )}
      {themeStyle === 'themeNine' && (
        <>
          <CandlestickChartStyle {...{ attributes, setAttributes, device }} />
        </>
      )}
    </>
  );
};

export default Style;
