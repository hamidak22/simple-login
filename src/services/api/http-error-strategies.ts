import type { IErrorResponse } from './types';

type ApiErrorHandler = (errorData: IErrorResponse) => void;

const badRequestErrorStrategy: ApiErrorHandler = (errorData) => {
  throw {
    ...errorData,
    message: 'خطای کنترل نشده. با پشتیبانی تماس بگیرید',
  } as IErrorResponse;
};

const validationErrorStrategy: ApiErrorHandler = (errorData) => {
  throw { ...errorData } as IErrorResponse;
};

const notFoundErrorStrategy: ApiErrorHandler = (errorData) => {
  throw { ...errorData, message: 'سرویس مورد نظر یافت نشد' } as IErrorResponse;
};

const tooManyRequestsError: ApiErrorHandler = (errorData) => {
  throw {
    ...errorData,
    message: 'درخواست اضافی ارسال شده است. کمی بعد تلاش کنید',
  } as IErrorResponse;
};

const unauthorizedErrorStrategy: ApiErrorHandler = (errorData) => {
  throw {
    ...errorData,
    Message: 'دسترسی به سرویس مورد نظر امکان پذیر نمی باشد',
  } as IErrorResponse;
};

const serverException: ApiErrorHandler = () => {
  if (typeof window !== undefined) {
    window.location.href = '/500';
  }
};

export const networkErrorStrategy = () => {
  throw { Message: 'خطای شبکه' } as IErrorResponse;
};

export const errorHandler: Record<number, ApiErrorHandler> = {
  400: (errorData) =>
    (errorData.Message ? validationErrorStrategy : badRequestErrorStrategy)(
      errorData
    ),
  403: unauthorizedErrorStrategy,
  404: notFoundErrorStrategy,
  429: tooManyRequestsError,
  500: serverException,
};
