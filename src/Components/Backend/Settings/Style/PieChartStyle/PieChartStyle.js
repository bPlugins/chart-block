import { __ } from '@wordpress/i18n';
import { PanelBody, __experimentalSpacer as Spacer } from '@wordpress/components';
import { ColorControl, SolidBackground, Typography } from '../../../../../../src/utils/bplComponents';
import { updateData } from '../../../../../utils/functions';

const PieChartStyle = ({ attributes, setAttributes }) => {
  const { styles, options } = attributes;

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Pie Chart Styles', 'chart-block')} initialOpen={true}>
        <ColorControl
          label={__('Legend Color :', 'chart-block')}
          value={styles?.pieLabelColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'pieLabelColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Legend Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 16, tablet: 16, mobile: 14 },
          }}
          value={styles?.pieLabelTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'pieLabelTypo'),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />

        <Typography
          label={__('Legend Value Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 700,
            fontSize: { desktop: 13, tablet: 12, mobile: 12 },
          }}
          value={styles?.pieValueTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'pieValueTypo'),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />
        {options?.chartTitleShow && (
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
        <SolidBackground
          label={__('Legend Bg Color :', 'chart-block')}
          value={styles?.backgroundColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'backgroundColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Label Color :', 'chart-block')}
          value={styles?.gridLabelColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'gridLabelColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Label Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 14, tablet: 14, mobile: 12 },
          }}
          value={styles?.gridLabelTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'gridLabelTypo'),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />
      </PanelBody>
    </>
  );
};

export default PieChartStyle;
