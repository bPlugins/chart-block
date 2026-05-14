import StackedBarChart from './StackedBarChart';
import HorizontalBarChart from './HorizontalBarChart';
import GroupChart from './GroupChart';
import VerticalBarChart from './VerticalBarChart';

const Condition = ({ attributes, device }) => {
  const { options } = attributes;
  return (
    <>
      {options?.chartType === 'column' &&
        (options?.orientation === 'horizontal' ? <HorizontalBarChart attributes={attributes} device={device} /> : <VerticalBarChart attributes={attributes} device={device} />)}

      {options?.chartType === 'grouped' && (
        <>
          <GroupChart attributes={attributes} device={device} />
        </>
      )}
      {options?.chartType === 'stacked' && <StackedBarChart attributes={attributes} device={device} />}
    </>
  );
};

export default Condition;
