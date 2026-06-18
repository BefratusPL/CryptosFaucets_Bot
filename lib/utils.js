const ONE_HOUR_MS = 3600000

/**
 * Format the current time as a short printable prefix, e.g. "[9h05] ".
 *
 * @param {Date} now date to format (defaults to the current time)
 * @return {string}
 */
const dateToPrint = (now = new Date()) => {
  return '[' + now.getHours() + 'h' + ((now.getMinutes() < 10 ? '0' : '') + now.getMinutes()) + '] '
}

/**
 * Add a random offset between #start and #end. The aim of this function is to
 * add some random between actions to avoid suspicion.
 *
 * @return {number} between 1 second and 5 minutes
 */
const randomOffset = () => {
  const start = 1000  // 1 second
  const end = 300000  // 5 minutes
  return Math.floor(Math.random() * (end - start + 1) + start)
}

/**
 * Build a human readable duration string, optionally mentioning an offset.
 *
 * @param {number} timeInMs base duration in milliseconds
 * @param {number} offsetInMs extra offset in milliseconds
 * @return {string}
 */
const duringToPrint = (timeInMs, offsetInMs = 0) => {
  const timeDate = new Date(timeInMs + offsetInMs)
  let offsetMsg = ''
  if (offsetInMs > 0) {
    const offsetDate = new Date(offsetInMs)
    offsetMsg = '[including offset=' + (offsetDate.getMinutes() > 0 ? offsetDate.getMinutes() + 'm ' : '') +
        offsetDate.getSeconds() + 's]'
  }
  return (timeDate.getMinutes() > 0 ? timeDate.getMinutes() + ' min ' : '') + timeDate.getSeconds() + ' seconds ' + offsetMsg
}

/**
 * Parse the raw websites file content into a list of localized faucet URLs.
 *
 * @param {string} websitesFs raw content of the websites configuration file
 * @return {string[]}
 */
const parseWebsites = (websitesFs) => {
  return websitesFs.replace(/\n/g, '').split(',').map(x => x + '/set-language/en')
}

module.exports = {
  ONE_HOUR_MS,
  dateToPrint,
  randomOffset,
  duringToPrint,
  parseWebsites
}
