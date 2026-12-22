// Keep old guest editing rights accessible without transferring credentials.
if (location.hostname === 'feier138.github.io') {
  const target = new URL('https://thelastlodge.github.io/');
  target.pathname = location.pathname;
  target.search = location.search;
  target.hash = location.hash;
  const mode = target.searchParams.get('legacy');
  let stay = mode === '1';
  try {
    if (mode === '1') sessionStorage.setItem('lodge-legacy', '1');
    if (mode === '0') sessionStorage.removeItem('lodge-legacy');
    stay = sessionStorage.getItem('lodge-legacy') === '1';
  } catch {}
  if (mode !== null) target.searchParams.delete('legacy');
  if (!stay) location.replace(target.href);
}
