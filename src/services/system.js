function pad(n) {
  return String(n).padStart(2, '0');
}

export function formatTimestamp(d) {
  return (
    pad(d.getDate()) +
    '.' +
    pad(d.getMonth() + 1) +
    '.' +
    d.getFullYear() +
    ' ' +
    pad(d.getHours()) +
    ':' +
    pad(d.getMinutes()) +
    ':' +
    pad(d.getSeconds())
  );
}

// Yerel ses dosyalarının varlığını kontrol eder (hazırlık testi için).
export async function probeFiles(urls) {
  const results = [];
  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      results.push({ url, ok: res.ok, status: res.status });
    } catch (e) {
      results.push({ url, ok: false, status: 0 });
    }
  }
  return results;
}

// Olay kaydını JSON veya CSV olarak indirir.
export function exportLogs(logs, format = 'json') {
  let content;
  let mime;
  let ext;

  if (format === 'csv') {
    const header = 'date,mode,scenario,voice,operator,start,end';
    const rows = logs.map((e) =>
      [e.date, e.mode, e.scenario, e.voice, e.operator, e.start, e.end || '']
        .map((v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"')
        .join(',')
    );
    content = [header, ...rows].join('\n');
    mime = 'text/csv';
    ext = 'csv';
  } else {
    content = JSON.stringify(logs, null, 2);
    mime = 'application/json';
    ext = 'json';
  }

  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'acil-durum-event-log.' + ext;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
