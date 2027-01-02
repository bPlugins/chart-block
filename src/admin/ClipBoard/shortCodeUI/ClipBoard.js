/* eslint-disable no-console */
import { __ } from '@wordpress/i18n';
import { useRef, useState } from 'react';
import './ClipBoard.scss';

const ClipBoard = ({ shortCode }) => {
  const tooltip = useRef(null);
  const inputRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (!shortCode) {
      console.error('Chart Block: No shortcode available to copy');
      return;
    }

    const feedback = () => {
      setCopied(true);
      if (tooltip.current) {
        tooltip.current.textContent = __('Copied Successfully!', 'chart-block');
        tooltip.current.classList.add('copied');
      }
      setTimeout(() => {
        setCopied(false);
        if (tooltip.current) {
          tooltip.current.textContent = __('Copy To Clipboard', 'chart-block');
          tooltip.current.classList.remove('copied');
        }
      }, 1500);
    };

    // 1. Try using temporary textarea (Most reliable for complex UIs like Gutenberg)
    const textArea = document.createElement('textarea');
    textArea.value = shortCode;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    textArea.style.top = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    let successful = false;
    try {
      successful = document.execCommand('copy');
    } catch (err) {
      console.error('Chart Block: Fallback copy failed', err);
    }
    document.body.removeChild(textArea);

    if (successful) {
      feedback();
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      // 2. Try modern Clipboard API as second option
      navigator.clipboard
        .writeText(shortCode)
        .then(() => {
          feedback();
        })
        .catch((err) => {
          console.error('Chart Block: Both copy methods failed', err);
        });
    }
  };
  return (
    <div className="chartBlockFrontShortCode">
      <div className="chartBlockFrontShortCodeInner">
        <div className="chartBlockFrontShortCodeInputWrapper">
          <span ref={tooltip} className="chartBlockFrontShortCodeTooltip">
            {__('Copy To Clipboard', 'chart-block')}
          </span>

          <div className="chartBlockFrontShortCodeInput">
            <input ref={inputRef} readOnly value={shortCode} onClick={handleCopy} />
          </div>

          <div className="chartBlockFrontShortCodeCopyBtn" onClick={handleCopy}>
            {copied ? (
              '✓'
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </div>
        </div>
        <div className="chartBlockFrontShortCodeHeader">
          <span>{__('Copy the shortcode and use it anywhere.', 'chart-block')}</span>
        </div>
      </div>
    </div>
  );
};

export default ClipBoard;
