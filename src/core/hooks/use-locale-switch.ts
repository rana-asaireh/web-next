import {useSearchParams} from 'next/navigation';

const useLocaleSwitch = (): {
	switchLocale: ({locale}: {locale: string}) => void;
} => {
	const queryParams = useSearchParams();

	const switchLocale = ({locale}: {locale: string}): void => {
		if (typeof window === 'undefined') return;

		const currentPath = window.location.pathname;

		// Assume the locale is the first segment of the path (e.g., "/en/...") and replace it
		const pathSegments = currentPath.split('/');
		if (pathSegments[1]) {
			pathSegments[1] = locale; // Replace the first segment with the new locale
		}

		const newPath = pathSegments.join('/');
		const newUrl = queryParams
			? `${newPath}?${queryParams.toString()}`
			: newPath;

		window.location.href = newUrl;
	};

	return {switchLocale};
};

export default useLocaleSwitch;
