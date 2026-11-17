import Simpleline from './SimpleLineChart';
import MultiLineChart from './MultiLineChart';

const LineCondition = ({ attributes, device }) => {
  const { options = {}, columnBarData = [], categories = [], series = [], dataPoints = [] } = attributes;

  return (
    <>
      {options?.lineChartType === 'multi' ? (
        <MultiLineChart categories={categories} series={series} dataPoints={dataPoints} attributes={attributes} device={device} />
      ) : (
        <Simpleline columnBarData={columnBarData} attributes={attributes} device={device} />
      )}
    </>
  );
};

export default LineCondition;
