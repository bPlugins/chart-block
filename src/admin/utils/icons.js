/**
 * Chart-type icons used by the dashboard "Chart Types" card.
 *
 * Every icon is authored on a 24×24 grid and paints with `currentColor`, so the
 * card tile controls the color in one place (idle, hover and pro states).
 */

const wrap = (children) => <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width={22} height={22} fill='none' stroke='currentColor' strokeWidth={1.8} strokeLinecap='round' strokeLinejoin='round'>{children}</svg>;

export const comboChartIcon = wrap(<>
	<rect x='3' y='13' width='3.5' height='7' rx='0.6' />
	<rect x='9.2' y='10' width='3.5' height='10' rx='0.6' />
	<rect x='15.4' y='15' width='3.5' height='5' rx='0.6' />
	<polyline points='3.5 9 9 5.5 14 8.5 21 3.5' />
</>);

export const barChartIcon = wrap(<>
	<rect x='3.5' y='11' width='4' height='9' rx='0.6' />
	<rect x='10' y='6' width='4' height='14' rx='0.6' />
	<rect x='16.5' y='14' width='4' height='6' rx='0.6' />
</>);

export const pieChartIcon = wrap(<>
	<path d='M12 3a9 9 0 1 0 9 9h-9V3z' />
	<path d='M14.5 2.5A9 9 0 0 1 21.5 9.5h-7v-7z' />
</>);

export const lineChartIcon = wrap(<>
	<polyline points='3 19 8.5 12.5 13 15.5 21 5.5' />
	<circle cx='8.5' cy='12.5' r='1.3' />
	<circle cx='13' cy='15.5' r='1.3' />
</>);

export const scatterChartIcon = wrap(<>
	<path d='M3.5 3.5v17h17' />
	<circle cx='8' cy='15' r='1.4' />
	<circle cx='12.5' cy='9.5' r='1.4' />
	<circle cx='16' cy='14' r='1.4' />
	<circle cx='19' cy='6.5' r='1.4' />
</>);

export const radarChartIcon = wrap(<>
	<polygon points='12 2.5 21 9 17.5 20 6.5 20 3 9' />
	<polygon points='12 7.5 17 11 15.2 16.5 8.8 16.5 7 11' />
</>);

export const gaugeChartIcon = wrap(<>
	<path d='M3.5 18a8.5 8.5 0 1 1 17 0' />
	<path d='M12 18l4.5-5.5' />
	<circle cx='12' cy='18' r='1.3' />
</>);

export const funnelChartIcon = wrap(<>
	<path d='M3 4.5h18l-6.6 7.6v6.3L9.6 21v-8.9L3 4.5z' />
</>);

export const heatmapChartIcon = wrap(<>
	<rect x='3.5' y='3.5' width='5.5' height='5.5' rx='0.7' />
	<rect x='11' y='3.5' width='5.5' height='5.5' rx='0.7' />
	<rect x='3.5' y='11' width='5.5' height='5.5' rx='0.7' />
	<rect x='11' y='11' width='5.5' height='5.5' rx='0.7' />
	<rect x='18' y='6' width='2.5' height='12' rx='1.2' />
</>);

export const candlestickChartIcon = wrap(<>
	<path d='M7 3v3.5M7 17.5V21' />
	<rect x='4.8' y='6.5' width='4.4' height='11' rx='0.7' />
	<path d='M17 3v5.5M17 15.5V21' />
	<rect x='14.8' y='8.5' width='4.4' height='7' rx='0.7' />
</>);

export const arrowRightIcon = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width={13} height={13} fill='none' stroke='currentColor' strokeWidth={2.4} strokeLinecap='round' strokeLinejoin='round'>
	<line x1='5' y1='12' x2='19' y2='12' />
	<polyline points='12 5 19 12 12 19' />
</svg>;
