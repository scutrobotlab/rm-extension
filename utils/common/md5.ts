import SparkMD5 from "spark-md5";

// 计算 Blob 或 File 的 MD5 值
export async function CalculateBlobMD5(blob: Blob | File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const arrayBuffer = event.target?.result;
      if (arrayBuffer && arrayBuffer instanceof ArrayBuffer) {
        const spark = new SparkMD5.ArrayBuffer();
        spark.append(arrayBuffer);
        const md5 = spark.end();
        resolve(md5);
      } else {
        reject(new Error("Failed to read file as ArrayBuffer"));
      }
    };
    reader.onerror = (error) => {
      reject(error);
    };
    reader.readAsArrayBuffer(blob);
  });
}