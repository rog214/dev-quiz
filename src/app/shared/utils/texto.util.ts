export function limparMarkdown(texto: string): string {
  if (!texto) return '';
  return texto
    .replace(/```[a-zA-Z]*\n?|\n?```/g, '')
    .replace(/`/g, '')
    .replace(/\\n/g, '\n')
    .trim();
}
