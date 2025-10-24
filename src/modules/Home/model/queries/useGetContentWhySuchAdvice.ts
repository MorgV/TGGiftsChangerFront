import { useQuery } from "@tanstack/react-query";
import { fetchContentWhySuchAdvice } from "../api/fetchContentWhySuchAdvice.ts";

export const useGetContentWhySuchAdvice = (jobId?: string) => {
	const query = useQuery({
		queryKey: ["contentWhySuchAdvice", jobId],
		queryFn: () => fetchContentWhySuchAdvice(jobId!),
		refetchInterval: (query) => (query.state.data?.status === "processing" ? 1000 : false),
		enabled: !!jobId,
	});

	const isLoadingCompleted = query.data?.status === "completed";
	const isLoadingFailed = query.data?.status === "failed";

	return { isLoadingCompleted, isLoadingFailed, data: query.data?.image };
};
