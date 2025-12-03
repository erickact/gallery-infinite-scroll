import type { Photo } from "../../lib/unsplash/types";
import { ImageCard } from "./ImageCard";

type ImageGridProps = {
	photos: Photo[];
	onPhotoClick: (photo: Photo) => void;
};

export const ImageGrid = ({ photos, onPhotoClick }: ImageGridProps) => {
	return (
		<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 p-4">
			{photos.map((photo) => (
				<ImageCard
					key={photo.id}
					photo={photo}
					onClick={() => onPhotoClick(photo)}
				/>
			))}
		</div>
	);
};
