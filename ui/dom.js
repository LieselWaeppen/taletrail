// Kleine DOM-Helfer, von allen Komponenten gemeinsam genutzt.
export function h(tag, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function button(label, onClick) {
  const b = h('button', '', label);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}
