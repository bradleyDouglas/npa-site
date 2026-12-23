// Reads the answers out of a form. Menus send the words shown, not their codes.
export function readForm(form) {
  const data = {};
  for (const el of form.elements) {
    if (!el.name) continue;
    if (el.type === 'radio' && !el.checked) continue;
    data[el.name] = el.tagName === 'SELECT' ? (el.selectedOptions[0]?.text ?? '') : el.value;
  }
  return data;
}

// Sends a form to /api/interest. The thank-you message appears only after the
// server accepts the entry.
export async function sendForm(view, event, extra, onDone) {
  event.preventDefault();
  if (view.sending) return;
  view.sending = true;
  view.setState({ error: '' });
  try {
    const res = await fetch('/api/interest', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...readForm(event.target), ...extra }),
    });
    if (res.ok) {
      view.setState(onDone);
    } else {
      const reply = await res.json().catch(() => ({}));
      view.setState({ error: reply.error || 'That did not go through. Please try again.' });
    }
  } catch {
    view.setState({ error: 'We could not reach the server. Check your connection and try again.' });
  } finally {
    view.sending = false;
  }
}
