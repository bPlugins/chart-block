/**
 * Chart.js 3 → 4 compatibility for the Combo chart (themeTen) and legacy Chart.js blocks.
 *
 * Chart Block shipped Chart.js 3.5.1 until 1.2.2. Blocks saved back then must look exactly the same
 * with Chart.js 4, so this file puts back the few 3.5.1 behaviours that 4.x changed:
 *
 * 1. Bar borders: 3.5.1 always widened the bar paths by 0.33px; 4.x does it only with `inflateAmount`.
 * 2. Radial scale (radar, polar area): 4.x added padding around the scale, moved the centre and
 *    changed how point labels are fitted. `LegacyRadialLinearScale` is the 3.5.1 scale code, ported.
 * 3. Polar area: 4.x links the dataset to the `y` scale this plugin always configures, so the unused
 *    left axis showed 0–18 instead of 0–1. Pinning it to 0–1 keeps the 3.5.1 look.
 * 4. Tooltips: 4.x removed the pie, doughnut and polar area tooltip callbacks; they are added back.
 * 5. Arcs: 4.x draws pie, doughnut and polar area slices in two halves; the 3.5.1 arc is used instead.
 *
 * Nothing changes when the page runs Chart.js 3 (for example if another plugin replaced window.Chart).
 */

export const LEGACY_RADIAL_SCALE = 'chartBlockLegacyRadialLinear';
const LEGACY_ARC_ELEMENT = 'chartBlockLegacyArc';
const LEGACY_ARC_TYPES = { pie: 'chartBlockLegacyPie', doughnut: 'chartBlockLegacyDoughnut', polarArea: 'chartBlockLegacyPolarArea' };

const isChartJs4 = ( Chart ) => !! Chart && 'string' === typeof Chart.version && 4 <= parseInt( Chart.version, 10 );

let registered = false;

/** Registers the 3.5.1 radial scale with Chart.js 4 (once). Returns false on Chart.js 3. */
export const registerLegacyCompat = ( Chart ) => {
	if ( ! isChartJs4( Chart ) || ! Chart.RadialLinearScale || ! Chart.helpers ) {
		return false;
	}
	if ( registered ) {
		return true;
	}

	const { toFont, toPadding, renderText, _longestText, valueOrDefault, isNullOrUndef, isNumber, isArray, callback, toDegrees, toRadians, _normalizeAngle, TAU, HALF_PI } = Chart.helpers;
	const RadialLinearScale = Chart.RadialLinearScale;
	const LinearScaleBase = Object.getPrototypeOf( RadialLinearScale.prototype );

	// ---- Chart.js 3.5.1 helpers (src/scales/scale.radialLinear.js) ----
	const getTickBackdropHeight = ( opts ) => {
		const tickOpts = opts.ticks;
		if ( tickOpts.display && opts.display ) {
			const padding = toPadding( tickOpts.backdropPadding );
			return valueOrDefault( tickOpts.font && tickOpts.font.size, Chart.defaults.font.size ) + padding.height;
		}
		return 0;
	};
	const measureLabelSize = ( ctx, font, label ) => {
		label = isArray( label ) ? label : [ label ];
		return { w: _longestText( ctx, font.string, label ), h: label.length * font.lineHeight };
	};
	const determineLimits = ( angle, pos, size, min, max ) => {
		if ( angle === min || angle === max ) {
			return { start: pos - ( size / 2 ), end: pos + ( size / 2 ) };
		} else if ( angle < min || angle > max ) {
			return { start: pos - size, end: pos };
		}
		return { start: pos, end: pos + size };
	};
	const getTextAlignForAngle = ( angle ) => {
		if ( 0 === angle || 180 === angle ) {
			return 'center';
		} else if ( angle < 180 ) {
			return 'left';
		}
		return 'right';
	};
	const leftForTextAlign = ( x, w, align ) => {
		if ( 'right' === align ) {
			x -= w;
		} else if ( 'center' === align ) {
			x -= ( w / 2 );
		}
		return x;
	};
	const yForAngle = ( y, h, angle ) => {
		if ( 90 === angle || 270 === angle ) {
			y -= ( h / 2 );
		} else if ( angle > 270 || angle < 90 ) {
			y -= h;
		}
		return y;
	};
	const numberOrZero = ( param ) => ( isNumber( param ) ? param : 0 );
	const buildPointLabelItems = ( scale, labelSizes, padding ) => {
		const items = [];
		const valueCount = scale.getLabels().length;
		const opts = scale.options;
		const tickBackdropHeight = getTickBackdropHeight( opts );
		const outerDistance = scale.getDistanceFromCenterForValue( opts.ticks.reverse ? scale.min : scale.max );
		for ( let i = 0; i < valueCount; i++ ) {
			const extra = ( 0 === i ? tickBackdropHeight / 2 : 0 );
			const pointLabelPosition = scale.getPointPosition( i, outerDistance + extra + padding[ i ] );
			const angle = toDegrees( scale.getIndexAngle( i ) );
			const size = labelSizes[ i ];
			const y = yForAngle( pointLabelPosition.y, size.h, angle );
			const textAlign = getTextAlignForAngle( angle );
			const left = leftForTextAlign( pointLabelPosition.x, size.w, textAlign );
			items.push( { x: pointLabelPosition.x, y, textAlign, left, top: y, right: left + size.w, bottom: y + size.h } );
		}
		return items;
	};
	const fitWithPointLabels = ( scale ) => {
		const furthestLimits = { l: 0, r: scale.width, t: 0, b: scale.height - scale.paddingTop };
		const furthestAngles = {};
		const labelSizes = [];
		const padding = [];
		const valueCount = scale.getLabels().length;
		for ( let i = 0; i < valueCount; i++ ) {
			const opts = scale.options.pointLabels.setContext( scale.getPointLabelContext( i ) );
			padding[ i ] = opts.padding;
			const pointPosition = scale.getPointPosition( i, scale.drawingArea + padding[ i ] );
			const plFont = toFont( opts.font );
			const textSize = measureLabelSize( scale.ctx, plFont, scale._pointLabels[ i ] );
			labelSizes[ i ] = textSize;
			const angleRadians = scale.getIndexAngle( i );
			const angle = toDegrees( angleRadians );
			const hLimits = determineLimits( angle, pointPosition.x, textSize.w, 0, 180 );
			const vLimits = determineLimits( angle, pointPosition.y, textSize.h, 90, 270 );
			if ( hLimits.start < furthestLimits.l ) {
				furthestLimits.l = hLimits.start;
				furthestAngles.l = angleRadians;
			}
			if ( hLimits.end > furthestLimits.r ) {
				furthestLimits.r = hLimits.end;
				furthestAngles.r = angleRadians;
			}
			if ( vLimits.start < furthestLimits.t ) {
				furthestLimits.t = vLimits.start;
				furthestAngles.t = angleRadians;
			}
			if ( vLimits.end > furthestLimits.b ) {
				furthestLimits.b = vLimits.end;
				furthestAngles.b = angleRadians;
			}
		}
		scale._setReductions( scale.drawingArea, furthestLimits, furthestAngles );
		scale._pointLabelItems = buildPointLabelItems( scale, labelSizes, padding );
	};
	const drawPointLabels = ( scale, labelCount ) => {
		const { ctx, options: { pointLabels } } = scale;
		for ( let i = labelCount - 1; i >= 0; i-- ) {
			const optsAtIndex = pointLabels.setContext( scale.getPointLabelContext( i ) );
			const plFont = toFont( optsAtIndex.font );
			const { x, y, textAlign, left, top, right, bottom } = scale._pointLabelItems[ i ];
			const { backdropColor } = optsAtIndex;
			if ( ! isNullOrUndef( backdropColor ) ) {
				const padding = toPadding( optsAtIndex.backdropPadding );
				ctx.fillStyle = backdropColor;
				ctx.fillRect( left - padding.left, top - padding.top, right - left + padding.width, bottom - top + padding.height );
			}
			renderText( ctx, scale._pointLabels[ i ], x, y + ( plFont.lineHeight / 2 ), plFont, { color: optsAtIndex.color, textAlign, textBaseline: 'middle' } );
		}
	};
	const pathRadiusLine = ( scale, radius, circular, labelCount ) => {
		const { ctx } = scale;
		if ( circular ) {
			ctx.arc( scale.xCenter, scale.yCenter, radius, 0, TAU );
		} else {
			let pointPosition = scale.getPointPosition( 0, radius );
			ctx.moveTo( pointPosition.x, pointPosition.y );
			for ( let i = 1; i < labelCount; i++ ) {
				pointPosition = scale.getPointPosition( i, radius );
				ctx.lineTo( pointPosition.x, pointPosition.y );
			}
		}
	};
	const drawRadiusLine = ( scale, gridLineOpts, radius, labelCount ) => {
		const ctx = scale.ctx;
		const circular = gridLineOpts.circular;
		const { color, lineWidth } = gridLineOpts;
		if ( ( ! circular && ! labelCount ) || ! color || ! lineWidth || radius < 0 ) {
			return;
		}
		ctx.save();
		ctx.strokeStyle = color;
		ctx.lineWidth = lineWidth;
		// Chart.js 4 has no grid.borderDash; 3.5.1 defaulted it to a solid line.
		ctx.setLineDash( gridLineOpts.borderDash || [] );
		ctx.lineDashOffset = gridLineOpts.borderDashOffset || 0;
		ctx.beginPath();
		pathRadiusLine( scale, radius, circular, labelCount );
		ctx.closePath();
		ctx.stroke();
		ctx.restore();
	};

	class LegacyRadialLinearScale extends RadialLinearScale {
		setDimensions() {
			this.width = this.maxWidth;
			this.height = this.maxHeight;
			this.paddingTop = getTickBackdropHeight( this.options ) / 2;
			this.xCenter = Math.floor( this.width / 2 );
			this.yCenter = Math.floor( ( this.height - this.paddingTop ) / 2 );
			this.drawingArea = Math.min( this.height - this.paddingTop, this.width ) / 2;
		}

		computeTickLimit() {
			return Math.ceil( this.drawingArea / getTickBackdropHeight( this.options ) );
		}

		// 3.5.1 widened a zero-size range by 1 (4.x uses 5% of the value).
		handleTickRangeOptions() {
			const { beginAtZero } = this.options;
			const { minDefined, maxDefined } = this.getUserBounds();
			let { min, max } = this;
			const setMin = ( v ) => ( min = minDefined ? min : v );
			const setMax = ( v ) => ( max = maxDefined ? max : v );
			if ( beginAtZero ) {
				const minSign = Math.sign( min );
				const maxSign = Math.sign( max );
				if ( minSign < 0 && maxSign < 0 ) {
					setMax( 0 );
				} else if ( minSign > 0 && maxSign > 0 ) {
					setMin( 0 );
				}
			}
			if ( min === max ) {
				let offset = 1;
				if ( max >= Number.MAX_SAFE_INTEGER || min <= Number.MIN_SAFE_INTEGER ) {
					offset = Math.abs( max * 0.05 );
				}
				setMax( max + offset );
				if ( ! beginAtZero ) {
					setMin( min - offset );
				}
			}
			this.min = min;
			this.max = max;
		}

		generateTickLabels( ticks ) {
			LinearScaleBase.generateTickLabels.call( this, ticks );
			this._pointLabels = this.getLabels().map( ( value, index ) => {
				const label = callback( this.options.pointLabels.callback, [ value, index ], this );
				return label || 0 === label ? label : '';
			} );
		}

		fit() {
			const opts = this.options;
			if ( opts.display && opts.pointLabels.display ) {
				fitWithPointLabels( this );
			} else {
				this.setCenterPoint( 0, 0, 0, 0 );
			}
		}

		_setReductions( largestPossibleRadius, furthestLimits, furthestAngles ) {
			let radiusReductionLeft = furthestLimits.l / Math.sin( furthestAngles.l );
			let radiusReductionRight = Math.max( furthestLimits.r - this.width, 0 ) / Math.sin( furthestAngles.r );
			let radiusReductionTop = -furthestLimits.t / Math.cos( furthestAngles.t );
			let radiusReductionBottom = -Math.max( furthestLimits.b - ( this.height - this.paddingTop ), 0 ) / Math.cos( furthestAngles.b );
			radiusReductionLeft = numberOrZero( radiusReductionLeft );
			radiusReductionRight = numberOrZero( radiusReductionRight );
			radiusReductionTop = numberOrZero( radiusReductionTop );
			radiusReductionBottom = numberOrZero( radiusReductionBottom );
			this.drawingArea = Math.max( largestPossibleRadius / 2, Math.min(
				Math.floor( largestPossibleRadius - ( radiusReductionLeft + radiusReductionRight ) / 2 ),
				Math.floor( largestPossibleRadius - ( radiusReductionTop + radiusReductionBottom ) / 2 ) ) );
			this.setCenterPoint( radiusReductionLeft, radiusReductionRight, radiusReductionTop, radiusReductionBottom );
		}

		setCenterPoint( leftMovement, rightMovement, topMovement, bottomMovement ) {
			const maxRight = this.width - rightMovement - this.drawingArea;
			const maxLeft = leftMovement + this.drawingArea;
			const maxTop = topMovement + this.drawingArea;
			const maxBottom = ( this.height - this.paddingTop ) - bottomMovement - this.drawingArea;
			this.xCenter = Math.floor( ( ( maxLeft + maxRight ) / 2 ) + this.left );
			this.yCenter = Math.floor( ( ( maxTop + maxBottom ) / 2 ) + this.top + this.paddingTop );
		}

		getIndexAngle( index ) {
			const angleMultiplier = TAU / this.getLabels().length;
			const startAngle = this.options.startAngle || 0;
			return _normalizeAngle( index * angleMultiplier + toRadians( startAngle ) );
		}

		getPointPosition( index, distanceFromCenter ) {
			const angle = this.getIndexAngle( index ) - HALF_PI;
			return {
				x: Math.cos( angle ) * distanceFromCenter + this.xCenter,
				y: Math.sin( angle ) * distanceFromCenter + this.yCenter,
				angle,
			};
		}

		getPointLabelPosition( index ) {
			const { left, top, right, bottom } = this._pointLabelItems[ index ];
			return { left, top, right, bottom };
		}

		drawBackground() {
			const { backgroundColor, grid: { circular } } = this.options;
			if ( backgroundColor ) {
				const ctx = this.ctx;
				ctx.save();
				ctx.beginPath();
				pathRadiusLine( this, this.getDistanceFromCenterForValue( this._endValue ), circular, this.getLabels().length );
				ctx.closePath();
				ctx.fillStyle = backgroundColor;
				ctx.fill();
				ctx.restore();
			}
		}

		drawGrid() {
			const ctx = this.ctx;
			const opts = this.options;
			const { angleLines, grid } = opts;
			const labelCount = this.getLabels().length;
			let i, offset, position;
			if ( opts.pointLabels.display ) {
				drawPointLabels( this, labelCount );
			}
			if ( grid.display ) {
				this.ticks.forEach( ( tick, index ) => {
					if ( 0 !== index ) {
						offset = this.getDistanceFromCenterForValue( tick.value );
						const optsAtIndex = grid.setContext( this.getContext( index - 1 ) );
						drawRadiusLine( this, optsAtIndex, offset, labelCount );
					}
				} );
			}
			if ( angleLines.display ) {
				ctx.save();
				for ( i = this.getLabels().length - 1; i >= 0; i-- ) {
					const optsAtIndex = angleLines.setContext( this.getPointLabelContext( i ) );
					const { color, lineWidth } = optsAtIndex;
					if ( ! lineWidth || ! color ) {
						continue;
					}
					ctx.lineWidth = lineWidth;
					ctx.strokeStyle = color;
					ctx.setLineDash( optsAtIndex.borderDash || [] );
					ctx.lineDashOffset = optsAtIndex.borderDashOffset || 0;
					offset = this.getDistanceFromCenterForValue( opts.ticks.reverse ? this.min : this.max );
					position = this.getPointPosition( i, offset );
					ctx.beginPath();
					ctx.moveTo( this.xCenter, this.yCenter );
					ctx.lineTo( position.x, position.y );
					ctx.stroke();
				}
				ctx.restore();
			}
		}

		drawBorder() {}

		drawLabels() {
			const ctx = this.ctx;
			const opts = this.options;
			const tickOpts = opts.ticks;
			if ( ! tickOpts.display ) {
				return;
			}
			const startAngle = this.getIndexAngle( 0 );
			let offset, width;
			ctx.save();
			ctx.translate( this.xCenter, this.yCenter );
			ctx.rotate( startAngle );
			ctx.textAlign = 'center';
			ctx.textBaseline = 'middle';
			this.ticks.forEach( ( tick, index ) => {
				if ( 0 === index && ! opts.reverse ) {
					return;
				}
				const optsAtIndex = tickOpts.setContext( this.getContext( index ) );
				const tickFont = toFont( optsAtIndex.font );
				offset = this.getDistanceFromCenterForValue( this.ticks[ index ].value );
				if ( optsAtIndex.showLabelBackdrop ) {
					ctx.font = tickFont.string;
					width = ctx.measureText( tick.label ).width;
					ctx.fillStyle = optsAtIndex.backdropColor;
					const padding = toPadding( optsAtIndex.backdropPadding );
					ctx.fillRect( -width / 2 - padding.left, -offset - tickFont.size / 2 - padding.top, width + padding.width, tickFont.size + padding.height );
				}
				renderText( ctx, tick.label, 0, -offset, tickFont, { color: optsAtIndex.color } );
			} );
			ctx.restore();
		}

		drawTitle() {}
	}

	// ---- Chart.js 3.5.1 arc drawing (src/elements/element.arc.js) ----
	// 4.x draws each arc in two halves, which moves the anti-aliased edge pixels of pie, doughnut and
	// polar area slices. This element keeps 4.x hit-testing and tooltips but draws like 3.5.1.
	const { _readValueToProps, _limitValue, PI } = Chart.helpers;
	const clipArc = ( ctx, element, endAngle ) => {
		const { startAngle, pixelMargin, x, y, outerRadius, innerRadius } = element;
		let angleMargin = pixelMargin / outerRadius;
		ctx.beginPath();
		ctx.arc( x, y, outerRadius, startAngle - angleMargin, endAngle + angleMargin );
		if ( innerRadius > pixelMargin ) {
			angleMargin = pixelMargin / innerRadius;
			ctx.arc( x, y, innerRadius, endAngle + angleMargin, startAngle - angleMargin, true );
		} else {
			ctx.arc( x, y, pixelMargin, endAngle + HALF_PI, startAngle - HALF_PI );
		}
		ctx.closePath();
		ctx.clip();
	};
	const parseBorderRadius = ( arc, innerRadius, outerRadius, angleDelta ) => {
		const o = _readValueToProps( arc.options.borderRadius, [ 'outerStart', 'outerEnd', 'innerStart', 'innerEnd' ] );
		const halfThickness = ( outerRadius - innerRadius ) / 2;
		const innerLimit = Math.min( halfThickness, angleDelta * innerRadius / 2 );
		const computeOuterLimit = ( val ) => {
			const outerArcLimit = ( outerRadius - Math.min( halfThickness, val ) ) * angleDelta / 2;
			return _limitValue( val, 0, Math.min( halfThickness, outerArcLimit ) );
		};
		return {
			outerStart: computeOuterLimit( o.outerStart ),
			outerEnd: computeOuterLimit( o.outerEnd ),
			innerStart: _limitValue( o.innerStart, 0, innerLimit ),
			innerEnd: _limitValue( o.innerEnd, 0, innerLimit ),
		};
	};
	const rThetaToXY = ( r, theta, x, y ) => ( { x: x + r * Math.cos( theta ), y: y + r * Math.sin( theta ) } );
	const pathArc = ( ctx, element, offset, spacing, end ) => {
		const { x, y, startAngle: start, pixelMargin, innerRadius: innerR } = element;
		const outerRadius = Math.max( element.outerRadius + spacing + offset - pixelMargin, 0 );
		const innerRadius = innerR > 0 ? innerR + spacing + offset + pixelMargin : 0;
		let spacingOffset = 0;
		const alpha = end - start;
		if ( spacing ) {
			const noSpacingInnerRadius = innerR > 0 ? innerR - spacing : 0;
			const noSpacingOuterRadius = outerRadius > 0 ? outerRadius - spacing : 0;
			const avNogSpacingRadius = ( noSpacingInnerRadius + noSpacingOuterRadius ) / 2;
			const adjustedAngle = 0 !== avNogSpacingRadius ? ( alpha * avNogSpacingRadius ) / ( avNogSpacingRadius + spacing ) : alpha;
			spacingOffset = ( alpha - adjustedAngle ) / 2;
		}
		const beta = Math.max( 0.001, alpha * outerRadius - offset / PI ) / outerRadius;
		const angleOffset = ( alpha - beta ) / 2;
		const startAngle = start + angleOffset + spacingOffset;
		const endAngle = end - angleOffset - spacingOffset;
		const { outerStart, outerEnd, innerStart, innerEnd } = parseBorderRadius( element, innerRadius, outerRadius, endAngle - startAngle );
		const outerStartAdjustedRadius = outerRadius - outerStart;
		const outerEndAdjustedRadius = outerRadius - outerEnd;
		const outerStartAdjustedAngle = startAngle + outerStart / outerStartAdjustedRadius;
		const outerEndAdjustedAngle = endAngle - outerEnd / outerEndAdjustedRadius;
		const innerStartAdjustedRadius = innerRadius + innerStart;
		const innerEndAdjustedRadius = innerRadius + innerEnd;
		const innerStartAdjustedAngle = startAngle + innerStart / innerStartAdjustedRadius;
		const innerEndAdjustedAngle = endAngle - innerEnd / innerEndAdjustedRadius;
		ctx.beginPath();
		ctx.arc( x, y, outerRadius, outerStartAdjustedAngle, outerEndAdjustedAngle );
		if ( outerEnd > 0 ) {
			const pCenter = rThetaToXY( outerEndAdjustedRadius, outerEndAdjustedAngle, x, y );
			ctx.arc( pCenter.x, pCenter.y, outerEnd, outerEndAdjustedAngle, endAngle + HALF_PI );
		}
		const p4 = rThetaToXY( innerEndAdjustedRadius, endAngle, x, y );
		ctx.lineTo( p4.x, p4.y );
		if ( innerEnd > 0 ) {
			const pCenter = rThetaToXY( innerEndAdjustedRadius, innerEndAdjustedAngle, x, y );
			ctx.arc( pCenter.x, pCenter.y, innerEnd, endAngle + HALF_PI, innerEndAdjustedAngle + Math.PI );
		}
		ctx.arc( x, y, innerRadius, endAngle - ( innerEnd / innerRadius ), startAngle + ( innerStart / innerRadius ), true );
		if ( innerStart > 0 ) {
			const pCenter = rThetaToXY( innerStartAdjustedRadius, innerStartAdjustedAngle, x, y );
			ctx.arc( pCenter.x, pCenter.y, innerStart, innerStartAdjustedAngle + Math.PI, startAngle - HALF_PI );
		}
		const p8 = rThetaToXY( outerStartAdjustedRadius, startAngle, x, y );
		ctx.lineTo( p8.x, p8.y );
		if ( outerStart > 0 ) {
			const pCenter = rThetaToXY( outerStartAdjustedRadius, outerStartAdjustedAngle, x, y );
			ctx.arc( pCenter.x, pCenter.y, outerStart, startAngle - HALF_PI, outerStartAdjustedAngle );
		}
		ctx.closePath();
	};
	const drawArc = ( ctx, element, offset, spacing ) => {
		const { fullCircles, startAngle, circumference } = element;
		let endAngle = element.endAngle;
		if ( fullCircles ) {
			pathArc( ctx, element, offset, spacing, startAngle + TAU );
			for ( let i = 0; i < fullCircles; ++i ) {
				ctx.fill();
			}
			if ( ! isNaN( circumference ) ) {
				endAngle = startAngle + circumference % TAU;
				if ( 0 === circumference % TAU ) {
					endAngle += TAU;
				}
			}
		}
		pathArc( ctx, element, offset, spacing, endAngle );
		ctx.fill();
		return endAngle;
	};
	const drawFullCircleBorders = ( ctx, element, inner ) => {
		const { x, y, startAngle, pixelMargin, fullCircles } = element;
		const outerRadius = Math.max( element.outerRadius - pixelMargin, 0 );
		const innerRadius = element.innerRadius + pixelMargin;
		let i;
		if ( inner ) {
			clipArc( ctx, element, startAngle + TAU );
		}
		ctx.beginPath();
		ctx.arc( x, y, innerRadius, startAngle + TAU, startAngle, true );
		for ( i = 0; i < fullCircles; ++i ) {
			ctx.stroke();
		}
		ctx.beginPath();
		ctx.arc( x, y, outerRadius, startAngle, startAngle + TAU );
		for ( i = 0; i < fullCircles; ++i ) {
			ctx.stroke();
		}
	};
	const drawArcBorder = ( ctx, element, offset, spacing, endAngle ) => {
		const { options } = element;
		const inner = 'inner' === options.borderAlign;
		if ( ! options.borderWidth ) {
			return;
		}
		if ( inner ) {
			ctx.lineWidth = options.borderWidth * 2;
			ctx.lineJoin = 'round';
		} else {
			ctx.lineWidth = options.borderWidth;
			ctx.lineJoin = 'bevel';
		}
		if ( element.fullCircles ) {
			drawFullCircleBorders( ctx, element, inner );
		}
		if ( inner ) {
			clipArc( ctx, element, endAngle );
		}
		pathArc( ctx, element, offset, spacing, endAngle );
		ctx.stroke();
	};

	class LegacyArcElement extends Chart.ArcElement {
		draw( ctx ) {
			const { options, circumference } = this;
			const offset = ( options.offset || 0 ) / 2;
			const spacing = ( options.spacing || 0 ) / 2;
			this.pixelMargin = ( 'inner' === options.borderAlign ) ? 0.33 : 0;
			this.fullCircles = circumference > TAU ? Math.floor( circumference / TAU ) : 0;
			if ( 0 === circumference || this.innerRadius < 0 || this.outerRadius < 0 ) {
				return;
			}
			ctx.save();
			let radiusOffset = 0;
			if ( offset ) {
				radiusOffset = offset / 2;
				const halfAngle = ( this.startAngle + this.endAngle ) / 2;
				ctx.translate( Math.cos( halfAngle ) * radiusOffset, Math.sin( halfAngle ) * radiusOffset );
				if ( this.circumference >= PI ) {
					radiusOffset = offset;
				}
			}
			ctx.fillStyle = options.backgroundColor;
			ctx.strokeStyle = options.borderColor;
			const endAngle = drawArc( ctx, this, radiusOffset, spacing );
			drawArcBorder( ctx, this, radiusOffset, spacing, endAngle );
			ctx.restore();
		}
	}

	// Chart types that use the 3.5.1 arc. Only Chart Block configs name them, so other
	// Chart.js charts on the same page keep the stock 4.x pie, doughnut and polar area.
	const legacyArcController = ( Base, id ) => {
		class LegacyArcController extends Base {}
		LegacyArcController.id = id;
		LegacyArcController.defaults = { dataElementType: LEGACY_ARC_ELEMENT };
		return LegacyArcController;
	};
	LegacyRadialLinearScale.id = LEGACY_RADIAL_SCALE;
	LegacyArcElement.id = LEGACY_ARC_ELEMENT;

	Chart.register(
		LegacyRadialLinearScale,
		LegacyArcElement,
		legacyArcController( Chart.DoughnutController, LEGACY_ARC_TYPES.doughnut ),
		legacyArcController( Chart.PieController, LEGACY_ARC_TYPES.pie ),
		legacyArcController( Chart.PolarAreaController, LEGACY_ARC_TYPES.polarArea )
	);
	registered = true;
	return true;
};

/** Tooltip callbacks Chart.js 3.5.1 used for pie, doughnut and polar area charts. */
const legacyArcTooltip = {
	doughnut: {
		title: () => '',
		label: ( tooltipItem ) => {
			let dataLabel = tooltipItem.label;
			const value = ': ' + tooltipItem.formattedValue;
			if ( Array.isArray( dataLabel ) ) {
				dataLabel = dataLabel.slice();
				dataLabel[ 0 ] += value;
			} else {
				dataLabel += value;
			}
			return dataLabel;
		},
	},
	polarArea: {
		title: () => '',
		label: ( context ) => context.chart.data.labels[ context.dataIndex ] + ': ' + context.formattedValue,
	},
};
legacyArcTooltip.pie = legacyArcTooltip.doughnut;

/**
 * Adjusts a Chart.js config built by chartConfig() so Chart.js 4 draws it like Chart.js 3.5.1.
 * Returns the config unchanged on Chart.js 3 or if the compat scale could not be registered.
 */
export const applyLegacyCompat = ( config, Chart ) => {
	if ( ! registerLegacyCompat( Chart ) ) {
		return config;
	}
	const { type } = config;
	const options = config.options || ( config.options = {} );

	// 1. Bar border paths widened by 0.33px, as in 3.5.1.
	options.datasets = { ...( options.datasets || {} ), bar: { inflateAmount: 0.33, ...( options.datasets?.bar || {} ) } };

	// 1b. Rotated x labels: 4.x moves them by half a line unless a label backdrop is on. A fully
	// transparent backdrop draws nothing and keeps the 3.5.1 position.
	if ( options.scales?.x ) {
		const x = options.scales.x;
		options.scales.x = { ...x, ticks: { showLabelBackdrop: true, backdropColor: 'rgba(0,0,0,0)', ...( x.ticks || {} ) } };
	}

	// 2. 3.5.1 radial scale for radar and polar area. Like 3.5.1, a chart without datasets gets no r scale.
	if ( ( 'radar' === type || 'polarArea' === type ) && config.data?.datasets?.length ) {
		options.scales = options.scales || {};
		options.scales.r = { ...( options.scales.r || {} ), type: LEGACY_RADIAL_SCALE };
	}

	// 3. Polar area: keep the unused y axis at 0–1 like 3.5.1 (4.x links the data to it).
	if ( 'polarArea' === type && options.scales?.y ) {
		options.scales.y = { ...options.scales.y, min: 0, max: 1 };
	}

	// 4. 3.5.1 tooltips for arc charts.
	if ( legacyArcTooltip[ type ] ) {
		options.plugins = options.plugins || {};
		const tooltip = options.plugins.tooltip || {};
		options.plugins.tooltip = { ...tooltip, callbacks: { ...legacyArcTooltip[ type ], ...( tooltip.callbacks || {} ) } };
	}

	// 5. 3.5.1 arc drawing for pie, doughnut and polar area (same controller, legacy arc element).
	if ( LEGACY_ARC_TYPES[ type ] ) {
		config.type = LEGACY_ARC_TYPES[ type ];
	}

	return config;
};
