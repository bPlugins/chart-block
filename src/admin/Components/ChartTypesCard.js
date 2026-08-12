import { arrowRightIcon } from '../utils/icons';

/**
 * Chart Types card — the Chart Block counterpart of the V4 dashboard's Blocks
 * card. Chart Block ships a single block with ten chart types, so instead of
 * enable/disable toggles this card lists every type the block can render and
 * links each one to its live demo.
 *
 * @param {object}   props
 * @param {Array}    props.chartTypes              - [{ value, title, note, icon, demo }]
 * @param {string}   [props.cardTitle='Chart Types']
 * @param {string}   [props.seeAllLink='#/demos']  - Target of the "View All" link.
 */
const ChartTypesCard = ({ chartTypes, cardTitle = 'Chart Types', seeAllLink = '#/demos' }) => {
	if (!chartTypes?.length) return null;

	return <div className='bp3dChartTypesCard bPlDashboardCard'>
		<div className='bp3dChartTypesHeader'>
			<div>
				<h3>{cardTitle}</h3>
				<p>Every chart type the Chart block can render — pick one from the block sidebar and feed it your data.</p>
			</div>

			<a href={seeAllLink}>View All</a>
		</div>

		<div className='bp3dChartTypesGrid'>
			{chartTypes.map((type) => {
				const Tile = type.demo ? 'a' : 'div';
				const linkProps = type.demo ? { href: type.demo, target: '_blank', rel: 'noopener noreferrer' } : {};

				return <Tile key={type.value} className='bp3dChartType' {...linkProps}>
					<span className='bp3dChartTypeIcon'>{type.icon}</span>

					<span className='bp3dChartTypeBody'>
						<span className='bp3dChartTypeTitle'>{type.title}</span>
						{type.note && <span className='bp3dChartTypeNote'>{type.note}</span>}
					</span>

					{type.demo && <span className='bp3dChartTypeGo'>{arrowRightIcon}</span>}
				</Tile>;
			})}
		</div>
	</div>;
};
export default ChartTypesCard;
