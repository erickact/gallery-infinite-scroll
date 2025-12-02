export type Photo = {
	id: string;
	url: string;
	title: string;
	author: string;
	authorUsername: string;
	authorAvatarUrl: string;
	likes: number;
	description: string | null;
	createdAt: string;
	width: number;
	height: number;
};

export type UnsplashUrlsRaw = {
	small: string;
	regular: string;
	full: string;
};

export type UnsplashUserRaw = {
	name: string;
	username: string;
	profile_image: {
		small: string;
		medium: string;
		large: string;
	};
};

export type UnsplashPhotoRaw = {
	id: string;
	title: string | null;
	created_at: string;
	alt_description: string | null;
	description: string | null;
	likes: number;
	width: number;
	height: number;
	urls: UnsplashUrlsRaw;
	user: UnsplashUserRaw;
};

export type UnsplashSearchResponse = {
	total: number;
	total_pages: number;
	results: UnsplashPhotoRaw[];
};
