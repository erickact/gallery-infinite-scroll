import { CiHeart } from "react-icons/ci";
import type { Photo } from "../../lib/unsplash/types";

type ImageCardProps = {
	photo: Photo;
	onClick: () => void;
};

export const ImageCard = ({ photo, onClick }: ImageCardProps) => {
	return (
		<button
			type="button"
			onClick={onClick}
			className="group relative block overflow-hidden rounded-lg bg-muted shadow-sm"
		>
			<div className="aspect-[4/5] w-full overflow-hidden rounded-lg">
				<img
					src={photo.url}
					alt={photo.title}
					className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
					loading="lazy"
				/>
			</div>
			<div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
				
				<div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

				
				<div className="absolute inset-x-0 bottom-0 p-4">
					<div className="flex flex-col gap-2 text-white text-xs">
						{/* Autor */}
						<div className="flex items-center gap-2">
							{photo.authorAvatarUrl ? (
								<div className="h-8 w-8 overflow-hidden rounded-full border border-white/40">
									<img
										src={photo.authorAvatarUrl}
										alt={photo.author}
										className="h-full w-full object-cover"
									/>
								</div>
							) : null}

							<div className="flex flex-col leading-tight">
								<span className="font-semibold text-sm truncate">
									{photo.author}
								</span>
							</div>
						</div>

						
						<div className="flex items-center gap-1 text-[11px] text-white/90">
							<CiHeart className="text-sm" />
							<span>{photo.likes.toLocaleString()}</span>
						</div>
					</div>
				</div>
			</div>
		</button>
	);
};
