import { ApiException } from "./ApiException";
import { isAxiosError, type AxiosResponse } from "axios";

/**
 * API 요청 wrapper 함수입니다.
 *
 * 이 함수는 API 요청을 감싸고, 에러를 처리하여 ApiException을 발생시킵니다.
 * `shared/api` 디렉토리에서 API 요청을 할 때 사용하며, 그 외의 사용은 권장하지 않습니다.
 *
 * @param request - Axios 요청을 반환하는 Promise
 * @throws {ApiException} - API 요청 중 에러가 발생하면 ApiException을 던집니다.
 */
export const apiRequest = async <T>(
  request: Promise<AxiosResponse<T>>
): Promise<T> => {
  try {
    return (await request).data;
  } catch (err) {
    if (isAxiosError(err)) {
      const statusCode = err.response?.status || 500;
      const message =
        err.response?.data?.message ||
        "An error occurred while processing your request.";
      console.log(err);
      throw new ApiException(statusCode, message);
    }

    throw new ApiException(500, "An unexpected error occurred.");
  }
};
