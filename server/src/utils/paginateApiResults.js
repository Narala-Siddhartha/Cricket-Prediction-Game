export async function paginateApiResults(fetchPage, { maxPages = 5, pageSize = 25 } = {}) {
  const rows = [];
  let offset = 0;

  for (let pageNumber = 0; pageNumber < maxPages; pageNumber += 1) {
    const response = await fetchPage(offset);
    const pageRows = Array.isArray(response?.data) ? response.data : [];
    if (!pageRows.length) break;

    rows.push(...pageRows);

    const nextOffset = offset + pageRows.length;
    const totalRows = response?.info?.totalRows;
    if (Number.isFinite(totalRows) && nextOffset >= totalRows) break;
    if (!Number.isFinite(totalRows) && pageRows.length < pageSize) break;

    offset = nextOffset;
  }

  return rows;
}
