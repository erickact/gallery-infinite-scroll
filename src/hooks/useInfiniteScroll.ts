import { useEffect, useRef } from "react";

type UseInfiniteScrollProps = {
	enabled: boolean;
	hasMore: boolean;
	isLoading: boolean;
	onLoadMore: () => void;
};

export const useInfiniteScroll = ({
	enabled,
	hasMore,
	isLoading,
	onLoadMore,
}: UseInfiniteScrollProps) => {
	const sentinelRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!enabled) return;

		const node = sentinelRef.current;
		if (!node) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const first = entries[0];
				if (first.isIntersecting && hasMore && !isLoading) {
					onLoadMore();
				}
			},
			{ rootMargin: "200px" },
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, [enabled, hasMore, isLoading, onLoadMore]);

	return { sentinelRef };
};
