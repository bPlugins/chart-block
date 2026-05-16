
import { useState, useEffect } from 'react';
import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import Theme from '../Common/theme/Theme';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import ClipBoard from '../../admin/ClipBoard/shortCodeUI/ClipBoard';

const Edit = (props) => {
  const { attributes: rawAttributes, setAttributes, clientId, currentPostId, bpivbType, device } = props;

  // Backward compatibility: old blocks used chart.js `type` attr for all charts.
  // If themeStyle is default "themeOne" but type is not bar, remap to themeTen.
  const OLD_CHART_JS_TYPES = ['line', 'bar', 'horizontalBar', 'pie', 'radar', 'doughnut', 'polarArea'];
  const needsThemeMigration = rawAttributes.themeStyle === 'themeOne' && OLD_CHART_JS_TYPES.includes(rawAttributes.type);
  const attributes = needsThemeMigration ? { ...rawAttributes, themeStyle: 'themeTen' } : rawAttributes;

  // Persist the backward-compat fix once so it survives plugin updates & editor refreshes.
  // Without this, the remapped themeStyle is only in memory and resets on every reload.
  useEffect(() => {
    if (needsThemeMigration) {
      setAttributes({ themeStyle: 'themeTen' });
    }

  }, []); // run once on mount only

  const { data } = attributes;

  const [summary, setSummary] = useState({});
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let total = 0;

    const labels = data.labels.map((l, i) => {
      const sum = parseFloat(
        data.datasets
          .map((d) => d.data[i])
          ?.reduce((a, c) => a + c, 0)
          ?.toFixed(2)
      );

      return { [l]: sum };
    });

    const datasets = data.datasets.map((d) => {
      const sum = parseFloat(d.data?.reduce((a, c) => a + c, 0)?.toFixed(2));
      total += sum;

      return { [d.label]: sum };
    });

    setSummary((prev) => ({
      ...prev,
      datasets,
      labels,
      total: parseFloat(total.toFixed(2)),
    }));
  }, [data]);

  window['bchart'] = summary;

  const isBlockEditor = window?.wp?.blockEditor;
  const id = `block-${clientId}`;

  return (
    <>
      <Settings attributes={attributes} setAttributes={setAttributes} activeIndex={activeIndex} setActiveIndex={setActiveIndex} device={device} />

      <div {...useBlockProps()}>
        <Style attributes={attributes} id={id} />
        {isBlockEditor && bpivbType === 'chart_block' && <ClipBoard shortCode={`[chart_block id=${currentPostId}]`} />}
        {/* <RenderChart attributes={attributes} isBackend={true} /> */}
        <div className="bp-bchart-block">
          <Theme {...{ attributes, setAttributes, device, isBackend: true }} />
        </div>
      </div>
    </>
  );
};
export default withSelect((select) => {
  const { getDeviceType } = select('core/editor');
  const currentPostId = select('core/editor').getCurrentPostId();
  const bpivbType = select('core/editor').getCurrentPostType?.();
  return {
    device: getDeviceType()?.toLowerCase(),
    currentPostId,
    bpivbType,
  };
})(Edit);
