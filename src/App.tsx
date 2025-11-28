import { useQuery } from "@tanstack/react-query";

type Photo = {
	id: number;
	title: string;
	url: string;
	thumbnailUrl: string;
};

function App() {
	const { data, isLoading, error } = useQuery<Photo[], Error>({
		queryKey: ["photos"],
		queryFn: () =>
			fetch("https://jsonplaceholder.typicode.com/photos").then((res) =>
				res.json(),
			),
	});

	const photos = data ?? [];

	return (
		<div>
			{isLoading ? (
				<div>Loading...</div>
			) : error ? (
				<div>Error: {error.message}</div>
			) : (
				<div>
					{photos.map((photo) => (
						<div key={photo.id}>
							<img src={photo.url} alt={photo.title} />
						</div>
					))}
				</div>
			)}
		</div>
	);
}

export default App;
