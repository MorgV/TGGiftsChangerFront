import { apiClient } from "../../../../shared/api/baseApi.ts";
import type { JobStatus } from "../types";

export const fetchContentText = async (jobId: string): Promise<FetchContentTextData> => {
	try {
		const response = await apiClient.get<FetchContentTextData>("/status/text", { params: { jobId } });

		return response.data;
	} catch {
		return {
			status: "failed",
		} as FetchContentTextData;
	}
};

type FetchContentTextData = {
	status: JobStatus;
	text: string;
};
