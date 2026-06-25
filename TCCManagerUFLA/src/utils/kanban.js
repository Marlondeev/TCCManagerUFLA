export function moveTccToStatus(items, tccId, nextStatus) {
  const currentTcc = items.find((item) => String(item.id) === String(tccId));

  if (!currentTcc || String(currentTcc.status) === String(nextStatus)) {
    return {
      changed: false,
      items,
      tcc: currentTcc || null,
    };
  }

  const updatedTcc = { ...currentTcc, status: String(nextStatus) };

  return {
    changed: true,
    items: items.map((item) => (String(item.id) === String(tccId) ? updatedTcc : item)),
    tcc: updatedTcc,
  };
}
