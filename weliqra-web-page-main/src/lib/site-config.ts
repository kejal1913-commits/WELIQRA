export const siteConfig = {
  googleScriptUrl: import.meta.env['VITE_GOOGLE_SCRIPT_URL'] || '',
  whatsappNumber: '919351551497',
  email: 'weliqra.official@gmail.com',
  phone: '+91 93515 51497',
  instagram: 'https://instagram.com/weliqraofficial',
  address: 'Sec. 4, Udaipur, Rajasthan',
  hours: 'Monday–Friday, 10:00 AM–6:00 PM IST',
};
export const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hi Weliqra, I'd like to know more about your services")}`;
export function validateContact(values: Record<string, string>) {
  const errors: Record<string, string> = {};
  if (!values['name']?.trim()) errors['name'] = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values['email'] || '')) errors['email'] = 'Please enter a valid email.';
  if (values['phone'] && !/^[+\d\s()-]{7,20}$/.test(values['phone'])) errors['phone'] = 'Please enter a valid phone number.';
  if (!values['service']) errors['service'] = 'Please select a service.';
  if (!values['message']?.trim()) errors['message'] = 'Tell us a little about your project.';
  return errors;
}
