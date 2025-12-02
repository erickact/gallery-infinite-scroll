import type { Photo } from "../../lib/unsplash/types";

type ImageCardProps = {
	photo: Photo;
	onClick: () => void;
};

export const ImageCard = ({ photo, onClick }: ImageCardProps) => {
	return (
		<button type="button" onClick={onClick}>
			<img
				src={photo.url}
				alt={photo.title}
				className="w-full h-72 object-cover rounded-lg"
			/>
		</button>
	);
};
