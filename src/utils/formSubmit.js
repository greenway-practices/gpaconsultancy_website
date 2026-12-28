const LIVE_FORM_ENDPOINT = 'https://gpaconsultancy.com/api/submit-form.php';

function getFormEndpoint() {
  const configured = import.meta.env.VITE_FORM_ENDPOINT;
  if (configured) return configured;
  if (typeof window !== 'undefined' && /^https?:$/.test(window.location.protocol)) {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return LIVE_FORM_ENDPOINT;
    }
    return '/api/submit-form.php';
  }
  return LIVE_FORM_ENDPOINT;
}

export async function submitGPAForm(formType, fields = {}) {
  const cleanFields = Object.fromEntries(
    Object.entries(fields).filter(
      ([, value]) => value !== undefined && value !== null && String(value).trim() !== ''
    )
  );

  const payload = {
    ...cleanFields,
    formType,
    website: '',
  };

  let response;
  try {
    response = await fetch(getFormEndpoint(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error('Unable to connect to the GPA email server. Please try again.');
  }

  let result = null;
  try {
    result = await response.json();
  } catch {
    // Keep the response-status error below when the server returns non-JSON.
  }

  if (!response.ok || !result?.ok) {
    throw new Error(
      result?.message || 'The email server could not accept your request. Please try again.'
    );
  }

  return result;
}
