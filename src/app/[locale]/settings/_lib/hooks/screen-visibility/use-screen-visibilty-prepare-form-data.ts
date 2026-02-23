import {useLocale} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {generateScreenVisibilityInputSchema} from '@settings/_lib/utils/screen-visibility';

export const useScreenVisibilityPrepareFormData = (): {
	inputSchema: InputSchema[];
	defaultValues: Record<string, boolean>;
	isLoading: boolean;
} => {
	const {settings: {screens, screen_visibility} = {}, isLoadingSettings} = useWebsiteSettings();
	const locale = useLocale();

	const inputSchema = screens
		? generateScreenVisibilityInputSchema({
				screens,
				locale
			})
		: [];

	const defaultValues = screen_visibility ?? {};

	return {
		inputSchema,
		defaultValues,
		isLoading: isLoadingSettings
	};
};
