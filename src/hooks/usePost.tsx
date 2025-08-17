// import {
//   useMutation,
//   useQueryClient,
//   MutationFunction
// } from '@tanstack/react-query';
// import { sendPayload } from '../lib/utils/SendRequestes';
// import { toast } from 'sonner';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteData, sendPayload } from '../utils/helpers/SendRequestes';
import { toast } from 'sonner';
import { FieldValues } from 'react-hook-form';

// interface UsePostOptions<TData = any, TVariables = any> {
//   endpoint: string;
//   invalidateQueryKey?: (string | number)[];
//   onSuccess?: Array<(data: TData) => void>;
//   onError?: Array<(error: any) => void>;
//   close?: () => void;
//   mutationFn?: MutationFunction<TData, TVariables>;
// }

// const usePost = <TData, TVariables = FormData>({
//   endpoint,
//   invalidateQueryKey,
//   onSuccess = [],
//   onError = [],
//   close,
//   mutationFn
// }: UsePostOptions<TData, TVariables>) => {
//   const queryClient = useQueryClient();

//   const { mutate, isPending, isError, error, isSuccess, data } = useMutation<
//     TData,
//     Error,
//     TVariables
//   >({
//     mutationFn: mutationFn ?? ((data) => sendPayload(endpoint, data)),
//     onSuccess: (data) => {
//       if (invalidateQueryKey) {
//         queryClient.invalidateQueries({ queryKey: invalidateQueryKey });
//       }

//       toast.success((data?.message as string) ?? 'Success');

//       // Call all onSuccess callbacks
//       onSuccess.forEach((fn) => fn(data));

//       if (close) close();
//     },
//     onError: (error) => {
//       toast.error(error.message ?? 'Something went wrong');

//       // Call all onError callbacks
//       onError.forEach((fn) => fn(error));
//     }
//   });

//   return {
//     mutate,
//     isPending,
//     isError,
//     error,
//     isSuccess,
//     data
//   };
// };

// export default usePost;

interface IProps {
  endpoint: string;
  revalid?: FieldValues[] | FieldValues;
  onSuccess?: (data?: FieldValues) => void;
  onError?: (error: FieldValues) => void;
  method?: string;
  alertToast?: boolean;
}

const usePost = ({
  endpoint = '',
  revalid = [],
  onSuccess,
  onError,
  method,
  alertToast = true
}: IProps) => {
  const queryClient = useQueryClient();
  const { mutate, isPending, isError } = useMutation({
    mutationFn: (data: FormData | FieldValues) =>
      method !== 'delete' ? sendPayload(endpoint, data) : DeleteData(endpoint),
    onSuccess: (data) => {
      if (revalid.length > 0) {
        revalid.forEach((item: FieldValues) => {
          queryClient.invalidateQueries({
            queryKey: Array.isArray(item) ? item : [item]
          });
        });
      }
      if (alertToast) {
        toast.success(data.message);
      }
      if (onSuccess) {
        onSuccess(data);
      }
    },
    onError: (error) => {
      toast.error(error.message);
      if (onError) {
        onError(error);
      }
    }
  });

  return { mutate, isPending, isError };
};

export default usePost;
