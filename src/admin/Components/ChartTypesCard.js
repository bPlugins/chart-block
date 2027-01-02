import { __ } from '@wordpress/i18n';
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
const ChartTypesCard = ({ chartTypes, cardTitle = __('Chart Types', 'chart-block'), seeAllLink = '#/demos' }) => {
	if (!chartTypes?.length) return null;

	return <div className='bcDashChartTypesCard bPlDashboardCard'>
		<div className='bcDashChartTypesHeader'>
			<div>
				<h3>{cardTitle}</h3>
				<p>{__('Every chart type the Chart block can render — pick one from the block sidebar and feed it your data.', 'chart-block')}</p>
			</div>

			<a href={seeAllLink}>{__('View All', 'chart-block')}</a>
		</div>

		<div className='bcDashChartTypesGrid'>
			{chartTypes.map((type) => {
				const Tile = type.demo ? 'a' : 'div';
				const linkProps = type.demo ? { href: type.demo, target: '_blank', rel: 'noopener noreferrer' } : {};

				return <Tile key={type.value} className='bcDashChartType' {...linkProps}>
					<span className='bcDashChartTypeIcon'>{type.icon}</span>

					<span className='bcDashChartTypeBody'>
						<span className='bcDashChartTypeTitle'>{type.title}</span>
						{type.note && <span className='bcDashChartTypeNote'>{type.note}</span>}
					</span>

					{type.demo && <span className='bcDashChartTypeGo'>{arrowRightIcon}</span>}
				</Tile>;
			})}
		</div>
	</div>;
};
export default ChartTypesCard;
