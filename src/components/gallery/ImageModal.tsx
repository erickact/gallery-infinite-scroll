import type { Photo } from "../../lib/unsplash/types";

type ImageModalProps = {
	photo: Photo | null;
	onClose: () => void;
}

export const ImageModal = ({ photo, onClose }: ImageModalProps) => {
	return (
		<div>
			{photo == null ? null : (
				<div>
					<img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
					<h2>{photo.title}</h2>
					<p>{photo.author}</p>
					<p>{photo.likes}</p>
					<button type="button" onClick={onClose}>Close</button>
				</div>
			)}
		</div>
	);
};