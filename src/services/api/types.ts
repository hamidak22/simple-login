interface IServiceResponse {
  Message: string;
  StackTrace: string | null;
  StatusCode: number;
}

interface ISuccessResponse<TData> extends IServiceResponse {
  Data: TData;
  StatusMessage?: string;
}

interface IErrorResponse extends IServiceResponse {
  Data: null;
}

type IResponse<T> = IErrorResponse | ISuccessResponse<T>;

export type { IErrorResponse, IResponse, ISuccessResponse };

export interface IApiParams {
  [key: string]: boolean | number | string;
}
