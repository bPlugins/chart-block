
import { useState, useEffect } from 'react';
import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import Theme from '../Common/theme/Theme';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import ClipBoard from '../../admin/ClipBoard/shortCodeUI/ClipBoard';
import { sanitizeColors } from '../../utils/sanitizeColors';

const Edit = (props) => {
  const { attributes: rawAttributes, setAttributes, clientId, currentPostId, bpivbType, device } = props;

  // Backward compatibility: old blocks used chart.js `type` attr for all charts.
  // If themeStyle is default "themeOne" but type is not bar, remap to themeTen.
  const OLD_CHART_JS_TYPES = ['line', 'bar', 'horizontalBar', 'pie', 'radar', 'doughnut', 'polarArea'];
  const needsThemeMigration = rawAttributes.themeStyle === 'themeOne' && OLD_CHART_JS_TYPES.includes(rawAttributes.type);
  // Saved colours are cleaned before the chart and the inspector use them (same objects when nothing changes).
  const attributes = sanitizeColors(needsThemeMigration ? { ...rawAttributes, themeStyle: 'themeTen' } : rawAttributes);

  // Persist the backward-compat fix once so it survives plugin updates & editor refreshes.
  // Without this, the remapped themeStyle is only in memory and resets on every reload.
  useEffect(() => {
    if (needsThemeMigration) {
      setAttributes({ themeStyle: 'themeTen' });
    }

  }, []); // run once on mount only

  const { data } = attributes;

  const [, setSummary] = useState({});
  const [activeIndex, setActiveIndex] = useState(0);

  // Dataset values are not always plain numbers: old saved blocks can hold numeric
  // strings, and scatter/bubble/candlestick datasets hold objects ({x,y}, {o,h,l,c}).
  // Summing those raw produced a string/object, so `.toFixed()` was not a function.
  const sumValues = (values) =>
    (Array.isArray(values) ? values : []).reduce((a, c) => {
      const n = parseFloat(c);

      return a + (Number.isFinite(n) ? n : 0);
    }, 0);

  useEffect(() => {
    let total = 0;
    const datasetList = Array.isArray(data?.datasets) ? data.datasets : [];

    const labels = (Array.isArray(data?.labels) ? data.labels : []).map((l, i) => {
      const sum = parseFloat(sumValues(datasetList.map((d) => d?.data?.[i])).toFixed(2));

      return { [l]: sum };
    });

    const datasets = datasetList.map((d) => {
      const sum = parseFloat(sumValues(d?.data).toFixed(2));
      total += sum;

      return { [d?.label]: sum };
    });

    setSummary((prev) => ({
      ...prev,
      datasets,
      labels,
      total: parseFloat(total.toFixed(2)),
    }));
  }, [data]);

  const isBlockEditor = window?.wp?.blockEditor;
  const id = `block-${clientId}`;

  return (
    <>
      <Settings attributes={attributes} setAttributes={setAttributes} activeIndex={activeIndex} setActiveIndex={setActiveIndex} device={device} />

      <div {...useBlockProps()}>
        <Style attributes={attributes} id={id} />
        {isBlockEditor && bpivbType === 'chart_block' && <ClipBoard shortCode={`[chart_block id=${currentPostId}]`} />}
        <div className="bp-bchart-block">
          <Theme {...{ attributes, setAttributes, device, isBackend: true }} />
        </div>
      </div>
    </>
  );
};
export default withSelect((select) => {
  // The Widgets screen and the Customizer have no core/editor store.
  const editor = select('core/editor');
  const currentPostId = editor?.getCurrentPostId?.();
  const bpivbType = editor?.getCurrentPostType?.();
  return {
    device: editor ? editor.getDeviceType()?.toLowerCase() : 'desktop',
    currentPostId,
    bpivbType,
  };
})(Edit);
