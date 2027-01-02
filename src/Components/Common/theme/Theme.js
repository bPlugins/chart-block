import { __ } from '@wordpress/i18n';
import Condition from './BarChartTheme/Condition';
import CandlestickChart from './CandlestickChartTheme/CandlestickChart';
import FunnelChart from './FunnelChartTheme/FunnelChart';
import { GaugeChart } from './GaugeChartTheme/GaugeChart';
import HeatmapChart from './HeatmapChartTheme/HeatmapChart';
import RenderChart from '../../Common/RenderChart';
import LineCondition from './LineCharTheme/LineCondition';
import PieCharts from './PieCharts';
import RadarChart from './RadarChart';
import ScatterCharts from './ScatterCharts';

const Theme = (props) => {
  const { attributes } = props;
  const { themeStyle } = attributes;

  switch (themeStyle) {
    case 'themeOne':
      return <Condition {...props} />;
    case 'themeTwo':
      return <PieCharts {...props} />;
    case 'themeThree':
      return <LineCondition {...props} />;
    case 'themeFour':
      return <ScatterCharts {...props} />;
    case 'themeFive':
      return <RadarChart {...props} />;
    case 'themeSix':
      return <GaugeChart {...props} />;
    case 'themeSeven':
      return <FunnelChart {...props} />;
    case 'themeEight':
      return <HeatmapChart {...props} />;
    case 'themeNine':
      return <CandlestickChart {...props} />;
    case 'themeTen':
      return <RenderChart {...props} />;
    default:
      return <h2>{__('Select a theme', 'chart-block')}</h2>;
  }
};

export default Theme;
