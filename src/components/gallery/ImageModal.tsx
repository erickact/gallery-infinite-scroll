import { CiCalendar, CiHeart } from "react-icons/ci";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { Photo } from "@/lib/unsplash/types";

type ImageModalProps = {
	photo: Photo | null;
	onClose: () => void;
};

const formatPhotoDate = (dateString: string) => {
	try {
		return new Intl.DateTimeFormat("en", {
			month: "long",
			day: "numeric",
			year: "numeric",
		}).format(new Date(dateString));
	} catch {
		return "";
	}
};

export const ImageModal = ({ photo, onClose }: ImageModalProps) => {
	const isOpen = photo !== null;

	return (
		<Dialog
			open={isOpen}
			onOpenChange={(open) => {
				if (!open) {
					onClose();
				}
			}}
		>
			<DialogContent className="w-full max-w-[95vw] max-h-[90vh] overflow-hidden border-0 p-0 sm:max-w-[80%]">
				{photo && (
					<div className="flex max-h-screen flex-col bg-background text-foreground md:flex-row">
						<div className="flex flex-1 items-center justify-center bg-muted p-8">
							<img
								src={photo.url}
								alt={photo.title}
								className="h-full w-full max-h-[40vh] object-cover rounded-lg md:max-h-[70vh]"
							/>
						</div>

						<div className="flex w-full flex-col md:gap-4 gap-3 overflow-y-auto border-t border-t-border p-4 md:w-[360px] md:border-l md:border-t-0 md:p-6">
							<div>
								<p className="text-md font-semibold">{photo.title}</p>
							</div>

							<div className="flex items-center gap-3 border-b border-b-border pb-2 md:pb-6">
								<div className="md:h-13 md:w-13 h-10 w-10 overflow-hidden rounded-full border border-border">
									<img
										src={photo.authorAvatarUrl}
										alt={photo.author}
										className="h-full w-full object-cover"
									/>
								</div>
								<div>
									<p className="font-semibold">{photo.author}</p>
									<p className="text-muted-foreground">
										@{photo.authorUsername}
									</p>
								</div>
							</div>

							<div className="text-muted-foreground">
								<div className="flex items-center gap-2 md:mb-4">
									<CiHeart /> {photo.likes.toLocaleString()} likes
								</div>
								<div className="flex items-center gap-2">
									{photo.createdAt ? (
										<div className="flex items-center gap-2">
											<CiCalendar /> {formatPhotoDate(photo.createdAt)}
										</div>
									) : null}
								</div>
							</div>

							<div className="space-y-2">
								<p className="font-semibold text-md">Description</p>
								<p className="text-muted-foreground text-sm">
									{photo.description ?? "No description provided."}
								</p>
							</div>

							<div className="space-y-1 text-sm inline-flex">
								<p className="text-muted-foreground">
									Dimensions: {photo.width} × {photo.height}
								</p>
							</div>
						</div>
					</div>
				)}
			</DialogContent>
		</Dialog>
	);
};
