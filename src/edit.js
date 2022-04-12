import { useEffect } from '@wordpress/element';
import RenderChart from './RenderChart';

import Settings from './Settings';
import Style from './Style';

const Edit = props => {
	const { className, attributes, setAttributes, clientId } = props;

	useEffect(() => { clientId && setAttributes({ cId: clientId.substring(0, 10) }); }, [clientId]); // Set & Update clientId to cId

	return <>
		<Settings attributes={attributes} setAttributes={setAttributes} />

		<div className={className} id={`bChart-${clientId}`}>
			<Style attributes={attributes} clientId={clientId} />

			<RenderChart attributes={attributes} clientId={clientId} isBackend={true} />
		</div>
	</>;
};
export default Edit;