import {useEffect} from 'react';
import {UseFormReturn} from 'react-hook-form';
import {ITargetProfileSubmission} from '@settings/_lib/models/inviews.interface';

export const useInviewsTargetProfilesSync = ({
	methods,
	personalityValues
}: {
	methods: UseFormReturn<ITargetProfileSubmission>;
	personalityValues: Record<string, number>;
}): void => {
	useEffect(() => {
		if (!personalityValues) return;

		// Batch update form values in one go
		methods.reset(
			{
				...methods.getValues(),
				...personalityValues
			},
			{keepDirty: true} // keep user changes intact
		);
	}, [personalityValues, methods]);
};
