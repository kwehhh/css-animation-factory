import React from 'react';
import './PresetCredits.scss';

// Where a credit or take-down request goes: an issue on this project's public repository.
export const CREDIT_REQUEST_URL = 'https://github.com/kwehhh/css-animation-factory/issues/new?title=Preset%20credit%20or%20removal';

/**
 * Under the Presets list: who made each preset that came from someone else, with a link to the original and its
 * license, and how its author can ask for a different credit or to have it taken down. A preset is listed when its
 * file carries a `license` (see CREDITS.md).
 */
export default function PresetCredits({ presets }) {
  const borrowed = (presets || []).filter((preset) => preset && preset.license);
  return (
    <div className="caf-credits">
      <h2 className="caf-credits-title">Credits</h2>
      { borrowed.length > 0 && (
        <ul className="caf-credits-list">
          { borrowed.map((preset) => (
            <li key={ preset.title }>
              <span className="caf-credits-name">{ preset.title }</span>
              { ' by ' }
              { preset.authorUrl
                ? <a href={ preset.authorUrl } target="_blank" rel="noopener noreferrer">{ preset.author }</a>
                : preset.author }
              { preset.adapted ? ' (adapted)' : '' }
              { '. ' }
              { preset.url && <a href={ preset.url } target="_blank" rel="noopener noreferrer">Original</a> }
              { preset.url ? ', ' : '' }
              { preset.license }
              { '.' }
            </li>
          )) }
        </ul>
      ) }
      <p className="caf-credits-ask">
        Is one of these yours? To change its credit or have it taken down,{ ' ' }
        <a href={ CREDIT_REQUEST_URL } target="_blank" rel="noopener noreferrer">open a request</a>
        { ' ' }and it will be done.
      </p>
    </div>
  );
}
