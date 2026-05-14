import { useState, useEffect } from 'react';
import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from "@wordpress/data";

import Settings from './Settings/Settings';
import Style from '../Common/Style';
import RenderChart from '../Common/RenderChart';
import ClipBoard from '../../admin/ClipBoard/shortCodeUI/ClipBoard';
const Edit = props => {
  const {
    attributes,
    setAttributes,
    clientId,
    currentPostId,
    bpivbType,

  } = props; //
  const { data } = attributes;

  const [summary, setSummary] = useState({});

  useEffect(() => {
    let total = 0;

    const labels = data.labels.map((l, i) => {
      const sum = parseFloat(
        data.datasets
          .map((d) => d.data[i])
          ?.reduce((a, c) => a + c, 0)
          ?.toFixed(2),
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

  window["bchart"] = summary;
  const isBlockEditor = window?.wp?.blockEditor;
  const id = `block-${clientId}`;

  return (
    <>
      <Settings attributes={attributes} setAttributes={setAttributes} />

      <div {...useBlockProps({ id })}>
        <Style attributes={attributes} id={id} />
        {isBlockEditor && bpivbType === "chart_block" && (
          <ClipBoard shortCode={`[chart_block id=${currentPostId}]`} />
        )}
        <RenderChart attributes={attributes} isBackend={true} />
      </div>
    </>
  );
};
export default withSelect((select) => {
  const { getDeviceType } = select("core/editor");
  const currentPostId = select("core/editor").getCurrentPostId();
  const bpivbType = select("core/editor").getCurrentPostType?.();
  return {
    device: getDeviceType()?.toLowerCase(),
    currentPostId,
    bpivbType,
  };
})(Edit);