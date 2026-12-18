function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function parseMarkdownTables(text: string): string {
  const tableRegex = /((?:\|[^\n]+\|\r?\n)+)/g;
  return text.replace(tableRegex, (match) => {
    const lines = match.trim().split(/\r?\n/).filter((line) => line.trim().startsWith('|'));
    if (lines.length < 2) return match;

    const isSeparator = (line: string) => /^\|(?:\s*:?-+:?\s*\|)+$/.test(line.trim());
    const hasSeparator = isSeparator(lines[1]);

    let html =
      '<div class="overflow-x-auto my-6 rounded-2xl border border-gray-200/90 shadow-sm"><table class="w-full text-sm text-left text-gray-700 border-collapse bg-white">';

    const headerCols = lines[0].split('|').slice(1, -1).map((c) => c.trim());
    html +=
      '<thead class="bg-gray-100/90 text-[#013220] font-black uppercase text-xs tracking-wider border-b border-gray-200"><tr>';
    for (const col of headerCols) {
      html += `<th class="px-5 py-3.5 border-r last:border-r-0 border-gray-200">${col}</th>`;
    }
    html += '</tr></thead><tbody class="divide-y divide-gray-100">';

    const bodyRows = hasSeparator ? lines.slice(2) : lines.slice(1);
    for (const row of bodyRows) {
      const cells = row.split('|').slice(1, -1).map((c) => c.trim());
      html += '<tr class="hover:bg-emerald-50/40 transition-colors">';
      for (const cell of cells) {
        html += `<td class="px-5 py-3 border-r last:border-r-0 border-gray-100">${cell}</td>`;
      }
      html += '</tr>';
    }

    html += '</tbody></table></div>';
    return html;
  });
}

export function renderMarkdownToHtml(markdown: string): string {
  if (!markdown || !markdown.trim()) {
    return '<p class="text-gray-500">Document wording has not been published yet.</p>';
  }

  let formatted = parseMarkdownTables(escapeHtml(markdown));

  formatted = formatted.replace(
    /!\[([^\]]*)\]\((https?:\/\/[^)]+)\)/g,
    '<div class="my-6 text-center"><img src="$2" alt="$1" class="max-w-full mx-auto rounded-2xl border border-gray-200 shadow-sm max-h-96 object-cover" loading="lazy"/><span class="block text-xs text-gray-500 mt-2 italic">$1</span></div>'
  );

  formatted = formatted.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)]+|\/[^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-emerald-700 font-bold underline hover:text-[#013220] transition-colors inline-flex items-center gap-0.5">$1 ↗</a>'
  );

  formatted = formatted.replace(
    /\[color=([#a-zA-Z0-9]+)\]([\s\S]*?)\[\/color\]/g,
    '<span style="color: $1; font-weight: 600;">$2</span>'
  );

  formatted = formatted.replace(
    /\[bg=([#a-zA-Z0-9]+)\]([\s\S]*?)\[\/bg\]/g,
    '<span style="background-color: $1; padding: 2px 8px; border-radius: 6px; font-weight: 600; display: inline-block;">$2</span>'
  );

  formatted = formatted
    .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold text-gray-900 mt-6 mb-2 tracking-tight">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-xl sm:text-2xl font-extrabold text-[#013220] mt-8 mb-3 pb-2 border-b border-gray-200 tracking-tight">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-2xl sm:text-3xl font-black text-[#013220] mb-4 tracking-tight">$1</h1>')
    .replace(/\*\*(.*?)\*\*/gim, '<strong class="font-bold text-gray-900">$1</strong>')
    .replace(/\*(.*?)\*/gim, '<em class="italic text-gray-800">$1</em>')
    .replace(/^&gt; (.*$)/gim, '<blockquote class="border-l-4 border-[#013220] pl-4 py-2 my-4 bg-emerald-50/70 text-gray-800 italic rounded-r text-sm leading-relaxed">$1</blockquote>')
    .replace(/^- (.*$)/gim, '<li class="ml-5 list-disc text-gray-700 my-1.5 leading-relaxed text-sm">$1</li>')
    .replace(/^---$/gim, '<hr class="my-6 border-gray-200"/>')
    .replace(/\n\n/gim, '</p><p class="text-sm text-gray-700 leading-relaxed my-3">')
    .replace(/\n/gim, '<br/>');

  return `<p class="text-sm text-gray-700 leading-relaxed my-3">${formatted}</p>`;
}
