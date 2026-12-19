import React from 'react';
import {uiText,useSystemLanguage,getSystemDirection} from './systemLocale.js';

// Translates text nodes and common accessible/form attributes in isolated legacy
// React subtrees. React remains the source of truth; each language change causes
// this tree to be re-rendered from its original Arabic source strings.
function localize(node) {
  if (typeof node === 'string') return uiText(node);
  if (typeof node === 'number' || node == null || typeof node === 'boolean') return node;
  if (Array.isArray(node)) return node.map(localize);
  if (!React.isValidElement(node)) return node;
  const props = {};
  for (const [key, value] of Object.entries(node.props || {})) {
    if (key === 'children') props.children = localize(value);
    else if (key === 'dir' && value === 'rtl') props[key] = getSystemDirection();
    else if (typeof value === 'string' && ['aria-label','aria-description','aria-roledescription','aria-valuetext','aria-placeholder','placeholder','title','alt','label','empty'].includes(key)) props[key] = uiText(value);
    else props[key] = value;
  }
  return React.cloneElement(node, props);
}
export default function LocalizedTree({children}) {
  useSystemLanguage();
  return <>{localize(children)}</>;
}
