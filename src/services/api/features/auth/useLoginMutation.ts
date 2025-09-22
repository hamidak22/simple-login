import { useMutation } from '@tanstack/react-query';

import type { IErrorResponse, ISuccessResponse } from '@/services/api';
import { postData } from '@/services/api';

export interface UserInfo {
  FinancialPeriodId: number;
  BranchId: number;
  PlanId: number;
  FullName: string;
  UserId: number;
  MobilePhone: string;
  Email: string;
}

export const E_Login = 'login';

export interface ILoginPayload {
  UserName: string;
  Password: string;
}

export type ILoginModel = UserInfo;

type SuccessResponseType = ISuccessResponse<ILoginModel>;

const login = (body: ILoginPayload): Promise<SuccessResponseType> => {
  return postData<ILoginPayload, SuccessResponseType>(`/${E_Login}`, body, {
    withCredentials: true,
  });
};

export function useLoginMutation() {
  const { isPending, mutate } = useMutation<
    SuccessResponseType,
    IErrorResponse,
    ILoginPayload
  >({
    mutationFn: (data) => login(data),
    mutationKey: [E_Login],
  });

  return { isPending, mutate };
}
