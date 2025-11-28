type GalleryHeaderProps = {
	searchQuery: string;
	onSearchChange: (value: string) => void;
}

export const GalleryHeader = ({ searchQuery, onSearchChange }: GalleryHeaderProps) => {
	return (
		<div>
			<h1>Gallery</h1>
			<input type="text" value={searchQuery} onChange={(e) => onSearchChange(e.target.value)} className="border border-gray-300 rounded-md p-2" placeholder="Search for a photo" />
		</div>
	);
};