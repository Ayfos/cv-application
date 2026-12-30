export function formatDate(dateStr) {
    if (!dateStr) return ''
    const [year, month] = dateStr.split('-')
    return `${month}/${year}`
}