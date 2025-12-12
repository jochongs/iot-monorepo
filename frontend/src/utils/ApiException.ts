/**
 * ApiException class
 *
 * API 에러가 발생했을 때, 사용하는 예외 클래스입니다.
 */
export class ApiException extends Error {
  public readonly statusCode;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const isApiException = (error: any): error is ApiException => {
  return error instanceof ApiException;
};
