import {useEffect} from 'react';
import {useForm, useWatch} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {
	createZodSchemaForVisibleFields,
	prepareFormData
} from '@bloovo/web-core/utils';
import {
	getInviewTargetProfileFormSchema,
	getInviewTargetProfileTestPassSchema
} from '@settings/_lib/utils/inviews-schema';
import {TEST_PASS_PERCENTAGE_DEFAULT_VALUE} from '@settings/_lib/constants/inviews.constant';
import {IUseInviewsTargetProfilesFormProps} from '@settings/_lib/models/inviews.interface';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {useLocale} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';

export const useInviewsTargetProfilesForm = ({
	t,
	targetProfileData,
	targetProfileTypesOptions,
	selectedTypeKey,
	visibleFields,
	targetProfileId,
	handleSelectedTargetProfileType
}: IUseInviewsTargetProfilesFormProps): {
	methods: ReturnType<typeof useForm>;
	allSchemas: InputSchema[];
	targetProfileFormSchema: InputSchema[];
} => {
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;

	const targetProfileFormSchema = getInviewTargetProfileFormSchema({
		t,
		options: targetProfileTypesOptions
	});
	const testPassSchema = getInviewTargetProfileTestPassSchema({t});

	const allSchemas = [...targetProfileFormSchema, testPassSchema];

	const methods = useForm({
		resolver: zodResolver(
			createZodSchemaForVisibleFields({
				inputSchema: [...allSchemas],
				visibleFields,
				t
			})
		)
	});

	const selectedProfileType = useWatch({
		name: 'target_profile_type',
		control: methods.control
	});

	// Initial default target profile type
	useEffect(() => {
		if (targetProfileId || !targetProfileTypesOptions.length) return;
		methods.setValue(
			'target_profile_type',
			targetProfileTypesOptions?.[0]?.value
		);
	}, [targetProfileTypesOptions]);

	// React to target profile type changes
	useEffect(() => {
		handleSelectedTargetProfileType({value: selectedProfileType});
		methods.setValue(
			'test_pass_percentage',
			selectedTypeKey === 'MILITARY'
				? TEST_PASS_PERCENTAGE_DEFAULT_VALUE
				: null
		);
	}, [selectedProfileType, selectedTypeKey]);

	// Reset form when targetProfileData is loaded from API
	useEffect(() => {
		if (targetProfileData) {
			prepareFormData(targetProfileData, locale, '');
			methods.reset(targetProfileData);
		}
	}, [targetProfileData]);

	return {methods, allSchemas, targetProfileFormSchema};
};
