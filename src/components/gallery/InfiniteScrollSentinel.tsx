type InfiniteScrollSentinelProps = {
	sentinelRef: React.Ref<HTMLDivElement>;
	isFetchingNextPage: boolean;
	hasNextPage: boolean;
	hasItems: boolean;
	isInitialLoading: boolean;
};

export const InfiniteScrollSentinel = ({
	sentinelRef,
	isFetchingNextPage,
	hasNextPage,
	hasItems,
	isInitialLoading,
}: InfiniteScrollSentinelProps) => {
	return (
		<div
			ref={sentinelRef}
			className="flex justify-center py-6 text-sm text-muted-foreground"
		>
			{isInitialLoading ? null : (
				<>
					{isFetchingNextPage && hasItems && <p>Loading more photos…</p>}

					{!isFetchingNextPage && !hasNextPage && hasItems && (
						<p>No more photos</p>
					)}
				</>
			)}
		</div>
	);
};
