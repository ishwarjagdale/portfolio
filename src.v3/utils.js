export function getDate(date, format = {month: "short", year: "numeric"}) {
    return new Date(date).toLocaleDateString(undefined, {...format});
}
