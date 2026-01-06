import {useEffect, useRef} from 'react';
import {useFormContext} from 'react-hook-form';

/**
 * Hook for conditionally unregistering form fields when visibility changes.
 *
 * @description This hook solves the race condition that occurs when deleting field array items:
 * 1. remove(index) shifts array indices (index 2 → index 1)
 * 2. React unmounts deleted components AFTER the shift
 * 3. shouldUnregister: true on InputSchema unregisters using OLD paths
 * 4. This causes the WRONG field to be unregistered
 *
 * By moving unregister logic to the hook level, we can unregister fields
 * BEFORE the component unmounts, using the correct field path.
 *
 * @param fieldName - The full form field path (e.g., 'matching_formula.0.sub_field')
 * @param show - Current visibility state of the field
 *
 * @example
 * ```tsx
 * const { show, schema } = useMyVisibilityHook({ namePrefix });
 *
 * useConditionalUnregister({
 *   fieldName: `${namePrefix}.my_field`,
 *   show
 * });
 *
 * return { show, schema };
 * ```
 */
export const useConditionalUnregister = ({fieldName, show}: {fieldName: string; show: boolean}): void => {
	const {unregister} = useFormContext();
	const prevShowRef = useRef<boolean | undefined>(undefined);

	useEffect(() => {
		// Only unregister when transitioning from visible to hidden
		// This ensures we don't unregister on initial mount when show starts as false
		if (prevShowRef.current === true && show === false) {
			unregister(fieldName);
		}
		prevShowRef.current = show;
	}, [show, fieldName, unregister]);
};
