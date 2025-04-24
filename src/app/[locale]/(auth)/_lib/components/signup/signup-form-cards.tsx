import {IconUser} from '@tabler/icons-react';

// Define the register form cards with translations
export const getRegisterCards = ({
	t
}: {
	t: (_key: string) => string;
}): {icon: React.ReactNode; title: string}[] => {
	const iconStrokeWidth = '0.08rem';

	return [
		{
			icon: <IconUser size={56} strokeWidth={iconStrokeWidth} />,
			title: t('hiring_people')
		}
		// {
		// 	icon: (
		// 		<IconBriefcase
		// 			size={56}
		// 			strokeWidth={iconStrokeWidth}
		// 		/>
		// 	),
		// 	title: t('looking_for_job')
		// }
	];
};
