import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../utils/axiosClient";
import { apiRequest } from "../../utils/apiRequest";
import { MotionDetector } from "./components/MotionDetector";
import { FanControl } from "./components/FanControl";
import { TemperatureChart } from "./components/TemperatureChart";
import { HumidityChart } from "./components/HumidityChart";
import { Co2Chart } from "./components/Co2Chart";
import { useEffect } from "react";

type Temperature = {
  id: string;
  /**
   * @example "2025-12-12T07:12:14.512Z"
   */
  created_at: string;
  degree: number;
};

type CO2 = {
  id: string;
  ppm: number;
  /**
   * @example "2025-12-12T07:12:14.512Z"
   */
  created_at: string;
};

type Humidity = {
  id: string;
  percent: number;
  /**
   * @example "2025-12-12T07:12:14.512Z"
   */
  created_at: string;
};

export function MainPage() {
  const { data, refetch } = useQuery({
    queryKey: ["MAIN_DATA"],
    async queryFn() {
      return await apiRequest(
        apiClient.get<{
          co2List: CO2[];
          humidityList: Humidity[];
          temperatureList: Temperature[];
        }>("/data")
      );
    },
    retry: 0,
  });

  useEffect(() => {
    const timeHandler = () => {
      refetch();
    };

    const interval = setInterval(timeHandler, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">IOT Project</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <MotionDetector />
          <FanControl />
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="">
              <TemperatureChart
                data={data?.temperatureList.sort((prev, next) =>
                  prev.created_at > next.created_at ? 1 : -1
                )}
              />
            </div>
            <div className="">
              <HumidityChart
                data={data?.humidityList.sort((prev, next) =>
                  prev.created_at > next.created_at ? 1 : -1
                )}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <Co2Chart
              data={data?.co2List.sort((prev, next) =>
                prev.created_at > next.created_at ? 1 : -1
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
