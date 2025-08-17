// // export async function urlToFile(imageUrl:string, fileName:string) {
// //     const response = await fetch(imageUrl);
// //     const blob = await response.blob();
  
// //     // Create a File object from the Blob
// //     const file = new File([blob], fileName, { type: blob.type });
// //     return file;
// //   }
// export async function urlToFile(imageUrl: string, fileName: string): Promise<File> {
//     try {
//       const response = await fetch(imageUrl);
//       if (!response.ok) {
//         throw new Error(`Failed to fetch image: ${response.statusText}`);
//       }
//       const blob = await response.blob();
//       return new File([blob], fileName, { type: blob.type });
//     } catch (error) {
//       console.error(error);
//       throw error;
//     }
//   }
  

export async function urlToFile(imageUrl: string, fileName: string): Promise<File> {
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }
    const blob = await response.blob();
    return new File([blob], fileName, { type: blob.type });
  }
  