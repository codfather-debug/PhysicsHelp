import katex from 'katex';

export default function LatexBlock({ tex, displayMode = false, className = '' }) {
  let html = '';
  try {
    html = katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch (e) {
    html = `<span style="color:red">[LaTeX Error]</span>`;
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
