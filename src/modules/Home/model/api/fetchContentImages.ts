import { apiClient } from "../../../../shared/api/baseApi.ts";
import type { JobStatus } from "../types";

export const fetchContentImages = async (jobId: string): Promise<FetchContentImagesData> => {
	try {
		const response = await apiClient.get<FetchContentImagesData>("/status/images", { params: { jobId } });

		return response.data;
	} catch {
		return {
			status: "failed",
		} as FetchContentImagesData;
	}
};

type FetchContentImagesData = {
	status: JobStatus;
	images: {
		clothesDict: { top?: string[]; bottom: string[]; shoes: string[]; head: string[]; accessories: string[] };
	};
};
