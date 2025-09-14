export const canShowLoginAndRegisterButtons = ({
	pathname
}: {
	pathname: string;
}): boolean => {
	// TODO:: if there is an complete register page, add it here, replace 'register-completed' with the correct path name
	return !pathname?.includes('register-completed');
};
