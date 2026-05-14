import { Button } from '@wordpress/components';
import './style.scss';
const BplBlockPreview = ({ options, value, onChange, premiumProps }) => {
  const { isPremium } = premiumProps || {};

  //pro theme value array
  const proValues = [
    // 'themeOne',
    // 'themeTwo',
    // 'themeThree',
    // 'themeFour',
    // 'themeFive',
    // 'themeSix',
    // 'themeSeven',
    // 'themeEight',
    // 'themeNine',
  ];

  const handleButtonClick = (blockValue) => {
    onChange(blockValue);
    handleBlockReplace(blockValue);
  };
  const handleMouseInteraction = () => {};
  const handleBlockReplace = (blockContent) => {
    onChange(blockContent);
  };

  return (
    <div className="bPlBlockPreviewWrapper">
      {options?.map((theme, idx) => {
        const isPro = proValues.includes(theme.value);
        return (
          <div key={idx}>
            <div>
              <Button
                className={`bPl-previewBtn ${value === theme.value ? 'bPl-activeBtn' : ''}`}
                onClick={() => handleButtonClick(theme.value, idx, theme.content)}
                onMouseEnter={() => handleMouseInteraction(idx, true)}
                onMouseLeave={() => handleMouseInteraction(idx, false)}
              >
                {theme.label}
                {isPro && !isPremium && <span className={`${value === theme.value ? 'labelProActive' : 'labelPro'}`}>Pro</span>}
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BplBlockPreview;
