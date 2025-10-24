// import type { ContentGenerationParams, WeatherData } from "../types";
// import { apiClient } from "../../../../shared/api/baseApi.ts";

// export const startContentGeneration = async (
// 	params: ContentGenerationParams,
// ): Promise<StartContentGenerationResponse> => {
// 	const response = await apiClient.post<StartContentGenerationResponse>(
// 		"/content",
// 		{},
// 		{
// 			params: params,
// 		},
// 	);
// 	return response.data;
// };

// type StartContentGenerationResponse = {
// 	jobId: string;
// 	weatherData: WeatherData;
// };
