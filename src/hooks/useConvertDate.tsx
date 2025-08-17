// type UseConvertDateProps = {
//     date: string | number | Date;
// };
// const useConvertDate = ({date}:UseConvertDateProps: { formattedDate: string }) => {
//         const input = new Date(date);
//         const formattedDate = `${input.getFullYear()}-${input.getMonth() + 1}-${input.getDate()}`;
//         return { formattedDate }
// }
// export default useConvertDate;



const useConvertDate = ({ dateStr }: { dateStr: string }): { formattedDate: string } => {
    const input = new Date(dateStr);
  
    const year = input.getFullYear();
    const month = input.getMonth() + 1;
    const day = input.getDate();
  
    const formattedDate = `${year}-${month}-${day}`;
  
    return { formattedDate };
  };
  
  export default useConvertDate;