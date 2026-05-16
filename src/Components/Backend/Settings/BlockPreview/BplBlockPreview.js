import { Button } from '@wordpress/components';
import './style.scss';
const BplBlockPreview = ({ options, value, onChange }) => {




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
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BplBlockPreview;
