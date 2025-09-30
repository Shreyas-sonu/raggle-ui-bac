//function convert size in bytes to MB str
export function convertSize(size: number): string {
  return (size / (1024 * 1024)).toFixed(2);
}
/////////////////////