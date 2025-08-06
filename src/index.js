function getTimestamp() {
  return Date.now();
}

function getLongTime(locale = "es-ES") {
  const options = {
    weeday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeic",
    second: "numeic",
    timeZoneName: "short",
  };
  return new Date().toLocaleString(locale, options);
}

module.exports={
    getTimestamp, getLongTime
}