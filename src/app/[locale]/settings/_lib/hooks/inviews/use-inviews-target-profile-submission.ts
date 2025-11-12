import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useParams, useRouter} from 'next/navigation';
import {INVIEWS_API_LINKS} from '@settings/_lib/constants/api';
import {
	IInviewsTargetProfile,
	IUseInviewsTargetProfileSubmissionReturn
} from '@settings/_lib/models/inviews.interface';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {useState} from 'react';
import {ADMIN_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {
	revalidateByBaseApiKeys,
	revalidateByExactMatchApiKeys
} from '@core-adapter/_lib/utils/swr';

const useInviewsTargetProfileSubmission = ({
	t
}: {
	t: ITranslateFunction;
}): IUseInviewsTargetProfileSubmissionReturn => {
	const params = useParams();
	const {resetErrors} = useError();
	const router = useRouter();
	const [submitLoading, setSubmitLoading] = useState(false);
	const targetProfileId = params?.targetProfileId as string;

	const {data} = useKbFetch<IInviewsTargetProfile>({
		url: INVIEWS_API_LINKS.GET_TARGET_PROFILE_BY_ID({id: targetProfileId}),
		shouldHitApi: !!targetProfileId
	});

	const buildItemsPayload = ({
		personalityValues,
		formValues
	}: {
		personalityValues: Record<string, number>;
		formValues: Record<string, unknown>;
	}): Record<string, {value: number; weight?: number}> => {
		return (
			Object.entries(personalityValues)
				// Ensure we never process accidental "_weight" keys
				.filter(([key]) => !key.endsWith('_weight'))
				.reduce(
					(item, [key, value]) => {
						const weightKey = `${key}_weight`;
						const weightValue = formValues?.[weightKey];

						item[key] = {
							value,
							...(weightValue !== undefined &&
								weightValue !== null &&
								!isNaN(Number(weightValue)) && {
								weight: Number(weightValue)
							})
						};

						return item;
					},
					{} as Record<string, {value: number; weight?: number}>
				)
		);
	};

	const submitTargetProfile = async ({
		payload
	}: {
		payload: {
			name: string;
			target_profile_type: string;
			test_pass_percentage?: number;
			items: Record<string, {value: number; weight?: number}>;
		};
	}) => {
		resetErrors();
		try {
			setSubmitLoading(true);
			const editUrl = INVIEWS_API_LINKS.UPDATE_INVIEWS_TARGET_PROFILE({
				id: targetProfileId
			});
			const createUrl = INVIEWS_API_LINKS.CREATE_INVIEWS_TARGET_PROFILE;
			const response = await kbFetch(
				targetProfileId ? editUrl : createUrl,
				{
					method: targetProfileId ? 'PUT' : 'POST',
					payload
				}
			);

			if (response) {
				showSuccessToast({
					message: targetProfileId
						? t('targeted_profile_updated_successfully')
						: t('targeted_profile_created_successfully')
				});
				await revalidateByExactMatchApiKeys({
					keysToRevalidate: [
						`${INVIEWS_API_LINKS.GET_INVIEWS_TARGET_PROFILES}?page=1`
					]
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [editUrl, createUrl]
				});
				router.push(ADMIN_SETTINGS_ROUTES.INVIEWS);
			}
		} catch (error) {
			showDangerToast({
				message:
					(error as Errors)?.errors?.[0]?.error.message ||
					(error as Error).message
			});
		} finally {
			setSubmitLoading(false);
		}
	};

	return {
		targetProfileData: data,
		submitLoading,
		targetProfileId,
		submitTargetProfile,
		buildItemsPayload
	};
};

export default useInviewsTargetProfileSubmission;
