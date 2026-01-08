
/**
 * Utility to convert JSON data to CSV and trigger a download
 */
export const exportToCsv = <T extends object>(data: T[], filename: string) => {
  if (!data || !data.length) {
    console.error("No data provided for export");
    return;
  }

  // 1. Extract headers
  const headers = Object.keys(data[0]) as (keyof T)[];
  
  // 2. Build CSV rows
  const csvContent = [
    // Header row
    headers.join(','),
    // Data rows
    ...data.map(item => {
      return headers.map(header => {
        // Fix: Use 'any' type to avoid "Type 'string' is not assignable to type 'T[keyof T]'"
        // when processing values for CSV formatting.
        let val: any = item[header];
        
        // Handle strings with commas or newlines
        if (typeof val === 'string') {
          val = `"${val.replace(/"/g, '""')}"`;
        }
        
        // Handle nulls/undefined
        if (val === null || val === undefined) val = '';
        
        return val;
      }).join(',');
    })
  ].join('\n');

  // 3. Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
