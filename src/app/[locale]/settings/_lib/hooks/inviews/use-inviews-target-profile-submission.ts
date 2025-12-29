import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useParams, useRouter} from 'next/navigation';
import {INVIEWS_API_LINKS} from '@settings/_lib/constants/api';
import {
	IInviewsTargetProfile,
	ITargetProfilePersonality,
	ITargetProfileSubmission,
	IUseInviewsTargetProfileSubmissionReturn
} from '@settings/_lib/models/inviews.interface';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {useState} from 'react';
import {ADMIN_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {
	revalidateByBaseApiKeys,
	revalidateByExactMatchApiKeys
} from '@core-adapter/_lib/utils/swr';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

/**
 * Handles creating and updating Inviews Target Profiles.
 * Builds items payload with values/weights, submits via kbFetch,
 * revalidates related API caches, and redirects back to Inviews list on success.
 * Exposes loading, errors, existing profile data, and submission handler.
 */

const useInviewsTargetProfileSubmission = ({
	t
}: {
	t: ITranslateFunction;
}): IUseInviewsTargetProfileSubmissionReturn => {
	const params = useParams();
	const {resetErrors, setErrors, error} = useError();
	const router = useRouter();
	const [submitLoading, setSubmitLoading] = useState(false);
	const targetProfileId = params?.targetProfileId as string;

	const {data} = useKbFetch<IInviewsTargetProfile>({
		url: INVIEWS_API_LINKS.GET_TARGET_PROFILE_BY_ID({id: targetProfileId}),
		shouldHitApi: !!targetProfileId
	});

	const buildItemsPayload = ({
		personalityValues,
		formValues,
		currentPersonalities
	}: {
		personalityValues: Record<string, number>;
		formValues: Record<string, unknown>;
		currentPersonalities?: ITargetProfilePersonality[];
	}): Record<string, {value: number; weight?: number}> => {
		const validKeys = new Set(currentPersonalities?.map((p) => p.key));

		return Object.entries(personalityValues)
			.filter(([key]) => validKeys.has(key))
			.reduce(
				(item, [key, value]) => {
					const weightKey = `${key}_weight`;
					const weightValue = formValues?.[weightKey];
					item[key] = {
						value,
						...(Number.isFinite(weightValue) && {
							weight: weightValue as number
						})
					};

					return item;
				},
				{} as Record<string, {value: number; weight?: number}>
			);
	};

	const inviewsTargetProfileActions = ({id}: {id?: string}) => {
		return {
			create: async (payload: ITargetProfileSubmission) => {
				return await kbFetch(
					INVIEWS_API_LINKS.CREATE_INVIEWS_TARGET_PROFILE,
					{
						method: 'POST',
						payload
					}
				);
			},
			update: async (payload: ITargetProfileSubmission) => {
				if (!id) return;

				return await kbFetch(
					INVIEWS_API_LINKS.UPDATE_INVIEWS_TARGET_PROFILE({id}),
					{
						method: 'PUT',
						payload
					}
				);
			}
		};
	};

	const submitTargetProfile = async ({
		payload
	}: {
		payload: ITargetProfileSubmission;
	}) => {
		resetErrors();
		const actions = inviewsTargetProfileActions({id: targetProfileId});

		try {
			setSubmitLoading(true);
			const editUrl = INVIEWS_API_LINKS.UPDATE_INVIEWS_TARGET_PROFILE({
				id: targetProfileId
			});
			const createUrl = INVIEWS_API_LINKS.CREATE_INVIEWS_TARGET_PROFILE;
			const response = targetProfileId
				? await actions.update(payload)
				: await actions.create(payload);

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
				router.push(
					getRouteWithLocale({route: ADMIN_SETTINGS_ROUTES.INVIEWS})
				);
			}
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setSubmitLoading(false);
		}
	};

	return {
		targetProfileData: data,
		submitLoading,
		targetProfileId,
		error,
		submitTargetProfile,
		buildItemsPayload
	};
};

export default useInviewsTargetProfileSubmission;
