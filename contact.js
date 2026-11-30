export function buildInquiry(values) {
  const read = key => String(values.get(key) || '').trim();
  const subject = 'IEEE at FIU — ' + (read('interest') || 'General inquiry');
  const body = [
    'Hello IEEE at FIU,', '',
    'Name: ' + read('name'),
    'Email: ' + read('email'),
    ...(read('company') ? ['Company / organization: ' + read('company')] : []),
    ...(read('interest') ? ['Interested in: ' + read('interest')] : []),
    '', read('message'), '', 'Thank you,', read('name')
  ].join('\r\n');
  return {
    mailto: 'mailto:ieee@fiu.edu?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body),
    copy: 'To: ieee@fiu.edu\r\nSubject: ' + subject + '\r\n\r\n' + body
  };
}

const form = typeof document !== 'undefined' && document.querySelector('#inquiry-form');
if (form) {
  const interest = form.elements.namedItem('interest');
  const requested = new URLSearchParams(location.search).get('interest');
  if ([...interest.options].some(option => option.value === requested)) interest.value = requested;
  const status = document.querySelector('#inquiry-status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const inquiry = buildInquiry(new FormData(form));
    status.textContent = 'Your email app should open with a draft to ieee@fiu.edu. Review and send it there. If it doesn’t open, use Copy inquiry and paste it into your email.';
    location.href = inquiry.mailto;
  });
  document.querySelector('#copy-inquiry').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(buildInquiry(new FormData(form)).copy);
      status.textContent = 'Inquiry copied. Paste it into your email and send it to ieee@fiu.edu.';
    } catch {
      status.textContent = 'Copying is unavailable in this browser. Use Prepare email, or email ieee@fiu.edu directly.';
    }
  });
}
