// A private-use character that never occurs in real copy.
const MARK = '\u{E000}';

/**
 * Splits a message around one placeholder, so markup (a link, a highlighted word) can sit where
 * the translation puts it. Pass a function that renders the message with the given marker in the
 * placeholder's spot: `splitAround((link) => m.hardware_description_3({ link }))`.
 */
export function splitAround(render: (mark: string) => string): [before: string, after: string] {
  const [before = '', after = ''] = render(MARK).split(MARK);
  return [before, after];
}
