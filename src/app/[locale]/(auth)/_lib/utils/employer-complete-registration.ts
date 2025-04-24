export const getCompleteRegistrationSteps = ({
	t
}: {
	t: (_key: string) => string;
}): {label: string}[] => {
	return [
		{
			label: t('step_1')
		},
		{
			label: t('step_2')
		},
		{
			label: t('step_3')
		}
	];
};
