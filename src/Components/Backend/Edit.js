import { useState, useEffect } from 'react';

import Settings from './Settings/Settings';
import Style from '../Common/Style';
import RenderChart from '../Common/RenderChart';

const Edit = props => {
	const { className, attributes, setAttributes, clientId } = props;
	const { data } = attributes;

	const [summary, setSummary] = useState({});

	useEffect(() => { clientId && setAttributes({ cId: clientId.substring(0, 10) }); }, [clientId]); // Set & Update clientId to cId

	useEffect(() => {
		let total = 0;

		const labels = data.labels.map((l, i) => {
			const sum = parseFloat(data.datasets.map(d => d.data[i])?.reduce((a, c) => a + c, 0)?.toFixed(2));

			return { [l]: sum }
		})

		const datasets = data.datasets.map(d => {
			const sum = parseFloat(d.data?.reduce((a, c) => a + c, 0)?.toFixed(2));
			total += sum;

			return { [d.label]: sum }
		});

		setSummary(prev => ({ ...prev, datasets, labels, total: parseFloat(total.toFixed(2)) }));
	}, [data]);

	window['bchart'] = summary;

	return <>
		<Settings attributes={attributes} setAttributes={setAttributes} />

		<div className={className} id={`bChart-${clientId}`}>
			<Style attributes={attributes} clientId={clientId} />

			<RenderChart attributes={attributes} clientId={clientId} isBackend={true} />
		</div>
	</>;
};
export default Edit;