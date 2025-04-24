import {
	PASSWORD_ACCEPTANCE_STRENGTH_COLORS,
	PASSWORD_LENGTH_STRENGTH_NUMBERS
} from '@/app/[locale]/(auth)/_lib/constants/constants';
import {
	IGetPasswordStrengthColorParams,
	IGetPasswordStrengthParams
} from '@/core/ui/components/jb-inputs/jb-password/models/jb-password.interface';

export function getPasswordStrength({
	password,
	passwordAcceptanceList
}: IGetPasswordStrengthParams): number {
	let numberOfMissedPasswordAcceptanceTerms =
		password.length > PASSWORD_LENGTH_STRENGTH_NUMBERS.WEEK_STRENGTH
			? 0
			: 1;

	passwordAcceptanceList?.forEach((passwordAcceptanceListItem) => {
		if (!passwordAcceptanceListItem?.regex?.test(password)) {
			numberOfMissedPasswordAcceptanceTerms += 1;
		}
	});

	const percentageOfPassedPasswordAcceptance = Math.max(
		PASSWORD_LENGTH_STRENGTH_NUMBERS.FULL_STRENGTH -
			(PASSWORD_LENGTH_STRENGTH_NUMBERS.FULL_STRENGTH /
				(passwordAcceptanceList?.length + 1)) *
				numberOfMissedPasswordAcceptanceTerms,
		10
	);

	return percentageOfPassedPasswordAcceptance;
}

export const getPasswordStrengthColor = ({
	strength
}: IGetPasswordStrengthColorParams): string => {
	const color =
		strength === PASSWORD_LENGTH_STRENGTH_NUMBERS.FULL_STRENGTH
			? PASSWORD_ACCEPTANCE_STRENGTH_COLORS.SUCCESS
			: strength > PASSWORD_LENGTH_STRENGTH_NUMBERS.MIDDLE_STRENGTH
				? PASSWORD_ACCEPTANCE_STRENGTH_COLORS.WARNING
				: PASSWORD_ACCEPTANCE_STRENGTH_COLORS.ERROR;

	return color;
};
