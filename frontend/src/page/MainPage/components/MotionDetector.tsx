import { useEffect, useState } from "react";
import { apiRequest } from "../../../utils/apiRequest";
import { apiClient } from "../../../utils/axiosClient";

export function MotionDetector() {
  const [isMotionDetected, setIsMotionDetected] = useState(false);

  useEffect(() => {
    const interval = setInterval(async () => {
      const result = await apiRequest(apiClient.get("/motion-flag"));
      setIsMotionDetected(result);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">움직임 감지</h2>
      <div className="flex items-center gap-4">
        <div
          className={`w-4 h-4 rounded-full ${
            isMotionDetected ? "bg-red-500" : "bg-gray-300"
          }`}
        />
        <span className="text-lg">
          {isMotionDetected ? "감지됨" : "감지되지 않음"}
        </span>
      </div>
      <p className="text-sm text-gray-500 mt-2">API 연결 대기 중 (임시 UI)</p>
    </div>
  );
}
