
export function buildContext(chunks) {
  const context = chunks.map((chunk, index) => {
    return `Paragraph ${index + 1}:\n${chunk}`;
  });

  return context.join("\n\n");
}