import {useCallback, useMemo} from 'react';
import {useLocale} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {
	IUseSurveyBuilderListCategoryCardParams,
	IUseSurveyBuilderListCategoryCardReturn
} from '@settings/_lib/models/survey-builder-list.interface';

export const useSurveyBuilderListCategoryCard = ({
	category,
	onRemove
}: IUseSurveyBuilderListCategoryCardParams): IUseSurveyBuilderListCategoryCardReturn => {
	const [opened, {open, close}] = useDisclosure(false);
	const locale = useLocale();

	const categoryName = useMemo(
		() =>
			getFieldTranslation({
				field: category,
				translationKey: 'name',
				locale
			}),
		[category.name, locale]
	);

	const handleRemove = useCallback(() => {
		onRemove(category._id);
		close();
	}, [category._id, close, onRemove]);

	return {
		categoryName,
		opened,
		open,
		close,
		handleRemove
	};
};
