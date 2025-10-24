import { useQuery } from "@tanstack/react-query";
import { fetchContentText } from "../api/fetchContentText.ts";

export const useGetContentText = (jobId?: string) => {
	const query = useQuery({
		queryKey: ["contentText", jobId],
		queryFn: () => fetchContentText(jobId!),
		refetchInterval: (query) => (query.state.data?.status === "processing" ? 1000 : false),
		enabled: !!jobId,
	});

	const isLoadingCompleted = query.data?.status === "completed";
	const isLoadingFailed = query.data?.status === "failed";

	return { isLoadingCompleted, isLoadingFailed, data: query.data?.text };
};
