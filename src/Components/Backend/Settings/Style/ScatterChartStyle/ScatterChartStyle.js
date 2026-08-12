import { __ } from '@wordpress/i18n';
import { PanelBody, __experimentalSpacer as Spacer } from '@wordpress/components';
import { ColorControl, SolidBackground, Typography } from '../../../../../../src/utils/bplComponents';
import { updateData } from '../../../../../utils/functions';

const ScatterChartStyle = ({ attributes, setAttributes }) => {
  const { styles = {}, options = {} } = attributes;
  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Scatter Chart Styles', 'chart-block')} initialOpen={true}>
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
              onChange={(bg) => {
                setAttributes({
                  styles: updateData(styles, bg, 'titleColor'),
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
              onChange={(bg) => {
                setAttributes({
                  styles: updateData(styles, bg, 'groupSubTitleColor'),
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
                fontSize: { desktop: 15, tablet: 16, mobile: 17 },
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
          label={__('Legend Text Color :', 'chart-block')}
          value={styles?.legendLabelColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'legendLabelColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Legend Text Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 15, tablet: 16, mobile: 17 },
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
          label={__('Axis Grid Color :', 'chart-block')}
          value={styles?.axisLineColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'axisLineColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Axis Color :', 'chart-block')}
          value={styles?.valueColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'valueColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Axis Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 14, tablet: 14, mobile: 12 },
          }}
          value={styles?.valueTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'valueTypo'),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />
      </PanelBody>
    </>
  );
};

export default ScatterChartStyle;
