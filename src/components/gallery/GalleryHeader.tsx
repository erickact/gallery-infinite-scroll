import { CiImageOn } from "react-icons/ci";

type GalleryHeaderProps = {
	searchQuery: string;
	onSearchChange: (value: string) => void;
};

export const GalleryHeader = ({
	searchQuery,
	onSearchChange,
}: GalleryHeaderProps) => {
	return (
		<div className="w-full flex items-center gap-4 pb-4 border-b border-gray-300 mb-5 p-4">
			<h1 className="font-bold flex items-center">
				<CiImageOn className="mr-1 text-2xl" /> Image Gallery
			</h1>
			<input
				type="text"
				value={searchQuery}
				onChange={(e) => onSearchChange(e.target.value)}
				className="border border-gray-300 w-120 rounded-md px-4 py-2"
				placeholder="Search images..."
			/>
		</div>
	);
};
