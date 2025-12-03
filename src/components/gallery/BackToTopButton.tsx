import { ArrowUp } from "lucide-react";
import { useBackToTop } from "@/hooks/useBackToTop";

export const BackToTopButton = () => {
	const { isVisible, scrollToTop } = useBackToTop();

	if (!isVisible) return null;

	return (
		<button
			type="button"
			onClick={scrollToTop}
			className="
        fixed bottom-6 right-6 z-40
        flex h-10 w-10 items-center justify-center
        rounded-full bg-black/80 text-white shadow-lg
        hover:bg-black transition
      "
			aria-label="Back to top"
		>
			<ArrowUp className="h-5 w-5" />
		</button>
	);
};
