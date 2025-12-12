import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../utils/axiosClient";
import { apiRequest } from "../../utils/apiRequest";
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
  const { data } = useQuery({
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
    console.log(data);
  }, [data]);

  return <div></div>;
}
