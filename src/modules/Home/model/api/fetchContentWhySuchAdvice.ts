import { apiClient } from "../../../../shared/api/baseApi.ts";
import type { JobStatus } from "../types";

export const fetchContentWhySuchAdvice = async (jobId: string): Promise<FetchContentImageData> => {
	try {
		const response = await apiClient.get<FetchContentImageData>("/status/why-advice", {
			params: { jobId },
		});

		return response.data;
	} catch {
		return {
			status: "failed",
		} as FetchContentImageData;
	}
};

type FetchContentImageData = {
	status: JobStatus;
	image: string;
};
