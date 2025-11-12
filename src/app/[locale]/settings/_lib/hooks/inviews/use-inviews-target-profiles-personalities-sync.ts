import {useEffect} from 'react';
import {useForm} from 'react-hook-form';

/**
 * @description
 * Synchronizes external personality values with the React Hook Form state.
 *
 * Whenever `personalityValues` changes, this hook iterates over all key-value pairs
 * and updates the corresponding fields in the provided `methods` form instance.
 *
 * This ensures that form inputs remain fully aligned with the external personality data
 * — particularly useful when initial values are loaded from backend or defaults.
 *
 * @param {Object} params - Hook parameters.
 * @param {ReturnType<typeof useForm>} params.methods - The form methods instance from `react-hook-form`.
 * @param {Record<string, number>} params.personalityValues - A key-value map of personality trait values to sync into the form.
 */
export const useInviewsTargetProfilesSync = ({
	methods,
	personalityValues
}: {
	methods: ReturnType<typeof useForm>;
	personalityValues: Record<string, number>;
}): void => {
	useEffect(() => {
		if (Object.keys(personalityValues || {}).length > 0) {
			Object.entries(personalityValues).forEach(([key, value]) => {
				methods.setValue(key, value);
			});
		}
	}, [personalityValues]);
};
