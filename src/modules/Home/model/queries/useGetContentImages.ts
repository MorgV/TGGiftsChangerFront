import { useQuery } from "@tanstack/react-query";
import { fetchContentImages } from "../api/fetchContentImages.ts";
import type { GridImage } from "../types";

export const useGetContentImages = (jobId?: string) => {
	const query = useQuery({
		queryKey: ["contentImages", jobId],
		queryFn: () => fetchContentImages(jobId!),
		refetchInterval: (query) => (query.state.data?.status === "processing" ? 1000 : false),
		select({ images, status }) {
			if (status === "failed") return { status, images: [] };
			if (status !== "completed") return;

			const gridImages: GridImage[] = [];

			// Нужно для вычисления в конце, сколько картинок заглушек надо добавить
			const totalAvailableSpace = 3 * 3;
			let currentFilledSpace = 0;

			// Это платье, если нет штанов
			const isDress = images.clothesDict.bottom.length === 0;
			images.clothesDict.top?.forEach((url, index) => {
				if (index === 0) {
					const width = 2;
					const height = isDress ? 3 : 2;

					currentFilledSpace += width * height;

					gridImages.push({ width, height, url });
				} else {
					currentFilledSpace += 1;

					gridImages.push({ width: 1, height: 1, url });
				}
			});

			images.clothesDict.bottom.forEach((url) => {
				gridImages.push({ width: 1, height: 1, url });
				currentFilledSpace += 1;
			});
			images.clothesDict.accessories.forEach((url) => {
				gridImages.push({ width: 1, height: 1, url });
				currentFilledSpace += 1;
			});
			images.clothesDict.head.forEach((url) => {
				gridImages.push({ width: 1, height: 1, url });
				currentFilledSpace += 1;
			});
			images.clothesDict.shoes.forEach((url) => {
				gridImages.push({ width: 1, height: 1, url });
				currentFilledSpace += 1;
			});

			if (currentFilledSpace < totalAvailableSpace) {
				// Картинки заглушки
				gridImages.push(
					...Array.from({ length: totalAvailableSpace - currentFilledSpace }, () => ({
						width: 1,
						height: 1,
						url: null,
					})),
				);
			}

			return { gridImages, status };
		},
		enabled: !!jobId,
	});

	const isLoadingCompleted = query.data?.status === "completed";
	const isLoadingFailed = query.data?.status === "failed";

	return { isLoadingCompleted, isLoadingFailed, data: query.data?.gridImages };
};
