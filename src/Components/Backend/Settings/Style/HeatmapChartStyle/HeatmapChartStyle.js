import { __ } from '@wordpress/i18n';
import { PanelBody, __experimentalSpacer as Spacer } from '@wordpress/components';
import { ColorControl, SolidBackground, Typography } from '../../../../../../src/utils/bplComponents';
import { updateData } from '../../../../../../../bpl-tools/utils/functions';

const HeatmapChartStyle = ({ attributes, setAttributes }) => {
  const { styles, options } = attributes;

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Heatmap Chart Styles', 'chart-block')} initialOpen={true}>
        <SolidBackground
          label={__('Bg Color :', 'chart-block')}
          value={styles?.backgroundColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'backgroundColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        {options?.groupChartTitleShow && (
          <>
            <ColorControl
              label={__('Title Color :', 'chart-block')}
              value={styles?.titleColor}
              onChange={(vl) => {
                setAttributes({
                  styles: updateData(styles, vl, 'titleColor'),
                });
              }}
            />
            <Spacer marginTop={4} marginBottom={4} />
            <Typography
              label={__('Title Typography :', 'chart-block')}
              defaults={{
                fontFamily: 'Manrope',
                fontCategory: 'sans-serif',
                fontWeight: 600,
                fontSize: { desktop: 32, tablet: 18, mobile: 16 },
              }}
              value={styles?.titleTypo}
              onChange={(vl) =>
                setAttributes({
                  styles: updateData(styles, vl, 'titleTypo'),
                })
              }
            />
          </>
        )}

        <Spacer marginTop={4} marginBottom={4} />
        {options?.groupSubTitleShow && (
          <>
            <ColorControl
              label={__('Sub Title Color :', 'chart-block')}
              value={styles?.groupSubTitleColor}
              onChange={(vl) => {
                setAttributes({
                  styles: updateData(styles, vl, 'groupSubTitleColor'),
                });
              }}
            />
            <Spacer marginTop={4} marginBottom={4} />
            <Typography
              label={__('Sub Title Typography :', 'chart-block')}
              defaults={{
                fontFamily: 'Manrope',
                fontCategory: 'sans-serif',
                fontWeight: 400,
                fontSize: { desktop: 15, tablet: 14, mobile: 13 },
              }}
              value={styles?.groupSubTitleTypo}
              onChange={(vl) =>
                setAttributes({
                  styles: updateData(styles, vl, 'groupSubTitleTypo'),
                })
              }
            />
          </>
        )}
        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Axis Label Color :', 'chart-block')}
          value={styles?.legendLabelColor}
          onChange={(vl) => {
            setAttributes({
              styles: updateData(styles, vl, 'legendLabelColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Axis Label Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 600,
            fontSize: { desktop: 14, tablet: 14, mobile: 12 },
          }}
          value={styles?.legendLabelTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'legendLabelTypo'),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />

        <ColorControl
          label={__('Cell Value Color :', 'chart-block')}
          value={styles?.valueColor}
          onChange={(vl) => {
            setAttributes({
              styles: updateData(styles, vl, 'valueColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Cell Value Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 13, tablet: 13, mobile: 12 },
          }}
          value={styles?.valueTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'valueTypo'),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default HeatmapChartStyle;
