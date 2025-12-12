import { useState } from "react";
import { apiRequest } from "../../../utils/apiRequest";
import { apiClient } from "../../../utils/axiosClient";

type FanMode = "ON" | "OFF" | "AUTO";

export function FanControl() {
  const [fanMode, setFanMode] = useState<FanMode>("OFF");

  const fetchHandler = (mode: 0 | 1 | "AUTO") => {
    apiRequest(apiClient.post("/fan?fan=" + mode));
  };

  const getStatus = () => {
    if (fanMode === "OFF") return "ON";
    if (fanMode === "ON") return "AUTO";
    return "OFF";
  };

  const handleFanToggle = () => {
    const status = getStatus();
    setFanMode(status);

    fetchHandler(status === "AUTO" ? "AUTO" : status === "OFF" ? 0 : 1);
  };

  const getModeColor = () => {
    switch (fanMode) {
      case "ON":
        return "bg-green-500 hover:bg-green-600";
      case "OFF":
        return "bg-gray-500 hover:bg-gray-600";
      case "AUTO":
        return "bg-blue-500 hover:bg-blue-600";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">팬 제어</h2>
      <button
        onClick={handleFanToggle}
        className={`${getModeColor()} text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200`}
      >
        팬 작동: {fanMode}
      </button>
      <p className="text-sm text-gray-500 mt-2">
        클릭하여 ON → OFF → AUTO 전환
      </p>
    </div>
  );
}
