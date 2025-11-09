import moment from 'moment'
export function formatDefaultDate(date) {
  if (date) {
    return moment(date, 'YYYY-MM-DD HH:mm:ss').format('DD MMM YYYY - HH:mm:ss')
  }
  return ''
}
export function formatDefaultDateZ(date) {
  if (date) {
    return moment(date, 'YYYY-MM-DD HH:mm:ssZ').format('DD MMM YYYY - HH:mm:ssZ')
  }
  return ''
}
export function formatCustomDate(date, customFirst, customLast) {
  if (date) {
    return moment(date, `${customFirst}`).format(`${customLast}`)
  }
  return ''
}
export function formatDate  (dateString) {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'long' });
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${day} ${month} ${year}, ${hours}:${minutes}`;
};