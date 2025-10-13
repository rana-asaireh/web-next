'use client';

import {useTransition} from 'react';
import {useRouter} from 'next/navigation';

/**
 * useNavigationTransition
 *
 * Lightweight helper around Next.js router navigation that executes `router.push`
 * inside a React transition. This allows the UI to remain responsive while the
 * navigation is pending, and exposes an `isPending` flag you can bind to loading
 * states on buttons or other interactive elements.
 *
 * Returns an object with:
 * - `isPending`: boolean — true while a navigation transition is in progress.
 * - `navigate(path)`: function — pushes the given `path` using `router.push` inside
 *   `startTransition`.
 *
 * @param path string — The relative or absolute href to navigate to.
 * @example
 * const { isPending, navigate } = useNavigationTransition();
 * // Trigger navigation and reflect pending state
 * // <KbButton loading={isPending} onClick={() => navigate('/settings/roles')} />
 */
const useNavigationTransition = (): {
	isPending: boolean;
	navigate: (path: string) => void;
} => {
	const router = useRouter();
	const [isPending, startTransition] = useTransition();

	const navigate = (path: string) => {
		startTransition(() => {
			router.push(path);
		});
	};

	return {isPending, navigate};
};

export default useNavigationTransition;
