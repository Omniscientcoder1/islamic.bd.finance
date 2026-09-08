interface SubmitFormData {
  name: string;
  email: string;
  cell: string;
  subject: string;
  message: string;
}

export async function submitContactForm(formData: SubmitFormData) {
  // Map the frontend "name" to "fullName" for the backend
  const payload = {
    fullName: formData.name,
    email: formData.email,
    cell: formData.cell,
    subject: formData.subject,
    message: formData.message,
  };

  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const result = await res.json();
  return result;
}
