import type { Photo } from "../lib/unsplash/types";
import { GalleryHeader } from "../components/gallery/GalleryHeader";
import { useState } from "react";
import { ImageModal } from "../components/gallery/ImageModal";
import { ImageGrid } from "../components/gallery/ImageGrid";

const arrPhotos: Photo[] = [
	{
		id: "1",
		url: "https://i.pinimg.com/736x/de/60/71/de60715b150004cb2f9f912690700c23.jpg",
		title: "Photo 1",
		author: "Author 1",
		likes: 100,
	},
	{
		id: "2",
		url: "https://i.pinimg.com/736x/de/60/71/de60715b150004cb2f9f912690700c23.jpg",
		title: "Photo 2",
		author: "Author 2",
		likes: 200,
	},
	{
		id: "3",
		url: "https://i.pinimg.com/736x/de/60/71/de60715b150004cb2f9f912690700c23.jpg",
		title: "Photo 3",
		author: "Author 3",
		likes: 300,
	},
	{
		id: "4",
		url: "https://i.pinimg.com/736x/de/60/71/de60715b150004cb2f9f912690700c23.jpg",
		title: "Photo 4",
		author: "Author 4",
		likes: 400,
	},
	{
		id: "5",
		url: "https://i.pinimg.com/736x/de/60/71/de60715b150004cb2f9f912690700c23.jpg",
		title: "Photo 5",
		author: "Author 5",
		likes: 500,
	},
];

export function GalleryPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

    const handlePhotoClick = (photo: Photo) => {
        setSelectedPhoto(photo);
    }

    const handleSearchChange = (value: string) => {
        setSearchQuery(value);
        console.log(value);
    }

	return (
        <>
            <GalleryHeader searchQuery={searchQuery} onSearchChange={handleSearchChange} />
            <ImageGrid photos={arrPhotos} onPhotoClick={handlePhotoClick}/>
            <ImageModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)}/>
        </>
	);
}
